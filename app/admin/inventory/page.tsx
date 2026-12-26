import ProductList from "@/components/admin/ProductList";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "Inventory" };

export default async function InventoryPage({ searchParams }: PageProps<"/admin/inventory">) {
  await requireAdmin("/admin/inventory");
  return <ProductList inventory query={await searchParams} />;
}
