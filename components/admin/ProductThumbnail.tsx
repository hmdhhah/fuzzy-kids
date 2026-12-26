import Image from "next/image";
import { Package } from "lucide-react";

export function ProductThumbnail({ image, large = false }: { image?: string | null; large?: boolean }) {
  const src = image?.trim();
  const safeSource = src && (/^\/(?!\/)[^\\]+$/.test(src) || /^https:\/\/[^/]+\//i.test(src));
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-lg bg-stone-100 text-stone-600 ${large ? "size-24" : "size-11"}`}>
      {safeSource ? (
        <Image src={src} alt="" fill unoptimized sizes={large ? "96px" : "44px"} className="object-cover" referrerPolicy="no-referrer" />
      ) : <Package size={large ? 30 : 18} aria-hidden="true" />}
    </span>
  );
}
