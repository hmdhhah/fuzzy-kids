import type { Metadata } from "next";
import type { ReactNode } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import { getCurrentUser } from "@/lib/auth";
import "./admin.css";

export const metadata: Metadata = {
  title: { default: "Fuzzy Kids Admin", template: "%s | Fuzzy Kids Admin" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const admin = await getCurrentUser();
  if (admin?.role !== "ADMIN") return children;

  return (
    <div className="admin-shell">
      <a href="#admin-main" className="admin-skip">Skip to content</a>
      <AdminSidebar email={admin.email}>{children}</AdminSidebar>
    </div>
  );
}
