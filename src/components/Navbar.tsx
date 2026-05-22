"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface NavbarProps {
  activePage: string;
  onPageChange: (page: string) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  isMenuOpen,
  setIsMenuOpen,
}) => {
  return (
    <>
      {/* 1. Desktop Navbar (Floating Pill) - Visible on lg screens and up */}
      <div 
        className="hidden lg:flex fixed top-0 left-0 right-0 z-110 justify-center px-4 pt-[30px] pb-2 pointer-events-none"
        style={{
          paddingRight: "var(--scrollbar-width, 0px)"
        }}
      >
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as const }}
          className="relative pointer-events-auto flex items-center justify-between w-full max-w-5xl rounded-full py-2.5 pl-3 pr-3 shadow-lg border border-[#5e4028]/10"
          style={{
            backgroundColor: "#f7f4ef",
          }}
        >
          {/* Left: Brand Logo Nested Pill */}
          <Link
            href="/"
            className="flex items-center gap-2 bg-[#5e4028] text-[#f7f4ef] rounded-full py-2 px-5 hover:bg-[#5e4028]/95 transition-all duration-300 shadow-sm"
          >
            {/* Geometric Circle Icon Badge */}
            <div className="w-5 h-5 rounded-full bg-[#f7f4ef]/20 flex items-center justify-center text-[#f7f4ef]">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                <path d="M2 12h20" />
              </svg>
            </div>
            <span className="font-black text-sm tracking-wider uppercase">
              IVAS STUDIO
            </span>
          </Link>

          {/* Center: Navigation Links */}
          <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-8">
            {[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
              { name: "Projects", path: "/projects" },
              { name: "Pricing", path: "/pricing" },
              { name: "Contact", path: "/contact" },
            ].map((link) => {
              const active = activePage === (link.path === "/" ? "home" : link.path.replace("/", ""));
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`text-sm tracking-wide transition-all duration-350 cursor-pointer ${
                    active 
                      ? "text-[#5e4028] font-bold" 
                      : "text-[#5e4028]/70 hover:text-[#5e4028] font-medium"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right: Social Media Icons */}
          <div className="flex items-center gap-2 pr-1.5 text-[#5e4028]">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-[#5e4028]/5 hover:bg-[#5e4028] hover:text-[#f7f4ef] transition-all duration-300"
              aria-label="Instagram"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-[#5e4028]/5 hover:bg-[#5e4028] hover:text-[#f7f4ef] transition-all duration-300"
              aria-label="LinkedIn"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-[#5e4028]/5 hover:bg-[#5e4028] hover:text-[#f7f4ef] transition-all duration-300"
              aria-label="Twitter"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
              </svg>
            </a>
          </div>
        </motion.header>
      </div>

      {/* 2. Mobile & Tablet Navbar (Floating Pill) - Visible below lg screens */}
      <div 
        className="lg:hidden fixed top-0 left-0 right-0 z-110 flex justify-center px-4 pt-[20px] pb-2 pointer-events-none"
        style={{
          paddingRight: "var(--scrollbar-width, 0px)"
        }}
      >
        <div
          className="pointer-events-auto flex items-center justify-between w-full max-w-md rounded-full py-1.5 pl-1.5 pr-3 shadow-md border border-[#5e4028]/10"
          style={{
            backgroundColor: "#f7f4ef",
          }}
        >
          {/* Left: Brand Logo Nested Pill */}
          <Link
            href="/"
            className="flex items-center gap-1.5 bg-[#5e4028] text-[#f7f4ef] rounded-full py-1.5 px-4 shadow-sm"
          >
            <div className="w-4.5 h-4.5 rounded-full bg-[#f7f4ef]/20 flex items-center justify-center text-[#f7f4ef]">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                <path d="M2 12h20" />
              </svg>
            </div>
            <span className="font-black text-xs tracking-wider uppercase">
              IVAS STUDIO
            </span>
          </Link>

          {/* Right: Hamburger Toggle Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center justify-center rounded-full bg-[#5e4028] cursor-pointer select-none transition-colors hover:bg-[#5e4028]/90"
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
                <line x1="4" y1="8" x2="20" y2="8" stroke="#f7f4ef" strokeWidth="1.75" />
                <line x1="4" y1="12" x2="20" y2="12" stroke="#f7f4ef" strokeWidth="1.75" />
                <line x1="4" y1="16" x2="20" y2="16" stroke="#f7f4ef" strokeWidth="1.75" />
              </svg>
              <svg
                className={`absolute transition-opacity duration-300 ${isMenuOpen ? "opacity-100" : "opacity-0"}`}
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
              >
                <line x1="6" y1="6" x2="18" y2="18" stroke="#f7f4ef" strokeWidth="1.75" />
                <line x1="18" y1="6" x2="6" y2="18" stroke="#f7f4ef" strokeWidth="1.75" />
              </svg>
            </div>
          </button>
        </div>
      </div>
    </>
  );
};
