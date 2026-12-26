import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { storeWhatsAppNumber, whatsappOrderUrl } from "@/lib/order-message";
import { formatOrderNumber } from "@/lib/order-number";
import { prisma } from "@/lib/prisma";

const date = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
});

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/orders");

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    include: { items: { orderBy: { id: "asc" } } },
  });
  const number = storeWhatsAppNumber();

  return (
    <main className="bg-white rounded-3xl px-10 mb-9 mx-auto max-w-4xl py-10">
      <h1 className="mb-6 text-3xl font-bold">My Orders</h1>
      {orders.length === 0 ? (
        <p>You have no orders yet. <Link className="underline" href="/shop">Shop now</Link></p>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => {
            const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: order.currency });
            return (
              <li key={order.id} className="rounded-xl border p-5">
                <div className="flex flex-wrap justify-between gap-2">
                  <h2 className="font-semibold">{formatOrderNumber(order.id)}</h2>
                  <span className="rounded bg-rose-50 px-2 py-1 text-sm">{order.status}</span>
                </div>
                <p className="mt-1 text-sm text-stone-600">{date.format(order.createdAt)}</p>
                <ul className="my-4 space-y-2">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex justify-between gap-4">
                      <span>{item.quantity} × {item.productName}</span>
                      <span>{money.format(item.productPrice.times(item.quantity).toNumber())}</span>
                    </li>
                  ))}
                </ul>
                <p className="border-t pt-3 font-semibold">Total {money.format(order.total.toNumber())}</p>
                {order.status === "PENDING" && number && (
                  <a className="mt-3 inline-block underline" href={whatsappOrderUrl(number, order)}>
                    Open in WhatsApp
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
