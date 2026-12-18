import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Fuzzy Kids.",
  description:
    "fuzzy kids store front, your one stop shop for your stationaries",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <div className=" storefront-shell flex min-h-screen flex-col">
      <Header  />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
