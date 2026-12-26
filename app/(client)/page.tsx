import { ChevronRight } from "lucide-react";
import Link from "next/link";
import ProductCard from "@/components/Products";

export default async function Home() {
  return (
    <main className="storefront">
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-intro">
          <h1 id="hero-title" className=" text-[#b93763] " >Little things for big imaginations.</h1>
          <Link
            href="/shop"
            className="inline-flex min-h-11 w-fit items-center justify-center gap-1 rounded-full text-[#b93763]! font-normal  bg-white px-4 py-5 text-sm  hover:text-black!  hover:bg-[var(--pink-dark)] hover:text-white sm:px-5 sm:text-base"
          >
            <span className="leading-none">Explore Now</span>
            <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        </div>
      </section>

      <ProductCard homepage />
    </main>
  );
}
