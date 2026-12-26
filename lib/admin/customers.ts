import "server-only";
import { prisma } from "@/lib/prisma";
import { matchText, paginate, queryValue, type Query } from "./query";

export function listCustomers(query: Query) {
  const q = queryValue(query, "q");
  const where = {
    role: "CUSTOMER" as const,
    ...(q && { email: matchText(q) }),
  };

  return paginate(query, prisma.user.count({ where }), (paging) =>
    prisma.user.findMany({
      where,
      ...paging,
      orderBy: [{ email: "asc" }, { id: "asc" }],
      select: { id: true, email: true, _count: { select: { orders: true } } },
    }),
  );
}

export function getCustomer(id: string) {
  return prisma.user.findUnique({
    where: { id, role: "CUSTOMER" },
    select: { id: true, email: true },
  });
}
