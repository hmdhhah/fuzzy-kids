import { notFound } from "next/navigation";
import AddProduct from "@/components/AddProduct";
import { requireAdmin } from "@/lib/auth";
import { getCategories, getProduct } from "@/lib/admin/products";
import { parseId } from "@/lib/admin/query";

export const metadata = { title: "Edit product" };

export default async function EditProductPage({ params }: PageProps<"/admin/products/[id]/edit">) {
  const id = parseId((await params).id);
  await requireAdmin(id ? `/admin/products/${id}/edit` : "/admin/products");
  if (!id) notFound();

  const [product, categories] = await Promise.all([getProduct(id), getCategories()]);
  if (!product) notFound();

  return <AddProduct key={id} product={{ ...product, price: product.price.toString() }} categories={categories.flatMap(({ name }) => name ? [name] : [])} />;
}
