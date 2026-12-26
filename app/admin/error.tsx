"use client";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <section className="admin-panel admin-panel-padding space-y-4">
      <p role="alert" className="admin-notice admin-notice-error">This admin page could not be loaded.</p>
      <button type="button" className="admin-button" onClick={reset}>Try again</button>
    </section>
  );
}
