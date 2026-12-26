import "server-only";
import { Prisma, type OrderStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { matchText, paginate, parseId, queryValue, type Query } from "./query";

export const orderTransitions = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
} satisfies Record<OrderStatus, OrderStatus[]>;

export const orderStatuses = Object.keys(orderTransitions) as OrderStatus[];

export function isOrderStatus(value: unknown): value is OrderStatus {
  return typeof value === "string" && orderStatuses.some((status) => status === value);
}

export function allowedTransitions(status: OrderStatus): readonly OrderStatus[] {
  return orderTransitions[status];
}

const orderSummary = {
  id: true,
  customerName: true,
  customerEmail: true,
  status: true,
  currency: true,
  total: true,
  createdAt: true,
} satisfies Prisma.OrderSelect;

export type OrderSummary = Prisma.OrderGetPayload<{ select: typeof orderSummary }>;

const newestOrders = [{ createdAt: "desc" }, { id: "desc" }] satisfies Prisma.OrderOrderByWithRelationInput[];

export function listOrders(query: Query, userId?: string) {
  const q = queryValue(query, "q");
  const orderId = parseId(q.replace(/^(?:order\s+)?#?\s*0*/i, ""));
  const status = queryValue(query, "status");
  const where: Prisma.OrderWhereInput = {
    ...(userId && { userId }),
    ...(isOrderStatus(status) && { status }),
    ...(q && {
      OR: [
        ...(orderId === null ? [] : [{ id: orderId }]),
        { orderNumber: matchText(q) },
        { customerEmail: matchText(q) },
        { customerName: matchText(q) },
        { customerPhone: matchText(q) },
      ],
    }),
  };

  return paginate(query, prisma.order.count({ where }), (paging) =>
    prisma.order.findMany({ where, ...paging, orderBy: newestOrders, select: orderSummary }),
  );
}

export function getOrder(id: number) {
  return prisma.order.findUnique({
    where: { id },
    select: {
      ...orderSummary,
      userId: true,
      customerPhone: true,
      deliveryAddress: true,
      items: {
        orderBy: { id: "asc" },
        select: { id: true, productName: true, productPrice: true, quantity: true },
      },
      payment: { select: { amount: true, status: true, method: true } },
    },
  });
}

type SalesMonth = { month: string; revenue: Prisma.Decimal };

export async function getOverview() {
  const [orders, availability, recent, revenue, sales] = await Promise.all([
    prisma.order.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.product.groupBy({ by: ["available"], _count: { _all: true } }),
    prisma.order.findMany({ take: 5, orderBy: newestOrders, select: orderSummary }),
    prisma.payment.aggregate({
      where: { status: "PAID", order: { currency: "INR", status: { not: "CANCELLED" } } },
      _sum: { amount: true },
    }),
    prisma.$queryRaw<SalesMonth[]>`
      WITH months AS (
        SELECT generate_series(
          date_trunc('month', now() AT TIME ZONE 'Asia/Kolkata') - interval '5 months',
          date_trunc('month', now() AT TIME ZONE 'Asia/Kolkata'),
          interval '1 month'
        ) AS month
      ), monthly AS (
        SELECT date_trunc('month', o."createdAt" AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Kolkata') AS month,
          SUM(p.amount) AS revenue
        FROM "Payment" p JOIN "Order" o ON o.id = p."orderId"
        WHERE p.status = 'PAID' AND o.currency = 'INR' AND o.status <> 'CANCELLED'
          AND o."createdAt" >= (
            (SELECT MIN(month) FROM months) AT TIME ZONE 'Asia/Kolkata' AT TIME ZONE 'UTC'
          )
        GROUP BY 1
      )
      SELECT to_char(months.month, 'YYYY-MM') AS month, COALESCE(monthly.revenue, 0) AS revenue
      FROM months LEFT JOIN monthly ON months.month = monthly.month
      ORDER BY months.month
    `,
  ]);

  return {
    totalOrders: orders.reduce((sum, row) => sum + row._count._all, 0),
    pendingOrders: orders.find((row) => row.status === "PENDING")?._count._all ?? 0,
    active: availability.find((row) => row.available)?._count._all ?? 0,
    inactive: availability.find((row) => !row.available)?._count._all ?? 0,
    revenue: revenue._sum.amount?.toNumber() ?? 0,
    recent,
    sales,
  };
}
