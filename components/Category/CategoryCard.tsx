import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import StorefrontCardImage from "@/components/StorefrontCardImage";
import styles from "@/components/StorefrontCard.module.css";
import { type Category, formatPrice } from "@/lib/categories";

type CategoryCardProps = {
  category: Category;
};

export default function CategoryCard({
  category,
}: CategoryCardProps) {
  return (
    <Link
      href={{
        pathname: "/shop",
        query: { category: category.name },
      }}
      className={`${styles.card} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
    >
      <StorefrontCardImage
        src={category.image}
        sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />

      <div className={styles.summary}>
        <div className="min-w-0">
          <h3 className={`${styles.title} capitalize`}>{category.name}</h3>
          <p className={styles.price}>From {formatPrice(category.price)}</p>
        </div>

        <ArrowUpRight aria-hidden="true" className={styles.arrow} />
      </div>
    </Link>
  );
}
