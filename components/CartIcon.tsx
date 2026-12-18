"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/app/cart-provider";

export default function CartIcon() {
  const { items, ready } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <Link
      href="/cart"
      className="relative inline-flex "
      aria-label={ready ? `Shopping bag, ${itemCount} items` : "Shopping bag"}
    >
      <ShoppingCart aria-hidden="true"  className="  "/>

      {ready && itemCount > 0 && (
        <span
          aria-hidden="true"
          className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d94f7c] px-1 text-xs font-semibold text-white"
        >
          {itemCount}
        </span>
      )}
    </Link>
  );
}