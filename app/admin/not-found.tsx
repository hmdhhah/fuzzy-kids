import Link from "next/link";

export default function AdminNotFound() {
  return (
    <section className="admin-panel admin-panel-padding space-y-3">
      <h2 className="admin-section-heading">Record not found</h2>
      <Link className="admin-link" href="/admin">Back to overview</Link>
    </section>
  );
}
