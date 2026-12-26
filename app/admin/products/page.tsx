import ProductList from "@/components/admin/ProductList";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "Products" };

export default async function ProductsPage({ searchParams }: PageProps<"/admin/products">) {
  await requireAdmin("/admin/products");
  return <ProductList query={await searchParams} />;
}
