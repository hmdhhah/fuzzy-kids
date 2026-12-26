"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  ArrowUpRight, ClipboardList, Layers3, LayoutDashboard, LogOut,
  Menu, Package, Settings, Tags, Users, X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/actions/auth";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/inventory", label: "Inventory", icon: Layers3 },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

function SidebarContent({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <>
      <Link href="/admin" className="admin-brand" onClick={onNavigate}>
        Fuzzy Kids<span>.</span>
      </Link>
      <nav className="admin-nav" aria-label="Admin navigation">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`));
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={onNavigate}>
              <Icon size={18} aria-hidden="true" /> {label}
            </Link>
          );
        })}
      </nav>
      <div className="admin-sidebar-footer">
        <Link href="/" onClick={onNavigate}><ArrowUpRight size={18} aria-hidden="true" /> View storefront</Link>
        <form action={logout}>
          <button type="submit"><LogOut size={18} aria-hidden="true" /> Sign out</button>
        </form>
      </div>
    </>
  );
}

export default function AdminSidebar({ email, children }: { email: string; children: ReactNode }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const desktop = matchMedia("(min-width: 58rem)");
    function closeOnDesktop() {
      if (desktop.matches) dialog.current?.close();
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);
  const section = links.find(({ href }) => href !== "/admin" && (pathname === href || pathname.startsWith(`${href}/`))) ?? links[0];
  const detail = pathname !== section.href;
  let title = section.label;
  if (detail && section.label === "Products") title = pathname.endsWith("/new") ? "Add product" : "Edit product";
  if (detail && section.label === "Orders") title = "Order details";
  if (detail && section.label === "Customers") title = "Customer details";

  return (
    <>
      <aside className="admin-sidebar"><SidebarContent pathname={pathname} /></aside>
      <dialog id="admin-mobile-nav" aria-label="Admin menu" ref={dialog} className="admin-drawer">
        <button type="button" className="admin-icon-button admin-drawer-close" aria-label="Close navigation" onClick={() => dialog.current?.close()}>
          <X size={20} aria-hidden="true" />
        </button>
        <SidebarContent pathname={pathname} onNavigate={() => dialog.current?.close()} />
      </dialog>
      <div className="min-w-0">
        <header className="admin-header">
          <button type="button" className="admin-icon-button admin-menu-toggle" aria-label="Open navigation" aria-controls="admin-mobile-nav" onClick={() => dialog.current?.showModal()}>
            <Menu size={21} aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="admin-breadcrumb">
              {pathname === "/admin" ? <span aria-current="page">Admin</span> : <Link href="/admin">Admin</Link>}
              {pathname !== "/admin" && (
                <><span aria-hidden="true">/</span>{detail ? <Link href={section.href}>{section.label}</Link> : <span aria-current="page">{title}</span>}</>
              )}
              {detail && <><span aria-hidden="true">/</span><span aria-current="page">{title}</span></>}
            </nav>
            <h1>{title}</h1>
          </div>
          <Link href="/admin/settings" className="admin-profile" aria-label={`Administrator profile for ${email}`} title={email}>
            <span aria-hidden="true" className="admin-avatar">{email.slice(0, 1).toUpperCase()}</span>
            <span className="admin-profile-text"><strong>Administrator</strong><small>{email}</small></span>
          </Link>
        </header>
        <main className="admin-main" id="admin-main" tabIndex={-1}>{children}</main>
      </div>
    </>
  );
}
