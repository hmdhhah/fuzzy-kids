"use client";

import {
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from "@/components/ui/carousel";

export default function CarouselNavigation() {
  const { canScrollPrev, canScrollNext } = useCarousel();

  if (!canScrollPrev && !canScrollNext) {
    return null;
  }

  const buttonStyles = `
    z-10
    size-9 sm:size-11
    border-none
    bg-[#fffaf3]
    text-[var(--ink)]
    shadow-md
    hover:bg-white
    disabled:opacity-40
  `;

  return (
    <>
      <CarouselPrevious
        className={`${buttonStyles} -left-4 sm:-left-6`}
      />

      <CarouselNext
        className={`${buttonStyles} -right-4 sm:-right-6`}
      />
    </>
  );
}
