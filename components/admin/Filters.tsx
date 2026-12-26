import type { ReactNode } from "react";
import Form from "next/form";
import Link from "next/link";
import { Search } from "lucide-react";

export function Filters({ path, q, placeholder, children }: {
  path: string;
  q: string;
  placeholder: string;
  children?: ReactNode;
}) {
  return (
    <Form action={path} className="admin-panel admin-panel-padding admin-fields" key={q}>
      <label className="admin-field grow">
        Search
        <input className="admin-input" type="search" name="q" maxLength={120} defaultValue={q} placeholder={placeholder} />
      </label>
      {children}
      <button className="admin-button" type="submit"><Search size={16} aria-hidden="true" /> Apply filters</button>
      <Link className="admin-button" href={path}>Clear</Link>
    </Form>
  );
}

export function FilterSelect({ name, label, value, children }: {
  name: string;
  label: string;
  value: string;
  children: ReactNode;
}) {
  return (
    <label className="admin-field max-w-full" key={value}>
      {label}
      <select className="admin-input" name={name} defaultValue={value}>{children}</select>
    </label>
  );
}
