"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { categoryKey } from "@/lib/categories";
import Container from "./Container";
import StorefrontProductCard, { type StorefrontProduct } from "./StorefrontProductCard";

export default function RelatedProducts({ product }: { product: StorefrontProduct }) {
  const { id, category } = product;
  const [related, setRelated] = useState<StorefrontProduct[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRelated() {
      try {
        const { data } = await axios.get<StorefrontProduct[]>("/api/products", {
          signal: controller.signal,
        });
        const available = data.filter((item) => item.available && item.id !== id);
        const selectedCategory = categoryKey(category);
        const sameCategory = available.filter((item) => categoryKey(item.category) === selectedCategory);
        const others = available.filter((item) => categoryKey(item.category) !== selectedCategory);

        setRelated((selectedCategory ? [...sameCategory, ...others] : available).slice(0, 4));
      } catch {
        // Recommendations are optional if the catalog cannot be loaded.
      }
    }

    void loadRelated();
    return () => controller.abort();
  }, [id, category]);

  if (!related.length) return null;

  return (
    <Container className="mt-10 sm:mt-14 sm:px-6">
      <section aria-labelledby="related-products">
        <h2 id="related-products" className="font-serif text-3xl leading-tight sm:text-4xl">
          You might also love
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-5 lg:grid-cols-4">
          {related.map((item) => <StorefrontProductCard key={item.id} product={item} />)}
        </div>
      </section>
    </Container>
  );
}
