import { ArrowUpRight, Pencil } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from "@/components/ui/carousel";

type CategoryProduct = {
  category?: string | null;
  available: boolean;
  image?: string | null;
  price: number | string;
};

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function categoryKey(category?: string | null) {
  return category?.trim().toLowerCase() ?? "";
}

function CategoryPagination() {
  const { api } = useCarousel();
  const [page, setPage] = useState({ count: 0, index: 0 });

  useEffect(() => {
    if (!api) return;

    const updatePage = () => {
      setPage({ count: api.scrollSnapList().length, index: api.selectedScrollSnap() });
    };

    updatePage();
    api.on("select", updatePage);
    api.on("reInit", updatePage);
    return () => {
      api.off("select", updatePage);
      api.off("reInit", updatePage);
    };
  }, [api]);

  if (page.count < 2) return null;

  return (
    <div role="group" aria-label="Category pages" className="flex flex-wrap justify-center">
      {Array.from({ length: page.count }, (_, index) => (
        <button
          key={index}
          type="button"
          aria-label={`Go to category page ${index + 1}`}
          aria-current={page.index === index ? "true" : undefined}
          onClick={() => api?.scrollTo(index)}
          className="group grid size-8 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[var(--pink-dark)]"
        >
          <span aria-hidden="true" className="size-2.5 rounded-full border border-[var(--pink-dark)] group-aria-current:bg-[var(--pink-dark)]" />
        </button>
      ))}
    </div>
  );
}

export default function ShopByCategory({ products }: { products: CategoryProduct[] }) {
  const categories = new Map<string, { name: string; image?: string | null; price: number }>();

  for (const product of products) {
    const name = product.category?.trim();
    if (!product.available || !name) continue;

    const key = categoryKey(name);
    const category = categories.get(key);
    const price = Number(product.price);
    if (!category) {
      categories.set(key, { name, image: product.image, price });
    } else {
      category.image ||= product.image;
      category.price = Math.min(category.price, price);
    }
  }

  if (categories.size === 0) return null;

  return (
    <section
      aria-labelledby="shop-by-category"
      className=" h-[100vh] flex justify-center items-center flex-col   mx-auto mt-12 w-[calc(100%-2rem)] max-w-[84rem] rounded-[2rem] bg-[#bd3763] px-5 py-[clamp(1.25rem,4svh,2rem)] text-(--ink) sm:px-8"
    >
      <h2 id="shop-by-category" className="text-center font-serif text-3xl sm:text-4xl">
        Shop by Category
      </h2>
      <Carousel aria-label="Product categories" opts={{ align: "start", slidesToScroll: "auto" }} className="  mt-[clamp(0.75rem,3svh,1.5rem)] shrink-0">
        <div className="relative  ">
          <CarouselContent className="py-2 shrink-0 ">
            {Array.from(categories, ([key, category]) => (
              <CarouselItem key={key} className="basis-[85%] sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <Link
                  href={{ pathname: "/shop", query: { category: category.name } }}
                  className="group flex h-full flex-col rounded-2xl border border-[var(--ink)] bg-[#fffaf3] p-4 transition-shadow hover:shadow-[3px_3px_0_var(--pink-dark)] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--pink-dark)]"
                >
                  <div className="relative mb-4 aspect-[4/3] max-h-[min(17rem,34svh)] overflow-hidden rounded-xl bg-[var(--cream)]">
                    {category.image ? (
                      <Image
                        src={category.image}
                        alt=""
                        fill
                        unoptimized
                        sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="grid h-full place-items-center">
                        <Pencil aria-hidden="true" className="size-10 text-[var(--pink-dark)]" />
                      </div>
                    )}
                  </div>
                  <div className="mt-auto flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="wrap-anywhere text-lg font-semibold capitalize">{category.name}</h3>
                      <p className="text-sm text-[var(--pink-dark)]">From {rupees.format(category.price)}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          {categories.size > 1 && (
            <>
              <CarouselPrevious className="-left-3 z-10 size-11 sm:-left-5" />
              <CarouselNext className="-right-3 z-10 size-11 sm:-right-5" />
            </>
          )}
        </div>
        <CategoryPagination />
      </Carousel>
    </section>
  );
}
