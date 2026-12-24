import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const date = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

async function updatePendingOrder(form: FormData) {
  "use server";
  await requireAdmin("/admin/orders");
  const id = Number(form.get("orderId"));
  const status = form.get("status");
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) return;
  if (status !== "CONFIRMED" && status !== "CANCELLED") return;

  await prisma.order.updateMany({
    where: { id, status: "PENDING" },
    data: { status },
  });
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
  revalidatePath("/orders");
}

export default async function AdminOrdersPage() {
  await requireAdmin("/admin/orders");
  const orders = await prisma.order.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    include: { items: { orderBy: { id: "asc" } } },
  });

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 sm:p-8">
      <h1 className="text-3xl font-bold">Orders</h1>
      {orders.length === 0 && <p>No orders yet.</p>}
      {orders.map((order) => {
        const money = new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: order.currency,
        });
        return (
          <article key={order.id} id={`order-${order.id}`} className="space-y-3 rounded-xl border bg-white p-5">
            <header className="flex flex-wrap justify-between gap-2">
              <h2 className="font-semibold">{order.orderNumber}</h2>
              <span className="rounded bg-pink-50 px-2 py-1 text-sm capitalize">{order.status.toLowerCase()}</span>
            </header>
            <p className="break-all text-sm">{order.customerEmail} · {date.format(order.createdAt)}</p>
            {order.customerPhone && <p className="text-sm">{order.customerPhone}</p>}
            {order.deliveryAddress && <p className="text-sm">{order.deliveryAddress}</p>}
            <ul className="space-y-2 border-t pt-3">
              {order.items.map((item) => (
                <li key={item.id} className="flex justify-between gap-3">
                  <span>{item.quantity} × {item.productName}</span>
                  <span>{money.format(item.productPrice.times(item.quantity).toNumber())}</span>
                </li>
              ))}
            </ul>
            <p className="font-semibold">Total {money.format(order.total.toNumber())}</p>
            {order.status === "PENDING" && (
              <form action={updatePendingOrder} className="flex flex-wrap gap-2">
                <input type="hidden" name="orderId" value={order.id} />
                <button className="rounded-lg bg-pink-700 px-4 py-2 text-white" name="status" value="CONFIRMED">
                  Confirm order
                </button>
                <button className="rounded-lg border px-4 py-2" name="status" value="CANCELLED">
                  Cancel order
                </button>
              </form>
            )}
          </article>
        );
      })}
    </main>
  );
}
