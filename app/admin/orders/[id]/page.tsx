import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AdminTable } from "@/components/admin/AdminTable";
import { adminDate, orderMoney } from "@/components/admin/OrderTable";
import OrderStatusForm from "@/components/admin/OrderStatusForm";
import StatusBadge from "@/components/admin/StatusBadge";
import { requireAdmin } from "@/lib/auth";
import { allowedTransitions, getOrder } from "@/lib/admin/orders";
import { parseId } from "@/lib/admin/query";
import { formatOrderNumber } from "@/lib/order-number";

export const metadata = { title: "Order details" };

export default async function OrderPage({ params }: PageProps<"/admin/orders/[id]">) {
  const id = parseId((await params).id);
  await requireAdmin(id ? `/admin/orders/${id}` : "/admin/orders");
  if (!id) notFound();
  const order = await getOrder(id);
  if (!order) notFound();

  const money = (value: number) => orderMoney(value, order.currency);
  return (
    <>
      <div className="admin-toolbar">
        <div>
          <h2 className="admin-section-heading wrap-anywhere">{formatOrderNumber(order.id)}</h2>
          <time className="admin-muted text-sm" dateTime={order.createdAt.toISOString()}>{adminDate.format(order.createdAt)}</time>
        </div>
        <Link className="admin-button" href="/admin/orders"><ArrowLeft size={16} aria-hidden="true" /> All orders</Link>
      </div>
      <div className="admin-split">
        <section className="admin-panel admin-panel-padding space-y-3">
          <h2 className="admin-section-heading">Customer</h2>
          <p className="font-semibold wrap-anywhere">{order.customerName}</p>
          <p className="admin-muted text-sm wrap-anywhere">{order.customerEmail}</p>
          {order.customerPhone && <p className="text-sm wrap-anywhere">{order.customerPhone}</p>}
          {order.deliveryAddress && <p className="whitespace-pre-wrap text-sm wrap-anywhere">{order.deliveryAddress}</p>}
        </section>
        <section className="admin-panel admin-panel-padding space-y-3">
          <div className="admin-toolbar"><h2 className="admin-section-heading">Fulfillment</h2><StatusBadge status={order.status} /></div>
          <OrderStatusForm id={id} status={order.status} options={allowedTransitions(order.status)} />
          <div className="space-y-1 border-t border-stone-200 pt-3 text-sm">
            <h3 className="font-semibold">Payment</h3>
            {order.payment ? (
              <p className="flex flex-wrap items-center gap-2">
                <StatusBadge status={order.payment.status} />
                {order.payment.method === "COD" ? "Cash on delivery" : "Online"} · {money(order.payment.amount.toNumber())}
              </p>
            ) : <p className="admin-muted">No payment recorded.</p>}
          </div>
        </section>
      </div>
      <AdminTable label="Ordered products" columns={["Product", "Quantity", "Unit price", "Line total"]} minWidth="24rem">
        {order.items.map((item) => (
          <tr key={item.id}>
            <td className="wrap-anywhere">{item.productName}</td>
            <td>{item.quantity}</td>
            <td className="whitespace-nowrap">{money(item.productPrice.toNumber())}</td>
            <td className="whitespace-nowrap">{money(item.productPrice.times(item.quantity).toNumber())}</td>
          </tr>
        ))}
        <tr><td colSpan={3} className="font-bold">Order total</td><td className="font-bold whitespace-nowrap">{money(order.total.toNumber())}</td></tr>
      </AdminTable>
    </>
  );
}
