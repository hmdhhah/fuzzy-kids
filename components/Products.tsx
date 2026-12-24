"use client";

import axios from "axios";
import { SquarePen, Trash } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/app/cart-provider";
import { useRouter } from "next/navigation";

type Product = {
  id: number;
  name: string;
  price: number;
  available: boolean;
  image?: string;
  category?: string;
  isNewArrival: boolean;
};
type ProductCardProps = {
  isAdmin?: boolean;
  onEdit?: (product: Product) => void;
  onDelete?: (id: string) => void;
  collection?: "new-arrivals" | "shop-collection";
};

export default function ProductCard({
  isAdmin,
  onEdit,
  onDelete,
  collection,
}: ProductCardProps) {
  const router = useRouter();
  const { addItem, ready } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await axios({
          url: "/api/products",
          method: "GET",
        });
        const data: Product[] = res.data;
        setProducts(data);
      } catch (err) {
        console.error("Product loading error:", err);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const visibleProducts = collection
    ? products.filter((product) => product.isNewArrival === (collection === "new-arrivals"))
    : products;

  if (collection && (loading || error || visibleProducts.length === 0)) {
    return null;
  }

  if (loading) {
    return <p className="mt-10 text-center">Loading products...</p>;
  }

  if (error) {
    return <p className="mt-10 text-center text-red-600">{error}</p>;
  }

  if (visibleProducts.length === 0) {
    return <p className="mt-10 text-center">No products available.</p>;
  }

  const grid = (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 pt-6 sm:grid-cols-2 sm:gap-6 sm:px-6 lg:grid-cols-4">
      {visibleProducts.map((product) => (
        <div
          key={product.id}
          className="group relative min-w-0  bg-[#f9ede0] p-4 border border-black hover:shadow-md"
        >
          <Link key={product.id} href={`/products/${product.id}`}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-gray-100">
              <Image
                src={product.image || "/images/plush-hero.png"}
                alt={product.name}
                fill
                unoptimized
                sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </Link>

          <div className="mt-4 flex flex-col gap-1">
            {product.category && (
              <p className="text-xs uppercase tracking-wider text-gray-500">
                {product.category}
              </p>
            )}
            <Link key={product.id} href={`/products/${product.id}`}>
              <h3 className="wrap-anywhere text-sm font-semibold text-gray-900">
                {product.name}
              </h3>
            </Link>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <p className="price">₹{Number(product.price).toFixed(2)}</p>
             
                <button
                  type="button"
                  onClick={() => {
                    addItem(product.id, 1);
                    router.push("/cart");
                  }}
                  disabled={!ready || !product.available}

                  className="addtobag px-4 py-3 text-sm disabled:cursor-not-allowed  cursor-pointer"
                >
                  {product.available ? "Add to Bag" : "Out of Stock"}
                </button>
             
            </div>
          </div>
        </div>
      ))}
    </div>
  );
  if (!collection) {
    return grid;
  }

  return (
    <main>
       <section aria-labelledby={collection} className="pt-8 sm:pt-12">
      <h2
        id={collection}
        className="mx-auto max-w-7xl px-4 font-serif text-3xl text-[#4A3428] sm:px-6 sm:text-4xl"
      >
        {collection === "new-arrivals" ? "New Arrivals" : "Shop the Collection"}
      </h2>
      {grid}
    </section>
<section>
  
</section>

    </main>
   
    
  );
}
