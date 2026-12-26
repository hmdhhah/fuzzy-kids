"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "../../cart-provider";
import EmptyCart from "./EmptyCart";

type Product = {
  id: number;
  name: string;
  price: string;
  available: boolean;
  image: string | null
};

const formatPrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export default function CartPage() {
  return (
    <main className="cart-page">
      <CartContent />
    </main>
  );
}

function CartContent() {
  const { items, ready, setQuantity, clearCart } = useCart();
  const router = useRouter();
  const checkoutAttempt = useRef<{ cart: string; key: string } | null>(null);
  const submitting = useRef(false);
  const [pending, setPending] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState("");

  const hasItems = items.length > 0;

  useEffect(() => {
    if (!ready || !hasItems) return;

    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch("/api/products", {
          signal: controller.signal,
        });

        if (!response.ok) throw new Error("Could not load products");

        const data: Product[] = await response.json();
        setProducts(data);
        setError("");
      } catch {
        if (!controller.signal.aborted) {
          setError("Could not load your bag. Refresh the page to try again.");
        }
      }
    }

    void loadProducts();

    return () => controller.abort();
  }, [ready, hasItems]);

  async function checkout() {
    if (submitting.current) return;
    submitting.current = true;
    setPending(true);
    setCheckoutError("");

    try {
      const cart = JSON.stringify(items);
      if (checkoutAttempt.current?.cart !== cart) {
        checkoutAttempt.current = {
          cart,
          key: globalThis.crypto?.randomUUID?.() ?? "",
        };
      }
      const key = checkoutAttempt.current.key;
      if (!key) {
        setCheckoutError("Open the store over HTTPS or localhost to check out.");
        return;
      }
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, key }),
      });

      if (response.status === 401) {
        router.push("/login?next=/cart");
        return;
      }

      const result = await response.json();
      if (!response.ok) {
        setCheckoutError(result.error ?? "Checkout failed. Try again.");
        return;
      }

      setWhatsappUrl(result.url);
      clearCart();
      window.location.assign(result.url);
    } catch {
      setCheckoutError("Could not complete checkout. Try again.");
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  if (whatsappUrl) {
    return (
      <section className="mx-auto max-w-2xl space-y-4 px-4 py-8">
        <h1 className="text-2xl font-semibold">Order saved</h1>
        <p>Open WhatsApp and tap Send to share your order with the store.</p>
        <a href={whatsappUrl} className="mr-4 underline">Open WhatsApp</a>
        <Link href="/orders" className="underline">My Orders</Link>
      </section>
    );
  }

  if (!ready) {
    return <p className="mx-auto max-w-2xl px-4 py-8">Loading your bag…</p>;
  }

  if (!hasItems) {
    return <EmptyCart />;
  }

  if (error) {
    return <p role="alert" className="mx-auto max-w-2xl px-4 py-8">{error}</p>;
  }
  if (!products) {
    return <p className="mx-auto max-w-2xl px-4 py-8">Loading product details…</p>;
  }

  const productsById = new Map(products.map((product) => [product.id, product]));

  const lines = items.map((item) => ({
    ...item,
    product: productsById.get(item.productId),
  }));

  const subtotal = lines.reduce((sum, { product, quantity }) => {
    if (!product?.available) return sum;
    return sum + Number(product.price) * quantity;
  }, 0);

return (
  <div className="mx-auto bg-white rounded-3xl mb-5 max-w-6xl px-4 py-10 text-stone-900 sm:px-8">
    <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        My Cart
      </h1>

      <Link
        href="/shop"
        className="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium hover:bg-stone-50"
      >
        ← Continue shopping
      </Link>
    </header>

    <div className="hidden grid-cols-[minmax(0,2fr)_1fr_1fr_1fr_2.5rem] gap-4 border-b border-stone-200 px-3 pb-3 text-xs font-semibold uppercase tracking-wide text-stone-500 md:grid">
      <span>Product</span>
      <span>Price</span>
      <span>Quantity</span>
      <span className="text-right">Total</span>
    </div>

    <ul className="divide-y divide-stone-200">
      {lines.map(({ productId, quantity, product }) => {
        const name = product?.name ?? "Product no longer listed";

        return (
          <li
            key={productId}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-3 py-5 md:grid-cols-[minmax(0,2fr)_1fr_1fr_1fr_2.5rem]"
          >
            <div className="col-span-2 flex min-w-0 items-center gap-4 md:col-span-1">
              <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                {product?.image && (
                  <Image
                    unoptimized
                    src={product.image}
                    alt=""
                    width={80}
                    height={80}
                    className="size-full object-cover"
                  />
                )}
              </div>

              <div className="min-w-0">
                <h2 className="break-words font-semibold">{name}</h2>
                {!product?.available && (
                  <p className="mt-1 text-sm text-rose-800">Unavailable</p>
                )}
              </div>
            </div>

            <p className="text-sm tabular-nums">
              <span className="text-stone-500 md:sr-only">Unit price </span>
              {product ? formatPrice.format(Number(product.price)) : "—"}
            </p>

            <div className="flex w-fit items-center rounded-full border border-stone-300">
              <button
                type="button"
                aria-label={`Decrease quantity of ${name}`}
                onClick={() => setQuantity(productId, quantity - 1)}
                disabled={pending || quantity <= 1}
                className="size-9 disabled:opacity-40"
              >
                −
              </button>
              <span className="min-w-6 text-center text-sm tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label={`Increase quantity of ${name}`}
                onClick={() => setQuantity(productId, quantity + 1)}
                disabled={pending || !product?.available || quantity >= 999}
                className="size-9 disabled:opacity-40"
              >
                +
              </button>
            </div>

            <p className="font-semibold tabular-nums md:text-right">
              <span className="text-sm font-normal text-stone-500 md:sr-only">
                Line total{" "}
              </span>
              {product?.available
                ? formatPrice.format(Number(product.price) * quantity)
                : "—"}
            </p>

            <button
              type="button"
              aria-label={`Remove ${name} from your bag`}
              disabled={pending}
              onClick={() => setQuantity(productId, 0)}
              className="size-9 justify-self-end rounded-full text-xl text-stone-600 hover:bg-stone-100"
            >
              ×
            </button>
          </li>
        );
      })}
    </ul>

    <section className="mt-8 grid gap-6 rounded-2xl bg-rose-50 p-6 md:grid-cols-[1fr_20rem]">
      <div>
        <h2 className="text-lg font-semibold">Delivery</h2>
        <p className="mt-1 text-sm text-stone-600">
          Delivery details are confirmed on WhatsApp.
        </p>
      </div>

      <div>
        <div className="mb-4 flex justify-between gap-4 border-b border-rose-200 pb-3">
          <span>Subtotal</span>
          <strong>{formatPrice.format(subtotal)}</strong>
        </div>

        <button
          type="button"
          onClick={checkout}
          disabled={pending || lines.some(({ product }) => !product?.available)}
          className="flex w-full justify-between rounded-xl bg-[#b93763] px-4 py-3 font-semibold text-white disabled:opacity-60"
        >
          <span>{pending ? "Saving order…" : "Buy Now"}</span>
          <span>{formatPrice.format(subtotal)}</span>
        </button>
        {checkoutError && <p className="mt-3 text-sm text-rose-800" role="alert">{checkoutError}</p>}
      </div>
    </section>
  </div>
);
}
