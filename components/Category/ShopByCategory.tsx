"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import CategoryCard from "./CategoryCard";
import CarouselPagination from "@/components/ui/carousel-pagination";
import CarouselNavigation from "@/components/ui/carousel-navigation";

import {
  getCategories,
  type CategoryProduct,
} from "@/lib/categories";

type ShopByCategoryProps = {
  products: CategoryProduct[];
};

export default function ShopByCategory({
  products,
}: ShopByCategoryProps) {
  const categories = getCategories(products);

  if (categories.length === 0) return null;

  return (
    <section
      aria-labelledby="shop-by-category"
      className="
        mx-auto mt-12
        flex flex-col items-center justify-center
        w-[calc(100%-2rem)]
        max-w-[84rem]
        min-h-[80svh] lg:min-h-[90svh]
        rounded-[2rem]
        bg-[#bd3763]
        px-6 py-12
        sm:px-10
        lg:px-14 lg:py-16
        text-[var(--ink)]
      "
    >
      {/* Section heading */}

      <div className="mb-8 text-center sm:mb-10">
        <p
          className="
            mb-3 text-xs font-medium uppercase
            tracking-[0.25em] text-white/80
          "
        >
          Explore our collections
        </p>

        <h2
          id="shop-by-category"
          className="
            font-serif text-3xl text-[#fffaf3]
            sm:text-4xl lg:text-5xl
          "
        >
          Shop by Category
        </h2>

        <p className="mt-3 text-sm text-white/85 sm:text-base">
          Little things for everyday happiness
        </p>
      </div>

      {/* Category carousel */}

      <Carousel
        aria-label="Product categories"
        opts={{
          align: "start",
          slidesToScroll: "auto",
          containScroll: "trimSnaps",
        }}
        className="relative w-full min-w-0"
      >
        <div className="relative">
          <CarouselContent className="-ml-4 py-3">
            {categories.map((category) => (
              <CarouselItem
                key={category.key}
                className="
                  basis-full pl-4
                  sm:basis-1/2
                  lg:basis-1/3
                  xl:basis-1/4
                "
              >
                <CategoryCard category={category} />
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselNavigation />
        </div>

        <CarouselPagination label="Category" />
      </Carousel>
    </section>
  );
}
