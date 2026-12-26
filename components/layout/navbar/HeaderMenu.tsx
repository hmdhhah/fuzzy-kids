"use client";

import { headerData } from "@/constants/data";
import Link from "next/link";
import { usePathname } from "next/navigation";

const HeaderMenu = () => {
  const pathname = usePathname();
  return (
    <nav aria-label="Main navigation" className="order-last hidden w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm capitalize text-[#755b44] md:flex xl:order-none xl:w-auto">
      {headerData.map(({ title, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          className={`transition-colors hover:text-[#d94f7c] ${pathname === href ? "text-[#d94f7c]" : ""}`}
        >
          {title}
        </Link>
      ))}
    </nav>
  );
};

export default HeaderMenu;
