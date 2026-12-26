import Link from "next/link";
import type { OrderSummary } from "@/lib/admin/orders";
import { formatOrderNumber } from "@/lib/order-number";
import { AdminTable, EmptyState } from "./AdminTable";
import StatusBadge from "./StatusBadge";

export const adminDate = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export function orderMoney(amount: number, currency: string) {
  return /^[A-Z]{3}$/.test(currency)
    ? new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(amount)
    : `${amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })} ${currency}`;
}

export default function OrderTable({ orders, empty = "No orders yet." }: { orders: OrderSummary[]; empty?: string }) {
  if (!orders.length) return <EmptyState>{empty}</EmptyState>;

  return (
    <AdminTable label="Orders" columns={["Order", "Customer", "Placed", "Total", "Status"]} minWidth="42rem">
      {orders.map((order) => (
        <tr key={order.id}>
          <td className="whitespace-nowrap">
            <Link href={`/admin/orders/${order.id}`} className="admin-link">{formatOrderNumber(order.id)}</Link>
          </td>
          <td className="min-w-36 wrap-anywhere">
            <div className="font-semibold">{order.customerName}</div>
            <div className="admin-muted text-xs">{order.customerEmail}</div>
          </td>
          <td className="whitespace-nowrap"><time dateTime={order.createdAt.toISOString()}>{adminDate.format(order.createdAt)}</time></td>
          <td className="whitespace-nowrap tabular-nums">{orderMoney(order.total.toNumber(), order.currency)}</td>
          <td><StatusBadge status={order.status} /></td>
        </tr>
      ))}
    </AdminTable>
  );
}
