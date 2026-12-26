import Link from "next/link";
import { AdminTable, EmptyState, Pagination } from "@/components/admin/AdminTable";
import { Filters } from "@/components/admin/Filters";
import { listCustomers } from "@/lib/admin/customers";
import { queryValue } from "@/lib/admin/query";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "Customers" };

export default async function CustomersPage({ searchParams }: PageProps<"/admin/customers">) {
  await requireAdmin("/admin/customers");
  const query = await searchParams;
  const result = await listCustomers(query);

  return (
    <>
      <Filters path="/admin/customers" q={queryValue(query, "q")} placeholder="Customer email" />
      {result.rows.length ? (
        <AdminTable label="Customer accounts" columns={["Email", "Orders", "Actions"]} minWidth="24rem">
          {result.rows.map((customer) => (
            <tr key={customer.id}>
              <td className="wrap-anywhere">{customer.email}</td>
              <td className="tabular-nums">{customer._count.orders}</td>
              <td><Link className="admin-link whitespace-nowrap" href={`/admin/customers/${customer.id}`} aria-label={`View order history for ${customer.email}`}>View history</Link></td>
            </tr>
          ))}
        </AdminTable>
      ) : <EmptyState>No customer accounts match this search.</EmptyState>}
      <Pagination path="/admin/customers" query={query} {...result} />
    </>
  );
}
