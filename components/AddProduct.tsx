"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { uploadProductImage } from "@/lib/upload-product-image";
import { saveProductRequest } from "@/components/admin/ProductControls";
import { ProductThumbnail } from "@/components/admin/ProductThumbnail";

type EditableProduct = {
  id: number;
  name: string;
  price: string;
  category: string | null;
  image: string | null;
  available: boolean;
  isNewArrival: boolean;
};

export default function AddProduct({ product, categories }: { product?: EditableProduct; categories: string[] }) {
  const router = useRouter();
  const uploaded = useRef<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const price = String(data.get("price") ?? "").trim();
    if (!name || !/^\d{1,9}(?:\.\d{1,2})?$/.test(price) || Number(price) <= 0) {
      setError("Enter a product name and a price with up to two decimal places.");
      return;
    }

    setIsSaving(true);
    setError("");
    try {
      const file = data.get("image");
      let image: string | undefined;
      if (file instanceof File && file.size) {
        if (file.size > 4 * 1024 * 1024) throw new Error("Choose an image up to 4 MB.");
        uploaded.current ??= await uploadProductImage(file);
        image = uploaded.current;
      }
      if (!product && !image) throw new Error("Choose an image for the new product.");

      const category = String(data.get("category") ?? "").trim();
      await saveProductRequest(product ? `/api/products/${product.id}` : "/api/products", product ? "PATCH" : "POST", {
        name,
        price,
        category,
        available: data.get("available") === "on",
        isNewArrival: data.get("isNewArrival") === "on",
        ...(image && { image }),
      });
      router.replace(`/admin/products?notice=${product ? "updated" : "created"}`);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not save the product.");
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="admin-panel admin-panel-padding w-full max-w-3xl" aria-busy={isSaving}>
      <fieldset disabled={isSaving} className="grid gap-5">
        <legend className="admin-section-heading mb-4">Product information</legend>
        <label className="admin-field">
          Product name
          <input name="name" className="admin-input" defaultValue={product?.name} maxLength={160} required />
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="admin-field">
            Price (₹)
            <input name="price" className="admin-input" type="number" min="0.01" max="999999999.99" step="0.01" defaultValue={product?.price} required />
          </label>
          <label className="admin-field">
            Category
            <input name="category" className="admin-input" list="admin-product-categories" defaultValue={product?.category ?? ""} maxLength={120} />
            <datalist id="admin-product-categories">
              {categories.map((category) => <option key={category} value={category} />)}
            </datalist>
          </label>
        </div>
        <div className="grid gap-2">
          {product?.image && <ProductThumbnail image={product.image} large />}
          <label className="admin-field">
            {product ? "Replace product image" : "Product image"}
            <input name="image" className="admin-input" type="file" accept="image/jpeg,image/png,image/webp"
              required={!product} aria-describedby="product-image-hint" onChange={() => { uploaded.current = null; }} />
          </label>
          <p id="product-image-hint" className="admin-muted text-sm">JPEG, PNG, or WebP up to 4 MB.</p>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input name="available" type="checkbox" defaultChecked={product?.available ?? true} className="size-4 accent-rose-800" />
          Available for sale
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input name="isNewArrival" type="checkbox" defaultChecked={product?.isNewArrival} className="size-4 accent-rose-800" />
          Show in New Arrivals
        </label>
        {error && <p role="alert" className="admin-notice admin-notice-error">{error}</p>}
        <div className="flex flex-wrap gap-2">
          <button type="submit" className="admin-button admin-button-primary">
            {isSaving ? "Saving…" : product ? "Save changes" : "Add product"}
          </button>
          <Link href="/admin/products" className="admin-button">Cancel</Link>
        </div>
      </fieldset>
    </form>
  );
}
