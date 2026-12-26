import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Pagination } from "@/components/admin/AdminTable";
import OrderTable from "@/components/admin/OrderTable";
import { getCustomer } from "@/lib/admin/customers";
import { listOrders } from "@/lib/admin/orders";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "Customer details" };

export default async function CustomerPage({ params, searchParams }: PageProps<"/admin/customers/[id]">) {
  const { id } = await params;
  const valid = /^[a-zA-Z0-9_-]{1,128}$/.test(id);
  const path = valid ? `/admin/customers/${id}` : "/admin/customers";
  await requireAdmin(path);
  if (!valid) notFound();

  const customer = await getCustomer(id);
  if (!customer) notFound();
  const { page } = await searchParams;
  const query = { page };
  const result = await listOrders(query, customer.id);

  return (
    <>
      <div className="admin-toolbar">
        <h2 className="admin-section-heading wrap-anywhere">{customer.email}</h2>
        <Link className="admin-button" href="/admin/customers"><ArrowLeft size={16} aria-hidden="true" /> All customers</Link>
      </div>
      <h2 className="admin-section-heading">Order history</h2>
      <OrderTable orders={result.rows} empty="This customer has no orders." />
      <Pagination path={path} query={query} {...result} />
    </>
  );
}
