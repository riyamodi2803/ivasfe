"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";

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
  const pathname = usePathname();
  const [showNavbar, setShowNavbar] = useState(true);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleMouseEnter = () => {
    setIsServicesOpen(true);
  };

  const handleMouseLeave = () => {
    setIsServicesOpen(false);
  };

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
          <Image
            src="/logo.png"
            alt="IVAS Logo"
            width={40}
            height={40}
            className="w-8 h-8 md:w-10 md:h-10 object-contain shrink-0"
            priority
          />
          <span className="font-black text-xs md:text-base tracking-wider uppercase whitespace-nowrap">
            IVAS
          </span>
        </Link>
 
        {/* Center: Navigation Links (Visible on desktop/laptop views only) */}
        <nav className="hidden lg:flex items-center gap-8 mx-auto relative">
          {/* Home */}
          <Link
            href="/"
            className={`text-base tracking-wide transition-all duration-350 cursor-pointer whitespace-nowrap ${
              activePage === "home" 
                ? "text-[#5e4028] font-bold" 
                : "text-[#5e4028]/70 hover:text-[#5e4028] font-medium"
            }`}
          >
            Home
          </Link>

          {/* About */}
          <Link
            href="/about"
            className={`text-base tracking-wide transition-all duration-350 cursor-pointer whitespace-nowrap ${
              activePage === "about" 
                ? "text-[#5e4028] font-bold" 
                : "text-[#5e4028]/70 hover:text-[#5e4028] font-medium"
            }`}
          >
            About
          </Link>

          {/* Services Dropdown */}
          <div 
            ref={dropdownRef} 
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className={`text-base tracking-wide transition-all duration-350 cursor-pointer whitespace-nowrap flex items-center gap-1 bg-transparent border-none outline-none select-none py-2 ${
                isServicesOpen || activePage === "services" || pathname.startsWith("/services/")
                  ? "text-[#5e4028] font-bold" 
                  : "text-[#5e4028]/70 hover:text-[#5e4028] font-medium"
              }`}
            >
              <span>Services</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${
                isServicesOpen || activePage === "services" || pathname.startsWith("/services/")
                  ? "text-[#5e4028]"
                  : "text-[#5e4028]/70"
              } ${isServicesOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu Box */}
            <AnimatePresence>
              {isServicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-150 pointer-events-auto"
                >
                  <div className="w-[640px] bg-[#f7f4ef] border border-[#5e4028]/10 rounded-2xl shadow-xl overflow-hidden grid grid-cols-12">
                    {/* Left Column: Brand Accent block */}
                    <div className="col-span-4 bg-[#5e4028] p-5 text-[#f7f4ef] flex flex-col justify-between relative">
                      <div className="absolute inset-0 opacity-5 pointer-events-none">
                        <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(#f7f4ef 1px, transparent 1px)", backgroundSize: "12px 12px" }} />
                      </div>
                      
                      <div className="relative z-10 flex flex-col gap-1.5">
                        <span className="text-[8px] tracking-[0.25em] font-bold text-[#f7f4ef]/60 uppercase font-mono">
                          EXPERTISE
                        </span>
                        <h3 className="text-sm font-black uppercase tracking-tight leading-tight">
                          CREATING <br />
                          SPACES
                        </h3>
                      </div>

                      <p className="text-[10px] text-[#f7f4ef]/75 leading-relaxed relative z-10 mt-8 font-serif italic">
                        Every moment deserves a thoughtfully designed space.
                      </p>
                    </div>

                    {/* Right Column: Specialties List */}
                    <div className="col-span-8 p-5 flex flex-col gap-3">
                      <span className="text-[9px] uppercase tracking-[0.2em] font-extrabold text-[#5e4028]/50 block border-b border-[#5e4028]/10 pb-1.5 font-mono">
                        OUR SPECIALTIES
                      </span>

                      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                        {[
                          { name: "Residential Design", href: "/services/residential-design" },
                          { name: "Commercial Space", href: "/services/commercial-design" },
                          { name: "Modular Kitchen", href: "/services/modular-kitchen" },
                          { name: "Bedroom Design", href: "/services/bedroom-design" },
                          { name: "Living Room", href: "/services/living-room" },
                          { name: "Office Solutions", href: "/services/office-solutions" },
                          { name: "Furniture Design", href: "/services/furniture-design" },
                          { name: "3D Visualization", href: "/services/3d-visualization" },
                          { name: "Turnkey Interiors", href: "/services/turnkey-interiors" },
                          { name: "Renovation & Remodelling", href: "/services/renovation-remodelling" }
                        ].map((srv) => {
                          const isActive = pathname === srv.href;
                          return (
                            <Link
                              key={srv.name}
                              href={srv.href}
                              onClick={() => setIsServicesOpen(false)}
                              className={`text-[10.5px] rounded-lg px-2 py-1.5 transition-all flex items-center gap-1.5 group font-semibold uppercase tracking-tight whitespace-nowrap ${
                                isActive
                                  ? "bg-[#5e4028]/10 text-[#5e4028]"
                                  : "text-[#5e4028]/85 hover:text-[#5e4028] hover:bg-[#5e4028]/5"
                              }`}
                            >
                              {isActive && <span className="w-1 h-1 rounded-full bg-[#5e4028] shrink-0" />}
                              <span>{srv.name}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Projects */}
          <Link
            href="/projects"
            className={`text-base tracking-wide transition-all duration-350 cursor-pointer whitespace-nowrap ${
              activePage === "projects" 
                ? "text-[#5e4028] font-bold" 
                : "text-[#5e4028]/70 hover:text-[#5e4028] font-medium"
            }`}
          >
            Projects
          </Link>

          {/* Contact */}
          <Link
            href="/contact"
            className={`text-base tracking-wide transition-all duration-350 cursor-pointer whitespace-nowrap ${
              activePage === "contact" 
                ? "text-[#5e4028] font-bold" 
                : "text-[#5e4028]/70 hover:text-[#5e4028] font-medium"
            }`}
          >
            Contact
          </Link>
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
            aria-label="X"
          >
            <svg className="w-[16px] h-[16px]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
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
