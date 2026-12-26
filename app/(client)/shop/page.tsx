import Link from "next/link";
import ProductCard from "@/components/Products";
import { stationeryActivities } from "@/lib/stationery-activities";

export default async function ShopPage({ searchParams }: PageProps<"/shop">) {
  const { category, activity } = await searchParams;
  const selectedCategory = typeof category === "string" ? category.trim() : "";
  const selectedActivity = stationeryActivities.find(({ id }) => id === activity);
  const heading = selectedActivity?.title || selectedCategory;

  return (
    <main className="storefront shop-page">
      <div className={`shop-heading mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-3 px-4 pt-6 sm:px-6 ${heading ? "" : "sm:sr-only"}`}>
        <h1 className="wrap-anywhere font-serif text-3xl capitalize">{heading || "All Products"}</h1>
        {heading && (
          <Link href="/shop" className="text-sm text-[var(--pink-dark)] underline">
            View all products
          </Link>
        )}
      </div>
      <ProductCard category={selectedCategory} activityId={selectedActivity?.id} />
    </main>
  );
}
