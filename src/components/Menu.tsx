"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Menu: React.FC<MenuProps> = ({
  isOpen,
  onClose,
}) => {
  const pathname = usePathname();
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);

  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (!isOpen) {
      setIsServicesOpen(false);
    } else {
      setIsServicesOpen(pathname.startsWith("/services/"));
    }
  }

  const isServicePage = pathname.startsWith("/services/");

  useEffect(() => {
    if (isOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
        document.documentElement.style.setProperty(
          "--scrollbar-width",
          `${scrollbarWidth}px`,
        );
      }
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      document.documentElement.style.setProperty("--scrollbar-width", "0px");
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      document.documentElement.style.setProperty("--scrollbar-width", "0px");
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Translucent backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-99 bg-black/40 backdrop-blur-[2px] lg:hidden"
          />

          {/* 1. MOBILE & TABLET DROPDOWN MENU */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="lg:hidden fixed left-4 right-4 top-[90px] md:top-[118px] max-w-5xl mx-auto z-101 pointer-events-auto"
          >
            {/* Attractive Cream Menu Dropdown Box */}
            <div className="w-full bg-[#f7f4ef] text-[#5e4028] p-8 md:p-10 flex flex-col gap-6 shadow-2xl rounded-3xl border border-[#5e4028]/10">
              
              {/* Main Headers List */}
              <nav className="flex flex-col gap-4 text-2xl font-black uppercase tracking-tight">
                {/* Home */}
                <motion.div
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.0 }}
                >
                  <Link
                    href="/"
                    onClick={onClose}
                    className={`block w-full transition-all duration-300 hover:translate-x-2 ${
                      pathname === "/" 
                        ? "text-[#5e4028]" 
                        : "text-[#5e4028]/50 hover:text-[#5e4028]"
                    }`}
                  >
                    Home
                  </Link>
                </motion.div>

                {/* About */}
                <motion.div
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 }}
                >
                  <Link
                    href="/about"
                    onClick={onClose}
                    className={`block w-full transition-all duration-300 hover:translate-x-2 ${
                      pathname === "/about" 
                        ? "text-[#5e4028]" 
                        : "text-[#5e4028]/50 hover:text-[#5e4028]"
                    }`}
                  >
                    About
                  </Link>
                </motion.div>

                {/* Services with Nested Dropdown */}
                <motion.div
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="flex flex-col w-full"
                >
                  <button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    className={`flex items-center justify-between w-full text-left font-black uppercase tracking-tight transition-all duration-300 hover:translate-x-2 bg-transparent border-none outline-none cursor-pointer ${
                      isServicePage || isServicesOpen
                        ? "text-[#5e4028]"
                        : "text-[#5e4028]/50 hover:text-[#5e4028]"
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${
                      isServicePage || isServicesOpen ? "text-[#5e4028]" : "text-[#5e4028]/55"
                    } ${isServicesOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden pl-4 flex flex-col gap-3 mt-2 border-l-2 border-[#5e4028]/15"
                      >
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
                              onClick={onClose}
                              className={`flex items-center gap-2 text-sm font-bold tracking-wide uppercase transition-all py-0.5 ${
                                isActive
                                  ? "text-[#5e4028] translate-x-1"
                                  : "text-[#5e4028]/70 hover:text-[#5e4028] hover:translate-x-1"
                              }`}
                            >
                              {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#5e4028] shrink-0" />}
                              <span>{srv.name}</span>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Projects */}
                <motion.div
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.15 }}
                >
                  <Link
                    href="/projects"
                    onClick={onClose}
                    className={`block w-full transition-all duration-300 hover:translate-x-2 ${
                      pathname === "/projects" 
                        ? "text-[#5e4028]" 
                        : "text-[#5e4028]/50 hover:text-[#5e4028]"
                    }`}
                  >
                    Projects
                  </Link>
                </motion.div>

                {/* Contact */}
                <motion.div
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <Link
                    href="/contact"
                    onClick={onClose}
                    className={`block w-full transition-all duration-300 hover:translate-x-2 ${
                      pathname === "/contact" 
                        ? "text-[#5e4028]" 
                        : "text-[#5e4028]/50 hover:text-[#5e4028]"
                    }`}
                  >
                    Contact
                  </Link>
                </motion.div>
              </nav>

              {/* Social Icons Row */}
              <div className="flex items-center gap-4 border-t border-[#5e4028]/10 pt-6 mt-2 justify-center sm:justify-start">
                <a
                  href="https://www.instagram.com/ivasinteriors?igsh=ZWlhMm0wczZlbDdj&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-[#5e4028]/5 hover:bg-[#5e4028] hover:text-[#f7f4ef] text-[#5e4028] transition-all duration-300"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-[#5e4028]/5 hover:bg-[#5e4028] hover:text-[#f7f4ef] text-[#5e4028] transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-[#5e4028]/5 hover:bg-[#5e4028] hover:text-[#f7f4ef] text-[#5e4028] transition-all duration-300"
                  aria-label="X"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
