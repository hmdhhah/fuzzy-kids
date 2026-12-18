"use client";

import { headerData } from "@/constants/data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const HeaderMenu = () => {
  const pathname = usePathname();
  console.log(pathname);
  return (
    <div className="order-last hidden w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm capitalize text-[#755b44] md:flex xl:order-none xl:w-auto">
      {headerData?.map((item) => (
        <Link
          key={item?.title}
          href={item?.href}
          className={`transition-colors hover:text-[#d94f7c] ${pathname === item?.href ? "text-[#d94f7c]" : ""}`}
        >
          {" "}
          {item?.title}
        </Link>
      ))}
    </div>
  );
};

export default HeaderMenu;
