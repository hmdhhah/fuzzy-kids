import { requireAdmin } from "@/lib/auth";
import { isOrderStatus, listOrders, orderStatuses } from "@/lib/admin/orders";
import { queryValue } from "@/lib/admin/query";
import { Pagination } from "@/components/admin/AdminTable";
import { Filters, FilterSelect } from "@/components/admin/Filters";
import OrderTable from "@/components/admin/OrderTable";

export const metadata = { title: "Orders" };

export default async function OrdersPage({ searchParams }: PageProps<"/admin/orders">) {
  await requireAdmin("/admin/orders");
  const query = await searchParams;
  const result = await listOrders(query);
  const status = queryValue(query, "status");

  return (
    <>
      <Filters path="/admin/orders" q={queryValue(query, "q")} placeholder="Order number, name, email, or phone">
        <FilterSelect name="status" label="Order status" value={isOrderStatus(status) ? status : ""}>
          <option value="">All statuses</option>
          {orderStatuses.map((status) => <option key={status} value={status}>{status[0] + status.slice(1).toLowerCase()}</option>)}
        </FilterSelect>
      </Filters>
      <OrderTable orders={result.rows} empty="No orders match the current filters." />
      <Pagination path="/admin/orders" query={query} {...result} />
    </>
  );
}
