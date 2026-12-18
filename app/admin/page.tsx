import { redirect } from "next/navigation";
import { logout } from "@/app/actions/auth";
import AdminDashboard from "@/components/AdminDashboard";
import { getCurrentUser } from "@/lib/auth";
import SideMenu from "@/components/SideMenu";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/admin");
  if (user.role !== "ADMIN") redirect("/orders");

  return (
    <>
    
      <form action={logout} className="p-4 flex justify-end bg-amber-200">
        <button type="submit" className="underline mx-3">Sign out</button>
      </form>
      <AdminDashboard />
     
    </>
  );
}
