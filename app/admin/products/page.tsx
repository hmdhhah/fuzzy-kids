import AdminProducts from "@/components/AdminProducts";
import { requireAdmin } from "@/lib/auth";

export default async function AdminProductsPage() {
  await requireAdmin("/admin/products");
  return <AdminProducts />;
}
