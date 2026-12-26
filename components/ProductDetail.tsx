"use client";

import type { Prisma } from "@prisma/client";
import { ChevronRight, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/app/cart-provider";
import { formatPrice } from "@/lib/categories";
import Container from "./Container";
import ProductImageGallery from "./ProductImageGallery";
import RelatedProducts from "./RelatedProducts";
import type { StorefrontProduct } from "./StorefrontProductCard";
import styles from "./ProductDetail.module.css";

export type ProductDetailData = StorefrontProduct & {
  options?: Prisma.JsonValue;
};

function readRecord(value: Prisma.JsonValue | undefined): Prisma.JsonObject {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function readText(value: Prisma.JsonValue | undefined) {
  return typeof value === "string" ? value.trim() : "";
}

export default function ProductDetail({ product }: { product: ProductDetailData }) {
  const [quantity, setQuantity] = useState(1);
  const { addItem, ready } = useCart();
  const router = useRouter();

  const category = product.category?.trim();
  const options = readRecord(product.options);
  const extraImages = Array.isArray(options.images) ? options.images : [];
  const images = [...new Set([product.image, ...extraImages]
    .map(readText)
    .filter((src) => /^(\/|https?:\/\/|data:image\/|blob:)/i.test(src)))];
  const description = readText(options.description);
  const delivery = readText(options.deliveryInformation);
  const specifications = Object.entries(readRecord(options.specifications)).flatMap(([label, value]) => {
    const text = typeof value === "number" ? String(value) : readText(value);
    return label.trim() && text ? [{ label: label.trim(), text }] : [];
  });

  function handleAddToBag() {
    if (!ready || !product.available) return;

    addItem(product.id, quantity);
    router.push("/cart");
  }

  return (
    <main className={styles.page}>
      <div className={`${styles.intro} ${styles.reveal}`}>
        <Container className="sm:px-6">
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <ol>
              <li><Link href="/shop">Shop</Link></li>
              {category && (
                <li>
                  <ChevronRight aria-hidden="true" size={14} />
                  <Link href={{ pathname: "/shop", query: { category } }}>{category}</Link>
                </li>
              )}
              <li aria-current="page">
                <ChevronRight aria-hidden="true" size={14} />
                <span>{product.name}</span>
              </li>
            </ol>
          </nav>

          <div className={styles.panels}>
            <section aria-labelledby="product-title" className={styles.mainPanel}>
              <ProductImageGallery productId={product.id} images={images} name={product.name} />

              <div className={styles.purchase}>
                {category && <p className={styles.category}>{category}</p>}
                <h1 id="product-title" className={styles.title}>{product.name}</h1>
                <p className={styles.price}>{formatPrice(Number(product.price))}</p>
                <p className={styles.availability}>
                  <span aria-hidden="true" data-available={product.available} />
                  {product.available ? "In stock" : "Out of stock"}
                </p>

                <div className={styles.purchaseControls}>
                  <div className={styles.quantityRow}>
                    <span>Quantity</span>
                    <div className={styles.quantity} role="group" aria-label="Quantity controls">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        disabled={quantity === 1 || !product.available}
                        onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                      >
                        <Minus size={17} aria-hidden="true" />
                      </button>
                      <output aria-label="Quantity">{quantity}</output>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        disabled={!product.available}
                        onClick={() => setQuantity((value) => value + 1)}
                      >
                        <Plus size={17} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={styles.addToBag}
                    disabled={!ready || !product.available}
                    onClick={handleAddToBag}
                  >
                    {product.available ? "Add to Bag" : "Out of stock"}
                  </button>
                </div>
              </div>
            </section>

            <section aria-labelledby="product-information" className={styles.information}>
              <h2 id="product-information">Product Information</h2>
              {description && <p className={styles.detailText}>{description}</p>}

              {specifications.length > 0 && (
                <div className={styles.detailGroup}>
                  <h3>Specifications</h3>
                  <dl>
                    {specifications.map(({ label, text }) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {delivery && (
                <div className={styles.detailGroup}>
                  <h3>Delivery</h3>
                  <p className={styles.detailText}>{delivery}</p>
                </div>
              )}

              {!description && !specifications.length && !delivery && (
                <p className={styles.detailText}>No additional product details are available.</p>
              )}
            </section>
          </div>
        </Container>
      </div>

      <RelatedProducts product={product} />
    </main>
  );
}
