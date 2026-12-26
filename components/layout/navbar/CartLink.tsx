"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/app/cart-provider";

export default function CartLink() {
  const { items, ready } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const itemLabel = itemCount === 1 ? "item" : "items";

  return (
    <Link
      href="/cart"
      className="relative inline-flex size-11 items-center justify-center rounded-full hover:bg-[var(--storefront-blush)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pink-dark)]"
      aria-label={ready ? `Shopping bag, ${itemCount} ${itemLabel}` : "Shopping bag"}
    >
      <ShoppingCart aria-hidden="true" size={22} />

      {ready && itemCount > 0 && (
        <span
          aria-hidden="true"
          className="absolute top-0 right-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--pink-dark)] px-1 text-xs font-semibold text-white"
        >
          {itemCount}
        </span>
      )}
    </Link>
  );
}
