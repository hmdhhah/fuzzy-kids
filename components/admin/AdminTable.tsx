import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Query } from "@/lib/admin/query";

export function AdminTable({
  label, columns, children, minWidth = "36rem",
}: {
  label: string;
  columns: string[];
  children: ReactNode;
  minWidth?: string;
}) {
  return (
    <div className="admin-panel admin-table-scroll" role="region" aria-label={label} tabIndex={0}>
      <table className="admin-table" style={{ minWidth }}>
        <caption className="sr-only">{label}</caption>
        <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function adminHref(path: string, query: Query, updates: Record<string, string> = {}) {
  const entries = Object.entries({ ...query, ...updates }).flatMap(([key, value]) =>
    typeof value === "string" && value ? [[key, value]] : [],
  );
  const search = new URLSearchParams(entries).toString();
  return search ? `${path}?${search}` : path;
}

export function Pagination({
  path, query, index, pages, total,
}: {
  path: string;
  query: Query;
  index: number;
  pages: number;
  total: number;
}) {
  if (!total) return null;

  return (
    <nav className="admin-toolbar text-sm" aria-label="Pagination">
      <p className="admin-muted">{total.toLocaleString("en-IN")} results · Page {index} of {pages}</p>
      <div className="flex gap-2">
        {index > 1 && (
          <Link className="admin-button" href={adminHref(path, query, { page: String(index - 1), notice: "" })}>
            <ChevronLeft size={16} aria-hidden="true" /> Previous
          </Link>
        )}
        {index < pages && (
          <Link className="admin-button" href={adminHref(path, query, { page: String(index + 1), notice: "" })}>
            Next <ChevronRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>
    </nav>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="admin-panel admin-panel-padding admin-muted text-sm">{children}</div>;
}
