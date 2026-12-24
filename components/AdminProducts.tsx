"use client";
import AddProduct from "@/components/AddProduct";
import AdminProductList from "@/components/AdminProductList";
import axios from "axios";
import { useState } from "react";

export default function AdminProducts() {
  const [showForm, setShowForm] = useState(false);
  const [productListVersion, setProductListVersion] = useState(0);

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-3xl font-bold text-gray-900">Products</h1>
        <section className="rounded-xl border bg-white p-6">
          {showForm ? (
            <AddProduct
              onAddProduct={async (product) => {
                await axios.post("/api/products", product);
                setShowForm(false);
                setProductListVersion((version) => version + 1);
              }}
            />
          ) : (
            <button
              type="button"
              className="rounded-lg bg-pink-600 px-5 py-3 font-medium text-white hover:bg-pink-700"
              onClick={() => setShowForm(true)}
            >
              Add product
            </button>
          )}
        </section>
        <AdminProductList refreshVersion={productListVersion} />
      </div>
    </main>
  );
}
