"use client";

import { uploadProductImage } from "@/lib/upload-product-image";
import axios from "axios";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number | string;
  available: boolean;
  image: string | null;
  category: string | null;
  isNewArrival: boolean;
};

export default function AdminProductList({
  refreshVersion = 0,
}: {
  refreshVersion?: number;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadProducts() {
    try {
      const response = await axios.get("/api/products");
      setProducts(response.data);
    } catch {
      setError("Could not load products.");
    }
  }

  useEffect(() => {
    void loadProducts();
  }, [refreshVersion]);

  async function saveProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (editingId === null || isSaving) return;

    const form = new FormData(event.currentTarget);

    const imageFile = form.get("image");
    setError("");
    setIsSaving(true);

    try {
      const image = imageFile instanceof File && imageFile.size
        ? await uploadProductImage(imageFile)
        : undefined;
      await axios.patch(`/api/products/${editingId}`, {
        name: form.get("name"),
        price: form.get("price"),
        image,
        category: form.get("category"),
        available: form.get("available") === "on",
        isNewArrival: form.get("isNewArrival") === "on",
      });

      setEditingId(null);
      setError("");
      await loadProducts();
    } catch (error) {
      setError(error instanceof Error && !axios.isAxiosError(error)
        ? error.message
        : "Could not save changes.");
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteProduct(product: Product) {
    const confirmed = window.confirm(`Permanently delete "${product.name}"?`);
    if (!confirmed) return;

    try {
      await axios.delete(`/api/products/${product.id}`);
      setProducts((current) =>
        current.filter((item) => item.id !== product.id),
      );
      setError("");
    } catch {
      setError("Could not delete the product.");
    }
  }

  if (products.length === 0 && !error) {
    return <p className="mt-6 text-gray-600">No products found.</p>;
  }

  return (
    <div className="mt-6 space-y-4">
      {error && <p className="text-sm text-red-600">{error}</p>}

      {products.map((product) =>
        editingId === product.id ? (
          <form
            key={product.id}
            onSubmit={saveProduct}
            className="space-y-3 rounded-lg border p-4"
          >
            <input
              name="name"
              defaultValue={product.name}
              required
              className="w-full rounded border p-2"
              aria-label="Product name"
            />
            <input
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              defaultValue={Number(product.price)}
              required
              className="w-full rounded border p-2"
              aria-label="Price"
            />
            <input
              name="category"
              defaultValue={product.category ?? ""}
              className="w-full rounded border p-2"
              aria-label="Category"
            />
            <label className="block text-sm">
              Replace product image
              <input
                name="image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="mt-1 w-full rounded border p-2"
              />
              <span className="mt-1 block text-gray-600">
                JPEG, PNG, or WebP up to 4 MB.
              </span>
            </label>
            <label className="flex items-center gap-2">
              <input
                name="available"
                type="checkbox"
                defaultChecked={product.available}
              />
              Available for sale
            </label>
            <label className="flex items-center gap-2">
              <input
                name="isNewArrival"
                type="checkbox"
                defaultChecked={product.isNewArrival}
                className="size-4 accent-pink-600"
              />
              Show in New Arrivals
            </label>
            {product.isNewArrival && (
              <span className="mt-2 inline-block rounded-full bg-pink-50 px-2 py-1 text-xs text-pink-800">
                New Arrival
              </span>
            )}

            <button disabled={isSaving} className="rounded bg-pink-600 px-4 py-2 text-white disabled:opacity-60">
              {isSaving ? "Saving…" : "Save"}
            </button>
            <button
              type="button"
              disabled={isSaving}
              onClick={() => setEditingId(null)}
              className="ml-2 rounded border px-4 py-2"
            >
              Cancel
            </button>
          </form>
        ) : (
          <div
            key={product.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
          >
            <div>
              <p className="font-medium">{product.name}</p>
              <p className="text-sm text-gray-600">
                ₹{Number(product.price).toFixed(2)} ·{" "}
                {product.available ? "Available" : "Unavailable"}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => setEditingId(product.id)}
                className="rounded border px-3 py-2"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => void deleteProduct(product)}
                className="rounded border border-red-300 px-3 py-2 text-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ),
      )}
    </div>
  );
}
