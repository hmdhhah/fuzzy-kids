"use client";

import { ArrowDownUp, Check } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

export type ProductSort = (typeof sortOptions)[number]["value"];

export default function ShopSort({ value, onChange }: {
  value: ProductSort;
  onChange: (value: ProductSort) => void;
}) {
  return (
    <Dialog>
      <DialogTrigger className="shop-sort-trigger sm:hidden">
        <ArrowDownUp aria-hidden="true" className="size-4" />
        Sort by
      </DialogTrigger>
      <DialogContent className="inset-x-4 top-auto bottom-[max(1rem,env(safe-area-inset-bottom))] mx-auto w-auto max-w-sm translate-none rounded-2xl bg-[#fffaf3] text-[var(--ink)]">
        <DialogTitle className="font-serif text-xl">Sort products</DialogTitle>
        <div className="grid gap-1">
          {sortOptions.map((option) => (
            <DialogClose
              key={option.value}
              aria-pressed={value === option.value}
              onClick={() => onChange(option.value)}
              className="flex min-h-11 items-center justify-between rounded-lg px-3 text-left outline-offset-2 hover:bg-[var(--cream)] focus-visible:outline-2 focus-visible:outline-[var(--pink-dark)] aria-pressed:bg-[var(--storefront-blush)]"
            >
              {option.label}
              {value === option.value && <Check aria-hidden="true" className="size-4" />}
            </DialogClose>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
