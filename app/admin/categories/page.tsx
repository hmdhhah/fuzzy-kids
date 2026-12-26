import Link from "next/link";
import { AdminTable, EmptyState, adminHref } from "@/components/admin/AdminTable";
import { getCategories } from "@/lib/admin/products";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "Categories" };

export default async function CategoriesPage() {
  await requireAdmin("/admin/categories");
  const categories = await getCategories();

  return (
    <>
      <p className="admin-muted text-sm">Categories come from the labels assigned to products. Edit a product to change its category.</p>
      {!categories.length ? <EmptyState>No product categories yet.</EmptyState> : (
        <AdminTable label="Product categories" columns={["Category", "Products", "Available", "Unavailable", "Actions"]}>
          {categories.map(({ key, name, total, available }) => (
            <tr key={key === null ? "uncategorized" : `category-${key}`}>
              <td className="font-semibold wrap-anywhere">{name ?? "Uncategorized"}</td>
              <td className="tabular-nums">{total}</td>
              <td className="tabular-nums">{available}</td>
              <td className="tabular-nums">{total - available}</td>
              <td>
                <Link className="admin-link whitespace-nowrap" href={adminHref("/admin/products", { category: key === null ? "unassigned" : `label:${key}` })}>
                  View products
                </Link>
              </td>
            </tr>
          ))}
        </AdminTable>
      )}
    </>
  );
}
