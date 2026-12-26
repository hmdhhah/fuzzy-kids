import React, { FC } from "react";
import Logo from "@/components/Logo";
import { X } from "lucide-react";
import { headerData } from "@/constants/data";
import Link from "next/link";
import { useOutsideClick } from "@/hooks";

interface SideBarProps {
  onClose: () => void;
}

const SideMenu: FC<SideBarProps> = ({ onClose }) => {
    const sidebarRef = useOutsideClick<HTMLDivElement>(onClose)
  return (
    <div
      className="fixed inset-y-0 left-0 z-50 h-screen w-full bg-black/50 shadow-xl"
    >
      <div ref={sidebarRef} className="  min-w-72 max-w-96  bg-black text-white/80 h-screen p-10"> 
        <div className=" flex items-center justify-between">
          <Logo />
          <button type="button" aria-label="Close navigation menu" onClick={onClose}><X aria-hidden="true" /></button>
        </div>
        <div className="flex flex-col space-y-3.5 font-semibold tracking-wide">

            {
                headerData.map((item)=>(
                    
                            <Link key={item?.title} href={item?.href} onClick={onClose}> {item?.title}</Link>
                           
                       
                ))
            }
        </div>
      </div>
    </div>
  );
};

export default SideMenu;
