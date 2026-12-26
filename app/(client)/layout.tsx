import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/layout/navbar/Navbar";
import { CartProvider } from "@/app/cart-provider";

export const metadata: Metadata = {
  title: "Fuzzy Kids.",
  description:
    "fuzzy kids store front, your one stop shop for your stationaries",
};

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className=" storefront-shell flex min-h-screen flex-col">
        <Navbar />
        <div className="storefront-content storefront-split-background flex-1">{children}</div>
        <Footer />
      </div>
    </CartProvider>
  );
}
