"use client";

import {
  ArrowUpRight,
  ClipboardList,
  LayoutDashboard,
  Package,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
];

const linkClass =
  "inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium";

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-stone-200 bg-white p-4 md:sticky md:top-0 md:flex md:min-h-screen md:flex-col md:self-start md:border-r md:border-b-0">
      <Link
        href="/admin"
        className="block px-3 py-2 text-xl wordmark" aria-label="Fuzzy Kids home"
      >
       <span>Fuzzy</span>  Kids <b>.</b>
      </Link>

      <nav
        aria-label="Admin navigation"
        className="mt-3 flex flex-wrap gap-1 md:mt-6 md:flex-col"
      >
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== "/admin" && pathname.startsWith(`${href}/`));

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`${linkClass} ${
                active
                  ? "bg-rose-100 text-rose-900"
                  : "text-stone-700 hover:bg-stone-100"
              }`}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/"
        className={`${linkClass} mt-3 text-stone-700 hover:bg-stone-100 md:mt-auto`}
      >
        <ArrowUpRight size={18} aria-hidden="true" />
        View storefront
      </Link>
    </aside>
  );
}