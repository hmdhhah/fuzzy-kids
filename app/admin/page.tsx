import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ArrowRight, Clock3, PackageCheck, PackageX } from "lucide-react";
import Link from "next/link";

const statusStyles: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-900",
  CONFIRMED: "bg-emerald-100 text-emerald-900",
  PROCESSING: "bg-blue-100 text-blue-900",
  SHIPPED: "bg-indigo-100 text-indigo-900",
  DELIVERED: "bg-emerald-100 text-emerald-900",
  CANCELLED: "bg-rose-100 text-rose-900",
};

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
});

export default async function AdminPage() {
  await requireAdmin("/admin");

  const [pending, available, unavailable, recentOrders] = await Promise.all([
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.product.count({ where: { available: true } }),
    prisma.product.count({ where: { available: false } }),
    prisma.order.findMany({
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      take: 5,
      select: {
        id: true,
        orderNumber: true,
        customerEmail: true,
        createdAt: true,
        status: true,
      },
    }),
  ]);

  const cards = [
    {
      label: "Pending orders",
      count: pending,
      href: "/admin/orders",
      icon: Clock3,
      color: "bg-amber-100 text-amber-900",
    },
    {
      label: "Available products",
      count: available,
      href: "/admin/products",
      icon: PackageCheck,
      color: "bg-emerald-100 text-emerald-900",
    },
    {
      label: "Unavailable products",
      count: unavailable,
      href: "/admin/products",
      icon: PackageX,
      color: "bg-rose-100 text-rose-900",
    },
  ];

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-8 sm:py-8">
      <h1 className="text-3xl font-bold tracking-tight">Store overview</h1>

      <section aria-label="Store summary" className="grid gap-4 sm:grid-cols-3">
        {cards.map(({ label, count, href, icon: Icon, color }) => (
          <Link
            key={label}
            href={href}
            className="rounded-2xl border border-stone-200 bg-white p-5 hover:border-rose-300 hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className={`rounded-xl p-2.5 ${color}`}>
                <Icon size={20} aria-hidden="true" />
              </span>
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="text-stone-500"
              />
            </div>
            <p className="mt-4 text-sm font-medium text-stone-600">{label}</p>
            <p className="mt-1 text-3xl font-bold tabular-nums">{count}</p>
          </Link>
        ))}
      </section>

      <section
        aria-labelledby="recent-orders-title"
        className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
      >
        <div className="flex items-center justify-between gap-3 border-b border-stone-200 px-5 py-4">
          <h2 id="recent-orders-title" className="text-lg font-semibold">
            Recent orders
          </h2>
          <Link
            href="/admin/orders"
            className="text-sm font-semibold text-rose-800 hover:underline"
          >
            View all orders
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="px-5 py-8 text-sm text-stone-600">No orders yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table
              aria-labelledby="recent-orders-title"
              className="w-full min-w-[32rem] text-left text-sm"
            >
              <thead className="bg-stone-50 text-stone-600">
                <tr>
                  <th scope="col" className="px-5 py-3">Order</th>
                  <th scope="col" className="px-5 py-3">Customer</th>
                  <th scope="col" className="px-5 py-3">Date</th>
                  <th scope="col" className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="whitespace-nowrap px-5 py-4">
                      <Link
                        href={`/admin/orders#order-${order.id}`}
                        className="font-semibold text-rose-800 hover:underline"
                      >
                        {order.orderNumber}
                      </Link>
                    </td>
                    <td className="break-all px-5 py-4">
                      {order.customerEmail}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      {dateFormat.format(order.createdAt)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                          statusStyles[order.status] ?? "bg-stone-100 text-stone-800"
                        }`}
                      >
                        {order.status.toLowerCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}