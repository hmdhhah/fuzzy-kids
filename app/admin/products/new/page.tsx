import AddProduct from "@/components/AddProduct";
import { requireAdmin } from "@/lib/auth";
import { getCategories } from "@/lib/admin/products";

export const metadata = { title: "Add product" };

export default async function NewProductPage() {
  await requireAdmin("/admin/products/new");
  const categories = (await getCategories()).flatMap(({ name }) => name ? [name] : []);
  return <AddProduct categories={categories} />;
}
