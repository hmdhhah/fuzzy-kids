import { Pencil } from "lucide-react";
import Image from "next/image";
import styles from "./StorefrontCard.module.css";

export default function StorefrontCardImage({
  src,
  sizes,
}: {
  src?: string | null;
  sizes: string;
}) {
  return (
    <div className={styles.media}>
      {src ? (
        <Image src={src} alt="" fill unoptimized sizes={sizes} className={styles.image} />
      ) : (
        <Pencil aria-hidden="true" className="size-10 text-[var(--pink-dark)]" />
      )}
    </div>
  );
}
