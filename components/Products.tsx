"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import ShopByCategory from "@/components/Category/ShopByCategory";
import { categoryKey } from "@/lib/categories";
import ShopByActivity from "./ShopByActivity";
import StorefrontProductCard from "./StorefrontProductCard";
import { matchesStationeryActivity, stationeryActivities } from "@/lib/stationery-activities";
import SparkleHeading from "./SparkleHeading";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import CarouselNavigation from "@/components/ui/carousel-navigation";
import CarouselPagination from "@/components/ui/carousel-pagination";
import ShopSort, { type ProductSort } from "./ShopSort";

type Product = {
  id: number;
  name: string;
  price: number;
  available: boolean;
  image?: string;
  category?: string;
  isNewArrival: boolean;
};
type ProductCardProps = {
  isAdmin?: boolean;
  onEdit?: (product: Product) => void;
  onDelete?: (id: string) => void;
  collection?: "new-arrivals" | "shop-collection";
  homepage?: boolean;
  category?: string;
  activityId?: string;
};

function sortProducts(products: Product[], sort: ProductSort) {
  if (sort === "newest") return products;

  const direction = sort === "price-asc" ? 1 : -1;
  return [...products].sort((a, b) => direction * (Number(a.price) - Number(b.price)));
}

export default function ProductCard({
  collection,
  homepage,
  category,
  activityId,
}: ProductCardProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sort, setSort] = useState<ProductSort>("newest");
  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await axios({
          url: "/api/products",
          method: "GET",
        });
        const data: Product[] = res.data;
        setProducts(data);
      } catch (err) {
        console.error("Product loading error:", err);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const collectionMatches = collection
    ? products.filter((product) => product.isNewArrival === (collection === "new-arrivals"))
    : products;
  const selectedCategory = categoryKey(category);
  const activity = stationeryActivities.find(({ id }) => id === activityId);
  const categoryMatches = selectedCategory
    ? collectionMatches.filter((product) => categoryKey(product.category) === selectedCategory)
    : collectionMatches;
  const visibleProducts = activity
    ? categoryMatches.filter((product) => matchesStationeryActivity(product, activity))
    : categoryMatches;

  if (collection && (loading || error || visibleProducts.length === 0)) {
    return null;
  }

  if (loading) {
    return <p className="mt-10 text-center">Loading products...</p>;
  }

  if (error) {
    return <p className="mt-10 text-center text-red-600">{error}</p>;
  }

  if (visibleProducts.length === 0) {
    return <p className="mt-10 text-center">No products available.</p>;
  }

  const renderGrid = (items: Product[]) => (
    <div className="storefront-product-grid mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 pt-6 sm:grid-cols-2 sm:gap-6 sm:px-6 lg:grid-cols-4">
      {items.map((product) => (
        <StorefrontProductCard key={product.id} product={product} />
      ))}
    </div>
  );

  if (homepage) {
    const newArrivals = products.filter((product) => product.isNewArrival);
    const collectionProducts = products.filter((product) => !product.isNewArrival);

    return (
      <>
        {newArrivals.length > 0 && (
          <section className="home-product-section  home-new-arrivals" aria-labelledby="home-new-arrivals">
            <h2 id="home-new-arrivals" className="px-4 text-center font-serif text-3xl sm:text-4xl">
              New Arrivals
            </h2>
            <Carousel
              aria-labelledby="home-new-arrivals"
              opts={{ align: "start", slidesToScroll: "auto", containScroll: "trimSnaps" }}
              className="mx-auto mt-3 max-w-7xl px-5 sm:px-7"
            >
              <div className="relative">
                <CarouselContent className="py-3 sm:-ml-6">
                  {newArrivals.map((product) => (
                    <CarouselItem key={product.id} className="sm:basis-1/2 sm:pl-6 lg:basis-1/4">
                      <StorefrontProductCard product={product} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselNavigation />
              </div>
              <CarouselPagination label="New Arrivals" />
            </Carousel>
          </section>
        )}
        <ShopByActivity products={products} />
        <ShopByCategory products={products} />
        {collectionProducts.length > 0 && (
          <section className="home-product-section home-collection mt-6 sm:mt-20 lg:mt-24" aria-labelledby="shop-collection">
            <SparkleHeading
              id="shop-collection"
              className="mx-auto max-w-7xl px-4 font-serif sm:px-6 mb-3 "
            />
            {renderGrid(sortProducts(collectionProducts, sort))}
            {collectionProducts.length > 1 && <ShopSort value={sort} onChange={setSort} />}
          </section>
        )}
      </>
    );
  }

  if (!collection) {
    return (
      <>
        {renderGrid(sortProducts(visibleProducts, sort))}
        {visibleProducts.length > 1 && <ShopSort value={sort} onChange={setSort} />}
      </>
    );
  }

  return (
    <main>
       <section aria-labelledby={collection} className="pt-8 sm:pt-12">
      <h2
        id={collection}
        className="mx-auto max-w-7xl px-4 font-serif text-3xl text-[#4A3428] sm:px-6 sm:text-4xl"
      >
        {collection === "new-arrivals" ? "New Arrivals" : "Shop the Collection"}
      </h2>
      {renderGrid(visibleProducts)}
    </section>
<section>
  
</section>

    </main>
   
    
  );
}
