"use client";

import { ArrowUpRight, LoaderCircle } from "lucide-react";
import Link, { useLinkStatus } from "next/link";
import { useRouter } from "next/navigation";
import { useState, ViewTransition } from "react";
import { useCart } from "@/app/cart-provider";
import { formatPrice } from "@/lib/categories";
import StorefrontCardImage from "./StorefrontCardImage";
import styles from "./StorefrontCard.module.css";

export type StorefrontProduct = {
  id: number;
  name: string;
  price: number | string;
  available: boolean;
  image?: string | null;
  category?: string | null;
};

export default function StorefrontProductCard({ product }: { product: StorefrontProduct }) {
  const { addItem, ready } = useCart();
  const router = useRouter();
  const [prefetchDetail, setPrefetchDetail] = useState(false);

  function prepareDetail() {
    setPrefetchDetail(true);
  }

  return (
    <article className={styles.card}>
      <Link
        href={`/products/${product.id}`}
        prefetch={prefetchDetail ? true : undefined}
        onPointerEnter={prepareDetail}
        onFocus={prepareDetail}
        className="flex flex-1 flex-col rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pink-dark)]"
      >
        <ViewTransition
          name={product.image ? `product-photo-${product.id}` : undefined}
          share="product-photo"
          default="none"
        >
          <StorefrontCardImage
            src={product.image}
            sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
        </ViewTransition>
        <div className={styles.summary}>
          <div className="min-w-0">
            {product.category && (
              <p className="wrap-anywhere text-xs tracking-wider text-[#6e5143] uppercase">
                {product.category}
              </p>
            )}
            <h3 className={styles.title}>{product.name}</h3>
            <p className={styles.price}>{formatPrice(Number(product.price))}</p>
          </div>
          <ProductLinkIndicator />
        </div>
      </Link>

      <button
        type="button"
        onClick={() => {
          addItem(product.id, 1);
          router.push("/cart");
        }}
        disabled={!ready || !product.available}
        className={`${styles.action} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pink-dark)]`}
      >
        {product.available ? "Add to Bag" : "Out of Stock"}
      </button>
    </article>
  );
}

function ProductLinkIndicator() {
  const { pending } = useLinkStatus();

  return pending ? (
    <LoaderCircle
      aria-hidden="true"
      className={`${styles.arrow} text-[var(--pink-dark)] motion-safe:animate-spin`}
    />
  ) : (
    <ArrowUpRight aria-hidden="true" className={styles.arrow} />
  );
}
