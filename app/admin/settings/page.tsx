import { requireAdmin } from "@/lib/auth";
import { storeWhatsAppNumber } from "@/lib/order-message";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const admin = await requireAdmin("/admin/settings");
  const storage = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
    && process.env.NEXT_PUBLIC_SANITY_DATASET && process.env.SANITY_API_WRITE_TOKEN);
  return (
    <div className="admin-split">
      <section className="admin-panel admin-panel-padding space-y-4">
        <h2 className="admin-section-heading">Administrator account</h2>
        <dl className="grid gap-3 text-sm">
          <div><dt className="admin-muted">Email address</dt><dd className="wrap-anywhere">{admin.email}</dd></div>
          <div><dt className="admin-muted">Role</dt><dd>Administrator</dd></div>
        </dl>
      </section>
      <section className="admin-panel admin-panel-padding space-y-4">
        <h2 className="admin-section-heading">Store configuration</h2>
        <dl className="grid gap-3 text-sm">
          <div><dt className="admin-muted">Currency</dt><dd>INR (₹)</dd></div>
          <div><dt className="admin-muted">WhatsApp checkout</dt><dd>{storeWhatsAppNumber() ? "Configured" : "Needs configuration"}</dd></div>
          <div><dt className="admin-muted">Product image storage</dt><dd>{storage ? "Configured" : "Needs configuration"}</dd></div>
        </dl>
      </section>
    </div>
  );
}
