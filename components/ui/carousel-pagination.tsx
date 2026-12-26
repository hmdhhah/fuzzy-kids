"use client";

import { useEffect, useState } from "react";
import { useCarousel } from "@/components/ui/carousel";

export default function CarouselPagination({ label }: { label: string }) {
  const { api } = useCarousel();

  const [page, setPage] = useState({
    count: 0,
    index: 0,
  });

  useEffect(() => {
    if (!api) return;

    const updatePage = () => {
      setPage({
        count: api.scrollSnapList().length,
        index: api.selectedScrollSnap(),
      });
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
    <div
      role="group"
      aria-label={`${label} pages`}
      className="mt-6 flex flex-wrap justify-center"
    >
      {Array.from({ length: page.count }, (_, index) => (
        <button
          key={index}
          type="button"
          aria-label={`Go to page ${index + 1}`}
          aria-current={page.index === index ? "true" : undefined}
          onClick={() => api?.scrollTo(index)}
          className="
            group grid size-8 place-items-center
            rounded-full
            focus-visible:outline-2
            focus-visible:outline-white
          "
        >
          <span
            aria-hidden="true"
            className="
              size-2.5 rounded-full
              border border-[#fffaf3]
              transition-colors duration-200
              group-aria-current:bg-[#fffaf3]
            "
          />
        </button>
      ))}
    </div>
  );
}
