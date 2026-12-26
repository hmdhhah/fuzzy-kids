import Link from "next/link";
import { Plus } from "lucide-react";
import { formatPrice } from "@/lib/categories";
import { getCategories, listProducts } from "@/lib/admin/products";
import { queryValue, type Query } from "@/lib/admin/query";
import { AdminTable, EmptyState, Pagination, adminHref } from "./AdminTable";
import { FilterSelect, Filters } from "./Filters";
import { AvailabilityControl, DeleteProduct } from "./ProductControls";
import { ProductThumbnail } from "./ProductThumbnail";
import StatusBadge from "./StatusBadge";

export default async function ProductList({ query, inventory = false }: { query: Query; inventory?: boolean }) {
  const path = inventory ? "/admin/inventory" : "/admin/products";
  const category = queryValue(query, "category", 130);
  const [result, findCategories] = await Promise.all([listProducts(query, inventory), getCategories()]);
  const notice = queryValue(query, "notice");
  const message = notice === "created" ? "Product added."
    : notice === "updated" ? "Product updated."
    : notice === "deleted" ? "Product deleted." : "";

  return (
    <>
      <div className="admin-toolbar">
        <p className="admin-muted text-sm">
          {inventory ? "Choose which products are available for sale." : "Manage your catalog, prices, and new arrivals."}
        </p>
        {!inventory && <Link className="admin-button admin-button-primary" href="/admin/products/new"><Plus size={17} aria-hidden="true" /> Add product</Link>}
      </div>
      {message && <p role="status" className="admin-notice">{message}</p>}
      <Filters path={path} q={queryValue(query, "q")} placeholder="Product name">
        <FilterSelect name="category" label="Category" value={category}>
          <option value="">All categories</option>
          {findCategories.map((row) => (
            <option key={row.key === null ? "unassigned" : `label:${row.key}`} value={row.key === null ? "unassigned" : `label:${row.key}`}>
              {row.name ?? "Uncategorized"}
            </option>
          ))}
        </FilterSelect>
        <FilterSelect name="availability" label="Availability" value={queryValue(query, "availability")}>
          <option value="">All statuses</option><option value="available">Available</option><option value="unavailable">Unavailable</option>
        </FilterSelect>
        {!inventory && (
          <FilterSelect name="arrival" label="New arrivals" value={queryValue(query, "arrival")}>
            <option value="">All products</option><option value="new">New arrivals</option><option value="standard">Standard</option>
          </FilterSelect>
        )}
        <FilterSelect name="sort" label="Sort by" value={queryValue(query, "sort")}>
          <option value="newest">Newest</option><option value="name">Name A–Z</option>
          <option value="priceAsc">Price low to high</option><option value="priceDesc">Price high to low</option>
        </FilterSelect>
      </Filters>
      {result.rows.length > 0 ? (
        <AdminTable label={inventory ? "Inventory" : "Products"} columns={["Product", "Category", "Price", "Availability", ...(!inventory ? ["New arrival"] : []), "Actions"]} minWidth="45rem">
          {result.rows.map((product) => (
            <tr key={product.id}>
              <td>
                <Link href={`/admin/products/${product.id}/edit`} className="admin-link flex min-w-36 items-center gap-3 wrap-anywhere">
                  <ProductThumbnail image={product.image} />{product.name}
                </Link>
              </td>
              <td className="min-w-24 wrap-anywhere">{product.category?.trim() || "Uncategorized"}</td>
              <td className="whitespace-nowrap tabular-nums">{formatPrice(product.price.toNumber())}</td>
              <td><StatusBadge status={product.available ? "AVAILABLE" : "UNAVAILABLE"} /></td>
              {!inventory && <td>{product.isNewArrival ? <StatusBadge status="NEW" /> : "Standard"}</td>}
              <td>
                {inventory ? <AvailabilityControl id={product.id} name={product.name} available={product.available} /> : (
                  <div className="flex gap-2">
                    <Link className="admin-button" href={`/admin/products/${product.id}/edit`} aria-label={`Edit ${product.name}`}>Edit</Link>
                    <DeleteProduct id={product.id} name={product.name} successHref={adminHref(path, query, { notice: "deleted" })} />
                  </div>
                )}
              </td>
            </tr>
          ))}
        </AdminTable>
      ) : <EmptyState>No products match the current filters.</EmptyState>}
      <Pagination path={path} query={query} {...result} />
    </>
  );
}
