"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

interface NavbarProps {
  activePage: string;
  onPageChange: (page: string) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onPageChange,
  isMenuOpen,
  setIsMenuOpen,
}) => {
  return (
    <div className="fixed top-6 left-0 right-0 z-40 flex justify-center px-4 md:px-0">
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as const }}
        className="w-full max-w-xl md:max-w-2xl bg-neutral-900/60 backdrop-blur-md border border-neutral-800/80 rounded-full py-3 px-6 flex justify-between items-center shadow-2xl shadow-black/40"
      >
        {/* Logo */}
        <button
          onClick={() => onPageChange("home")}
          className="text-xs md:text-sm font-semibold tracking-[0.2em] text-white hover:opacity-80 transition-opacity uppercase cursor-pointer"
        >
          STUDIO.ARCH ©
        </button>

        {/* Floating Toggle Button with Morphing Hamburger Icon */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex items-center gap-2.5 bg-white text-black font-bold text-xs tracking-widest uppercase py-2 px-5 rounded-full hover:bg-neutral-200 transition-colors cursor-pointer select-none"
        >
          {/* Animated Hamburger Icon */}
          <div className="flex flex-col justify-between w-3.5 h-2.5 transform transition-all duration-300">
            <span
              className={`h-[1.5px] w-full bg-black rounded transform transition-all duration-300 origin-left ${
                isMenuOpen ? "rotate-45 translate-x-[1.5px] translate-y-[-0.5px]" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-full bg-black rounded transition-all duration-300 ${
                isMenuOpen ? "opacity-0 translate-x-2" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-full bg-black rounded transform transition-all duration-300 origin-left ${
                isMenuOpen ? "-rotate-45 translate-x-[1.5px] translate-y-[0.5px]" : ""
              }`}
            />
          </div>
          <span>{isMenuOpen ? "CLOSE" : "MENU"}</span>
        </button>

        {/* Cart / Info Right */}
        <div className="flex items-center gap-2 text-white">
          <button
            onClick={() => onPageChange("pricing")}
            className="flex items-center gap-1.5 text-xs font-semibold tracking-wider hover:opacity-80 transition-opacity uppercase cursor-pointer"
          >
            <ShoppingBag className="w-4.5 h-4.5" />
            <span className="hidden sm:inline">(0)</span>
          </button>
        </div>
      </motion.header>
    </div>
  );
};
