"use client";
import AddProduct from "@/components/AddProduct";
import AdminProductList from "@/components/AdminProductList";
import axios from "axios";
import { useState } from "react";

export default function AdminDashboard() {
  const [showForm, setShowForm] = useState(false);
  const [productListVersion, setProductListVersion] = useState(0);

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <p className="text-sm font-medium uppercase tracking-widest text-pink-600">
            Fuzzy Kids
          </p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-gray-600">
            Manage your products and store inventory.
          </p>
        </header>

        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <div className="">
            <h2 className="text-xl font-semibold text-gray-900">Products</h2>

            {showForm ? (
              <AddProduct
                onAddProduct={async (product) => {
                  await axios({
                    url: "/api/products",
                    method: "POST",
                    data: product,
                  });
                  setProductListVersion((version) => version + 1);
                }}
              />
            ) : (
              <button
                type="button"
                className="mt-5 rounded-lg bg-pink-600 px-5 py-3 font-medium text-white hover:bg-pink-700"
                onClick={() => {
                  setShowForm(true);
                }}
              >
                Add New Product
              </button>
            )}
          </div>
        </section>
        <AdminProductList refreshVersion={productListVersion} />
      </div>
    </main>
  );
}
