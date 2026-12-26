"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

type CartItem = {
  productId: number;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  clearCart: () => void;
  ready: boolean;
  addItem: (productId: number, quantity: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
};

const CART_KEY = "fuzzy-kids-cart";
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    queueMicrotask(() => {
      if (!mounted) return;
      try {
        const savedCart = localStorage.getItem(CART_KEY);
        const parsed: unknown = savedCart ? JSON.parse(savedCart) : [];
        if (Array.isArray(parsed)) {
          setItems(parsed.filter((item): item is CartItem =>
            item != null &&
            Number.isSafeInteger(item.productId) && item.productId > 0 &&
            Number.isSafeInteger(item.quantity) && item.quantity > 0,
          ));
        }
      } catch {
        // Start with an empty cart if storage cannot be read.
      } finally {
        setReady(true);
      }
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!ready) return;

    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Could not save the cart", error);
    }
  }, [items, ready]);

  function setQuantity(productId: number, quantity: number) {
  if (!ready || !Number.isSafeInteger(quantity) || quantity < 0) return;

  setItems((current) =>
    quantity === 0
      ? current.filter((item) => item.productId !== productId)
      : current.map((item) =>
          item.productId === productId ? { ...item, quantity } : item,
        ),
  );
}

  function addItem(productId: number, quantity: number) {
    if (!ready || !Number.isSafeInteger(quantity) || quantity < 1) return;

    setItems((current) => {
      const existing = current.find((item) => item.productId === productId);

      if (!existing) {
        return [...current, { productId, quantity }];
      }

      return current.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + quantity }
          : item,
      );
    });
  }

  function clearCart() {
    try {
      localStorage.removeItem(CART_KEY);
    } catch (error) {
      console.error("Could not clear the saved cart", error);
    }
    setItems([]);
  }

  return (
    <CartContext.Provider value={{ items, ready, addItem, setQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);

  if (!cart) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return cart;
}