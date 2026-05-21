"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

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
    <>
      {/* 1. Desktop Navbar (Floating Pill) - Visible on lg screens and up */}
      <div 
        className="hidden lg:flex fixed top-0 left-0 right-0 z-[110] justify-center px-4 pt-[30px] pb-2 pointer-events-none"
        style={{
          paddingRight: "var(--scrollbar-width, 0px)"
        }}
      >
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as const }}
          className="pointer-events-auto flex items-center gap-2.5 rounded-full py-2 pl-[18px] pr-2"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.16)",
            backdropFilter: "blur(5px)",
            WebkitBackdropFilter: "blur(5px)",
          }}
        >
          {/* Logo */}
          <button
            onClick={() => onPageChange("home")}
            className="h-7 hover:opacity-80 transition-opacity cursor-pointer flex items-center shrink-0"
          >
            <Image
              src="/IVAS-LOGO.png"
              alt="IVAS Logo"
              width={80}
              height={34}
              className="h-full w-auto object-contain"
              priority
            />
          </button>

          {/* Hamburger / Close Toggle Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center justify-center rounded-full bg-white cursor-pointer select-none transition-colors hover:bg-neutral-100"
            style={{ width: 44, height: 44, minWidth: 44, minHeight: 44 }}
          >
            <div className="relative w-6 h-6 flex items-center justify-center">
              <svg
                className={`absolute transition-opacity duration-300 ${isMenuOpen ? "opacity-0" : "opacity-100"}`}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <line x1="4" y1="8" x2="20" y2="8" stroke="black" strokeWidth="1.5" />
                <line x1="4" y1="12" x2="20" y2="12" stroke="black" strokeWidth="1.5" />
                <line x1="4" y1="16" x2="20" y2="16" stroke="black" strokeWidth="1.5" />
              </svg>
              <svg
                className={`absolute transition-opacity duration-300 ${isMenuOpen ? "opacity-100" : "opacity-0"}`}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <line x1="6" y1="6" x2="18" y2="18" stroke="black" strokeWidth="1.5" />
                <line x1="18" y1="6" x2="6" y2="18" stroke="black" strokeWidth="1.5" />
              </svg>
            </div>
          </button>
        </motion.header>
      </div>

      {/* 2. Mobile & Tablet Navbar (Full-Width Top Bar) - Visible below lg screens */}
      <div 
        className="lg:hidden fixed top-0 left-0 right-0 z-[110] flex justify-center px-4 pt-[20px] pb-2 pointer-events-none"
        style={{
          paddingRight: "var(--scrollbar-width, 0px)"
        }}
      >
        <div
          className="pointer-events-auto flex items-center gap-4 rounded-full py-1.5 pl-[16px] pr-1.5"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.16)",
            backdropFilter: "blur(5px)",
            WebkitBackdropFilter: "blur(5px)",
          }}
        >
          {/* Logo */}
          <button
            onClick={() => onPageChange("home")}
            className="h-6 hover:opacity-80 transition-opacity cursor-pointer flex items-center shrink-0"
          >
            <Image
              src="/IVAS-LOGO.png"
              alt="IVAS Logo"
              width={70}
              height={30}
              className="h-full w-auto object-contain"
              priority
            />
          </button>

          {/* Hamburger / Close Toggle Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center justify-center rounded-full bg-white cursor-pointer select-none transition-colors hover:bg-neutral-100"
            style={{ width: 36, height: 36, minWidth: 36, minHeight: 36 }}
          >
            <div className="relative w-5 h-5 flex items-center justify-center">
              <svg
                className={`absolute transition-opacity duration-300 ${isMenuOpen ? "opacity-0" : "opacity-100"}`}
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
              >
                <line x1="4" y1="8" x2="20" y2="8" stroke="black" strokeWidth="1.75" />
                <line x1="4" y1="12" x2="20" y2="12" stroke="black" strokeWidth="1.75" />
                <line x1="4" y1="16" x2="20" y2="16" stroke="black" strokeWidth="1.75" />
              </svg>
              <svg
                className={`absolute transition-opacity duration-300 ${isMenuOpen ? "opacity-100" : "opacity-0"}`}
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
              >
                <line x1="6" y1="6" x2="18" y2="18" stroke="black" strokeWidth="1.75" />
                <line x1="18" y1="6" x2="6" y2="18" stroke="black" strokeWidth="1.75" />
              </svg>
            </div>
          </button>
        </div>
      </div>
    </>
  );
};
