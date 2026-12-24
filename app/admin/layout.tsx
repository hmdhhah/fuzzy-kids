import { logout } from "@/app/actions/auth";
import AdminSidebar from "@/components/AdminSidebar";
import { LogOut } from "lucide-react";
import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-950 md:grid md:grid-cols-[14rem_minmax(0,1fr)]">
      <AdminSidebar />

      <div className="min-w-0">
        <header className="flex items-center justify-between gap-4 border-b border-stone-200 bg-white px-4 py-3 sm:px-8">
          <span className="text-lg font-semibold text-stone-700">
            Admin dashboard{" "}
          </span>

          <form action={logout}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg border border-stone-200 px-3 py-2 text-sm font-medium hover:bg-stone-100"
            >
              <LogOut size={16} aria-hidden="true" />
              Sign out
            </button>
          </form>
        </header>

        {children}
      </div>
    </div>
  );
}
