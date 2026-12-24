"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ProductDetail, {
  type ProductDetailData,
} from "@/components/ProductDetail";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();

  return <ProductLoader key={id} id={id} />;
}

function ProductLoader({ id }: { id: string }) {
  const [product, setProduct] = useState<ProductDetailData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        const response = await axios.get<ProductDetailData>(
          `/api/products/${id}`,
          { signal: controller.signal },
        );

        setProduct(response.data);
      } catch (error) {
        if (controller.signal.aborted) return;

        const status = axios.isAxiosError(error)
          ? error.response?.status
          : undefined;

        setError(
          status === 400 || status === 404
            ? "Product not found."
            : "Could not load this product. Please try again.",
        );
      }
    }

    void loadProduct();

    return () => controller.abort();
  }, [id]);

  if (error) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#faf8f5] px-6 text-center">
        <div>
          <p className="text-lg font-medium text-stone-800">{error}</p>
          <Link
            href="/shop"
            className="mt-4 inline-block text-sm underline underline-offset-4"
          >
            Back to shop
          </Link>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="grid min-h-screen place-items-center text-stone-500">
        Loading product…
      </main>
    );
  }

  return <ProductDetail product={product} />;
}