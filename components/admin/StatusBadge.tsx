const tones: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-900",
  CONFIRMED: "bg-blue-100 text-blue-900",
  PROCESSING: "bg-blue-100 text-blue-900",
  SHIPPED: "bg-violet-100 text-violet-900",
  DELIVERED: "bg-emerald-100 text-emerald-900",
  CANCELLED: "bg-rose-100 text-rose-900",
  PAID: "bg-emerald-100 text-emerald-900",
  FAILED: "bg-rose-100 text-rose-900",
  AVAILABLE: "bg-emerald-100 text-emerald-900",
  NEW: "bg-rose-100 text-rose-900",
};

export default function StatusBadge({ status }: { status: string }) {
  return <span className={`admin-pill capitalize ${tones[status] ?? "bg-stone-100 text-stone-700"}`}>{status.toLowerCase()}</span>;
}
