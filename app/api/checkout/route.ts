import { createHash } from "node:crypto";
import { Prisma } from "@prisma/client";
import { getCurrentUser } from "@/lib/auth";
import { storeWhatsAppNumber, whatsappOrderUrl } from "@/lib/order-message";
import { prisma } from "@/lib/prisma";

function validItem(item: unknown): item is { productId: number; quantity: number } {
  if (!item || typeof item !== "object") return false;
  const { productId, quantity } = item as Record<string, unknown>;
  return typeof productId === "number" && Number.isInteger(productId)
    && productId > 0 && productId <= 2147483647
    && typeof quantity === "number" && Number.isInteger(quantity)
    && quantity > 0 && quantity <= 999;
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Sign in to check out." }, { status: 401 });

  const number = storeWhatsAppNumber();
  if (!number) {
    return Response.json({ error: "WhatsApp checkout is currently unavailable." }, { status: 503 });
  }

  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return Response.json({ error: "Expected JSON." }, { status: 415 });
  }
  const body = await request.json().catch(() => null);
  const items: unknown = body?.items;
  const key: unknown = body?.key;
  if (!Array.isArray(items) || items.length < 1 || items.length > 50 || !items.every(validItem)
    || typeof key !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(key)
    || new Set(items.map(({ productId }) => productId)).size !== items.length) {
    return Response.json({ error: "Use up to 50 products and 999 units per product." }, { status: 400 });
  }

  const orderNumber = "FK-" + createHash("sha256").update(`${user.id}:${key}`)
    .digest("hex").slice(0, 20).toUpperCase();
  const where = { orderNumber, userId: user.id };
  const include = { items: { orderBy: { id: "asc" as const } } };
  const response = (order: NonNullable<Awaited<ReturnType<typeof findOrder>>>, status: number) =>
    Response.json({ url: whatsappOrderUrl(number, order) }, { status });
  function findOrder() {
    return prisma.order.findUnique({ where, include });
  }

  try {
    const existing = await findOrder();
    if (existing) return response(existing, 200);

    const order = await prisma.$transaction(async (tx) => {
      const products = await tx.product.findMany({
        where: { id: { in: items.map(({ productId }) => productId) }, available: true, price: { gt: 0 } },
        select: { id: true, name: true, price: true },
      });

      if (products.length !== items.length) return null;
      const productsById = new Map(products.map((product) => [product.id, product]));
      const lines = items.map(({ productId, quantity }) => {
        const product = productsById.get(productId)!;
        return { productId, quantity, productName: product.name, productPrice: product.price };
      });
      const total = lines.reduce(
        (sum, line) => sum.plus(line.productPrice.times(line.quantity)),
        new Prisma.Decimal(0),
      );

      return tx.order.create({
        data: {
          orderNumber,
          userId: user.id,
          customerEmail: user.email,
          customerName: user.email.split("@")[0],
          total,
          items: { create: lines },
        },
        include,
      });
    });

    if (!order) {
      return Response.json({ error: "Some products are unavailable. Review your bag and try again." }, { status: 409 });
    }

    return response(order, 201);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      const existing = await findOrder();
      if (existing) return response(existing, 200);
    }
    console.error("Checkout failed:", error);
    return Response.json({ error: "Could not save your order. Try again." }, { status: 500 });
  }
}
