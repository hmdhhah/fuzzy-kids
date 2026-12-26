"use client";
import { AlignLeft } from "lucide-react";
import { useState } from "react";
import SideMenu from "./SideMenu";

const MobileMenu = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Navigation menu"
        aria-expanded={isSidebarOpen}
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="storefront-mobile-menu-trigger grid size-6 place-items-center rounded-full hover:bg-[var(--storefront-blush)] focus-visible:outline-2 focus-visible:outline-[var(--pink-dark)]"
      >
        <AlignLeft aria-hidden="true" />
      </button>
      {isSidebarOpen && <SideMenu onClose={() => setIsSidebarOpen(false)} />}
    </div>
  );
};

export default MobileMenu;
