"use client";

import { Pencil } from "lucide-react";
import Image from "next/image";
import { useState, ViewTransition } from "react";
import styles from "./ProductDetail.module.css";

export default function ProductImageGallery({
  productId,
  images,
  name,
}: {
  productId: number;
  images: string[];
  name: string;
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const image = images[selectedImage];

  return (
    <div className={styles.gallery}>
      <ViewTransition
        name={image && selectedImage === 0 ? `product-photo-${productId}` : undefined}
        share="product-photo"
        enter="product-photo-enter"
        default="none"
      >
        <div className={styles.featuredImage}>
          {image ? (
            <Image
              src={image}
              alt={selectedImage === 0 ? name : `${name}, image ${selectedImage + 1}`}
              fill
              unoptimized
              loading="eager"
              sizes="(min-width: 70rem) 40vw, (min-width: 48rem) 52vw, 100vw"
              className={styles.productPhoto}
            />
          ) : (
            <div className={styles.noImage}>
              <Pencil aria-hidden="true" className="size-8 text-[var(--pink-dark)]" />
              <span>Image unavailable</span>
            </div>
          )}
        </div>
      </ViewTransition>

      {images.length > 1 && (
        <div className={styles.thumbnails} role="group" aria-label="Product images">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`Show image ${index + 1}`}
              aria-pressed={index === selectedImage}
              onClick={() => setSelectedImage(index)}
              className={styles.thumbnail}
            >
              <Image src={src} alt="" fill unoptimized sizes="52px" className={styles.thumbnailPhoto} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
