import { Camera, MapPin } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getCategories } from "@/lib/categories";
import { prisma } from "@/lib/prisma";

const linkStyle =
  "rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--pink-dark)]";

async function FooterCategoryLinks() {
  const products = await prisma.product.findMany({
    where: { available: true, category: { not: null } },
    select: { category: true, available: true, price: true },
    orderBy: { createdAt: "desc" },
  }).catch((error: unknown) => {
    console.error("Unable to load storefront footer categories", error);
    return [];
  });
  const categories = getCategories(
    products.map((product) => ({ ...product, price: product.price.toNumber() })),
  ).sort((left, right) => left.name.localeCompare(right.name, "en"));

  if (categories.length === 0) return null;

  return (
    <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
      {categories.map(({ key, name }) => (
        <li key={key} className="min-w-0">
          <Link
            href={{ pathname: "/shop", query: { category: name } }}
            className={`${linkStyle} wrap-anywhere capitalize`}
          >
            {name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const address = process.env.STORE_ADDRESS?.trim();
  const instagramHandle = process.env.STORE_INSTAGRAM_HANDLE?.trim().replace(/^@/, "") ?? "";
  const instagramUrl = /^[a-z0-9_](?:[a-z0-9._]{0,28}[a-z0-9_])?$/i.test(instagramHandle)
    ? `https://www.instagram.com/${instagramHandle}/`
    : null;

  return (
    <footer className="relative border-t border-gray-200 bg-[#E8D5BE] text-[#353433]">
      <div
        aria-hidden="true"
        className="footer-paper-edge pointer-events-none absolute inset-x-0 bottom-full h-3 sm:h-4"
      />
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-6 sm:px-6 md:pt-14 lg:px-8 lg:pt-16">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="min-w-0 space-y-3">
            <Link className={`wordmark2 ${linkStyle}`} href="/" aria-label="Fuzzy Kids home">
              <span>fuzzy</span> kids <b>·</b>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed">
              Fuzzy Kids brings a little joy to everyday moments with
              thoughtfully curated stationery, charming accessories, and playful
              essentials. Discover delightful finds that inspire creativity,
              spark imagination, and make the ordinary a little more special.
            </p>
            {address && (
              <address className="flex max-w-sm items-start gap-2 pt-2 text-sm leading-relaxed not-italic">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[var(--pink-dark)]" />
                <span className="wrap-anywhere whitespace-pre-line">{address}</span>
              </address>
            )}
          </div>

          <nav aria-labelledby="footer-categories" className="min-w-0">
            <h2 id="footer-categories" className="border-b border-[#504e4c]/25 pb-3 text-sm font-semibold uppercase tracking-widest text-[#78364a]">
              Categories
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <Suspense fallback={null}>
                <FooterCategoryLinks />
              </Suspense>
              <Link href="/shop" className={`${linkStyle} inline-block font-semibold`}>
                All products
              </Link>
            </div>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start gap-2 border-t border-[#504e4c]/25 pt-3 sm:flex-row sm:items-center sm:justify-between md:mt-12">
          <p className="text-xs">&copy; {currentYear} Fuzzy Kids. All rights reserved.</p>
          {instagramUrl && (
            <a href={instagramUrl} className={`${linkStyle} inline-flex min-h-11 items-center gap-2 text-sm font-medium`}>
              <Camera aria-hidden="true" className="size-5 text-[var(--pink-dark)]" />
              Instagram
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
