import { ArrowRight, Sparkle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import emptyShoppingBag from "@/public/images/empty-shopping-bag.webp";
import styles from "./EmptyCart.module.css";

export default function EmptyCart() {
  return (
    <section className={styles.empty} aria-labelledby="empty-bag-heading">
      <div className={styles.artwork}>
        <Image
          src={emptyShoppingBag}
          alt=""
          sizes="(max-width: 12rem) calc(100vw - 2rem), (max-width: 40rem) 10rem, (max-width: 76rem) 25vw, 19rem"
          loading="eager"
          className={styles.illustration}
        />
        <Sparkle aria-hidden="true" className={styles.topSparkle} />
        <Sparkle aria-hidden="true" className={styles.sideSparkle} />
      </div>

      <h1 id="empty-bag-heading" className={styles.heading}>
        <span>Your bag</span> is empty
      </h1>
      <p className={styles.description}>Add something you love!</p>
      <Link href="/shop" className={styles.shopLink}>
        Explore the collection
        <ArrowRight aria-hidden="true" size={22} />
      </Link>
    </section>
  );
}
