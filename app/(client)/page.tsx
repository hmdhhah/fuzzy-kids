import Link from "next/link";
import ProductCard from "@/components/Products";

export default async function Home() {
  return (
    <main className="storefront">
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-intro">
          <h1 id="hero-title" className=" text-[#b93763] " >Little things for big imaginations.</h1>
          <p>
            Playful stationery, desk accessories, and gifts for curious kids.
          </p>
          <Link
            href="/shop"
            className="inline-flex min-h-11 w-fit items-center text-white  bg-olive-700 px-28 py-3 text-2xl font-normal hover:text-[#b93763]   hover:bg-white"
          >
            Shop the collection
          </Link>
        </div>
      </section>

      <section aria-labelledby="shop-collection" className="pt-8 sm:pt-12">
        <h2
          id="shop-collection"
          className="mx-auto max-w-7xl px-4 font-serif text-3xl text-[#4A3428] sm:px-6 sm:text-4xl"
        >
          Make it yours
        </h2>
        <ProductCard />
      </section>
    </main>
  );
}
