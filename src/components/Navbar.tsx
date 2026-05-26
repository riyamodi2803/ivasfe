"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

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
  const [showNavbar, setShowNavbar] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // Hide navbar when scrolled past the hero section (approx 550px)
      if (window.scrollY > 550) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div 
      className="fixed top-[15px] md:top-[30px] left-4 right-4 max-w-5xl mx-auto z-110 flex justify-center pb-2 pointer-events-none"
    >
      <motion.header
        initial={{ y: -120, opacity: 0 }}
        animate={{ y: showNavbar ? 0 : -150, opacity: showNavbar ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
        className="relative pointer-events-auto flex items-center justify-between w-full rounded-full py-2.5 pl-3.5 pr-3.5 md:py-3.5 md:pl-5 md:pr-5 shadow-lg border border-[#5e4028]/10 bg-[#f7f4ef]"
      >
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-1 md:gap-2 text-[#5e4028] transition-all duration-300 py-1"
        >
          {/* Brand Logo Image Icon */}
          <div className="w-8 h-8 md:w-10 md:h-10 relative flex items-center justify-center shrink-0">
            <Image src="/logo.png" alt="IVAS Logo" fill className="object-contain" />
          </div>
          <span className="font-black text-xs md:text-base tracking-wider uppercase whitespace-nowrap">
            IVAS
          </span>
        </Link>
 
        {/* Center: Navigation Links (Visible on desktop/laptop views only) */}
        <nav className="hidden lg:flex items-center gap-8 mx-auto">
          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Services", path: "/services" },
            { name: "Projects", path: "/projects" },
            { name: "Contact", path: "/contact" },
          ].map((link) => {
            const active = activePage === (link.path === "/" ? "home" : link.path.replace("/", ""));
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`text-base tracking-wide transition-all duration-350 cursor-pointer whitespace-nowrap ${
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
 
        {/* Right: Social Media Icons (Visible on desktop/laptop views only) */}
        <div className="hidden lg:flex items-center gap-2.5 text-[#5e4028]">
          <a
            href="https://www.instagram.com/ivasinteriors?igsh=ZWlhMm0wczZlbDdj&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-[#5e4028]/5 hover:bg-[#5e4028] hover:text-[#f7f4ef] transition-all duration-300"
            aria-label="Instagram"
          >
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-[#5e4028]/5 hover:bg-[#5e4028] hover:text-[#f7f4ef] transition-all duration-300"
            aria-label="LinkedIn"
          >
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-[#5e4028]/5 hover:bg-[#5e4028] hover:text-[#f7f4ef] transition-all duration-300"
            aria-label="Twitter"
          >
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
            </svg>
          </a>
        </div>

        {/* Right: Hamburger Toggle Button (Visible on mobile/tablet screens only) */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden flex items-center justify-center rounded-full bg-[#5e4028] cursor-pointer select-none transition-colors hover:bg-[#5e4028]/90 shrink-0"
          style={{ width: 38, height: 38, minWidth: 38, minHeight: 38 }}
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
      </motion.header>
    </div>
  );
};
