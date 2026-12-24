"use client";

import { uploadProductImage } from "@/lib/upload-product-image";
import { useState, type FormEvent } from "react";

type ProductFormData = {
  name: string;
  price: number;
  available: boolean;
  image: string;
  category: string;
  isNewArrival: boolean;
};

type AddProductProps = {
  onAddProduct: (product: ProductFormData) => void | Promise<void>;
};

export default function AddProduct({ onAddProduct }: AddProductProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const name = String(formData.get("name") ?? "").trim();
    const price = Number(formData.get("price"));
    const imageFile = formData.get("image");
    const category = String(formData.get("category") ?? "").trim();
    const available = formData.get("available") === "on";
    const isNewArrival = formData.get("isNewArrival") === "on";


    if (!name || !(imageFile instanceof File) || !imageFile.size || !category || !Number.isFinite(price) || price <= 0) {
      setError("Enter a name, valid price, image, and category.");
      return;
    }

    setIsSaving(true);
    try {
      const image = await uploadProductImage(imageFile);
      await onAddProduct({
        name,
        price,
        available,
        image,
        category,
        isNewArrival,
      });
      formElement.reset();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not add the product.");
    } finally {
      setIsSaving(false);
    }
  }

  const fieldClass =
    "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700"
        >
          Product name
        </label>
        <input id="name" name="name" required className={fieldClass} />
      </div>

      <div>
        <label
          htmlFor="price"
          className="block text-sm font-medium text-gray-700"
        >
          Price (₹)
        </label>
        <input
          id="price"
          name="price"
          type="number"
          min="0.01"
          step="0.01"
          required
          className={fieldClass}
        />
      </div>

      <div>
        <label
          htmlFor="category"
          className="block text-sm font-medium text-gray-700"
        >
          Category
        </label>
        <input id="category" name="category" required className={fieldClass} />
      </div>

      <div>
        <label
          htmlFor="image"
          className="block text-sm font-medium text-gray-700"
        >
          Product image
        </label>
        <input
          id="image"
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required
          className={fieldClass}
        />
        <p className="mt-1 text-sm text-gray-600">JPEG, PNG, or WebP up to 4 MB.</p>
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input
          name="available"
          type="checkbox"
          defaultChecked
          className="size-4 accent-pink-600"
        />
        Available for sale
      </label>
<label className="flex items-center gap-2 text-sm text-gray-700">
  <input
    name="isNewArrival"
    type="checkbox"
    className="size-4 accent-pink-600"
  />
  Show in New Arrivals
</label>
      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={isSaving}
        className="rounded-lg bg-pink-600 px-5 py-3 font-medium text-white hover:bg-pink-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSaving ? "Adding product…" : "Add product"}
      </button>
    </form>
  );
}
