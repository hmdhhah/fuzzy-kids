import Link from "next/link";
import { ArrowRight, ClipboardList, Clock3, IndianRupee, PackageCheck, Plus } from "lucide-react";
import { getOverview } from "@/lib/admin/orders";
import { requireAdmin } from "@/lib/auth";
import { formatPrice } from "@/lib/categories";
import OrderTable from "@/components/admin/OrderTable";

const monthFormat = new Intl.DateTimeFormat("en-IN", { month: "short", year: "2-digit", timeZone: "UTC" });

export default async function AdminPage() {
  await requireAdmin("/admin");
  const data = await getOverview();
  const cards = [
    { label: "Total revenue", value: formatPrice(data.revenue), icon: IndianRupee },
    { label: "Total orders", value: data.totalOrders, icon: ClipboardList },
    { label: "Active products", value: data.active, icon: PackageCheck },
    { label: "Pending orders", value: data.pendingOrders, icon: Clock3 },
  ];
  const maxRevenue = Math.max(0, ...data.sales.map(({ revenue }) => revenue.toNumber()));

  return (
    <>
      <div className="admin-toolbar">
        <p className="admin-muted text-sm">Sales, fulfillment, and product availability at a glance.</p>
        <div className="flex flex-wrap gap-2">
          <Link className="admin-button" href="/admin/orders">Manage orders <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link className="admin-button admin-button-primary" href="/admin/products/new"><Plus size={17} aria-hidden="true" /> Add product</Link>
        </div>
      </div>
      <section className="admin-metrics" aria-label="Store metrics">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="admin-panel admin-panel-padding space-y-3">
            <span className="grid size-9 place-items-center rounded-lg bg-[#fce4e5] text-[#74334c]">
              <Icon size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="admin-muted text-sm">{label}</p>
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums wrap-anywhere">{typeof value === "number" ? value.toLocaleString("en-IN") : value}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="admin-split">
        <section className="admin-panel admin-panel-padding space-y-4" aria-labelledby="sales-heading">
          <div>
            <h2 id="sales-heading" className="admin-section-heading">Sales overview</h2>
            <p className="admin-muted mt-1 text-sm">Recorded paid INR payments by order month · last 6 months</p>
          </div>
          {maxRevenue > 0 ? (
            <>
              <div className="admin-sales" aria-hidden="true">
                {data.sales.map(({ month, revenue }) => (
                  <div key={month}>
                    <div className="admin-sales-bar"><span style={{ height: `${(revenue.toNumber() / maxRevenue) * 100}%` }} /></div>
                    <p className="admin-muted mt-2 text-center text-xs">{monthFormat.format(new Date(`${month}-01T00:00:00Z`))}</p>
                  </div>
                ))}
              </div>
              <details className="text-sm">
                <summary className="admin-link cursor-pointer">Monthly values</summary>
                <dl className="mt-2 space-y-2">
                  {data.sales.map(({ month, revenue }) => (
                    <div key={month} className="flex justify-between gap-3">
                      <dt>{monthFormat.format(new Date(`${month}-01T00:00:00Z`))}</dt>
                      <dd className="tabular-nums">{formatPrice(revenue.toNumber())}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            </>
          ) : <p className="admin-muted rounded-lg bg-stone-50 px-4 py-8 text-center text-sm">No recorded paid sales in this period.</p>}
        </section>
        <section className="admin-panel admin-panel-padding space-y-4" aria-labelledby="availability-heading">
          <h2 id="availability-heading" className="admin-section-heading">Product availability</h2>
          {data.active + data.inactive > 0 ? (
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-3 rounded-lg bg-stone-50 p-3"><dt>Available</dt><dd className="font-semibold tabular-nums">{data.active}</dd></div>
              <div className="flex justify-between gap-3 rounded-lg bg-stone-50 p-3"><dt>Unavailable</dt><dd className="font-semibold tabular-nums">{data.inactive}</dd></div>
            </dl>
          ) : <p className="admin-muted text-sm">No products in the catalog yet.</p>}
          <Link className="admin-link inline-flex items-center gap-2 text-sm" href="/admin/inventory">
            View inventory <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </section>
      </div>
      <section className="space-y-3" aria-labelledby="recent-heading">
        <div className="admin-toolbar">
          <h2 id="recent-heading" className="admin-section-heading">Recent orders</h2>
          <Link className="admin-link text-sm" href="/admin/orders">View all orders</Link>
        </div>
        <OrderTable orders={data.recent} />
      </section>
    </>
  );
}
