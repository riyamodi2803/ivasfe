"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
  onPageChange: (page: string) => void;
  activePage: string;
}

export const Menu: React.FC<MenuProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();

  const menuVariants = {
    closed: {
      y: "-100%",
      transition: {
        duration: 0.6,
        ease: [0.76, 0, 0.24, 1] as const,
        when: "afterChildren",
      },
    },
    open: {
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.76, 0, 0.24, 1] as const,
        delayChildren: 0.1,
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    closed: { y: 20, opacity: 0 },
    open: { y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" as const } },
  };

  const pages = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Pricing", path: "/pricing" },
    { name: "Blogs", path: "/blogs" },
  ];

  const innerPages = [
    { name: "Service Single", path: "/services/architectural" },
    { name: "Pricing Single", path: "/pricing/basic" },
    { name: "Project Single", path: "/projects/vorta-studios" },
    { name: "Blog Single", path: "/blogs/evolution-of-minimalist-layouts" },
    { name: "Contact", path: "/contact" },
  ];

  const storePages = [
    { name: "Project Listing", path: "/store/projects" },
  ];

  const utilityPages = [
    { name: "Style Guide", path: "/utility/style-guide" },
    { name: "Pass Protected", path: "/utility/pass-protected" },
    { name: "Change log", path: "/utility/changelog" },
    { name: "License", path: "/utility/license" },
    { name: "404", path: "/not-existent-page" }, // Intentional 404 trigger
  ];

  const socialLinks = [
    { name: "Instagram", url: "#" },
    { name: "LinkedIn", url: "#" },
    { name: "Behance", url: "#" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={menuVariants}
          initial="closed"
          animate="open"
          exit="closed"
          className="fixed inset-0 z-50 bg-white text-black flex flex-col justify-between p-6 md:p-12 overflow-y-auto selection:bg-black selection:text-white"
        >
          {/* 1. Floating Pill Header (inside the white menu) */}
          <div className="w-full flex justify-center mb-10 mt-2">
            <div className="w-full max-w-xl md:max-w-2xl bg-neutral-900 text-white rounded-full py-3 px-6 flex justify-between items-center shadow-2xl">
              {/* Logo */}
              <Link
                href="/"
                onClick={onClose}
                className="text-xs md:text-sm font-semibold tracking-[0.2em] text-white hover:opacity-80 transition-opacity uppercase"
              >
                STUDIO.ARCH ©
              </Link>

              {/* Close Button Circle */}
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-neutral-200 transition-colors cursor-pointer select-none"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Cart Icon / Counter */}
              <div className="flex items-center gap-1.5 text-white">
                <ShoppingBag className="w-4.5 h-4.5" />
                <span className="text-xs font-semibold font-mono bg-white text-black w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold">
                  0
                </span>
              </div>
            </div>
          </div>

          {/* 2. Structured Content Grid */}
          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start my-auto">
            
            {/* Visual Blueprint Card Left (5 cols) */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-5 flex flex-col gap-4 w-full"
            >
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-neutral-100 border border-neutral-200 shadow-sm">
                <Image
                  src="/hero_bg_1779281491581.png"
                  alt="Architect working on layout design"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-neutral-400 pl-2">
                STUDIO.ARCH ©
              </span>
            </motion.div>

            {/* Navigation Lists Right (7 cols) */}
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 pl-0 lg:pl-8">
              
              {/* PAGES COLUMN */}
              <motion.div variants={itemVariants} className="flex flex-col gap-4">
                <span className="text-xs uppercase tracking-[0.25em] text-black font-extrabold">
                  PAGES
                </span>
                <ul className="flex flex-col gap-3">
                  {pages.map((page) => {
                    const active = pathname === page.path;
                    return (
                      <li key={page.path}>
                        <Link
                          href={page.path}
                          onClick={onClose}
                          className={`text-sm md:text-base hover:text-neutral-500 transition-colors uppercase ${
                            active ? "font-black text-black" : "font-semibold text-neutral-600"
                          }`}
                        >
                          {page.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>

              {/* INNER PAGES COLUMN */}
              <motion.div variants={itemVariants} className="flex flex-col gap-4">
                <span className="text-xs uppercase tracking-[0.25em] text-black font-extrabold">
                  INNER PAGES
                </span>
                <ul className="flex flex-col gap-3">
                  {innerPages.map((page) => {
                    const active = pathname === page.path;
                    return (
                      <li key={page.path}>
                        <Link
                          href={page.path}
                          onClick={onClose}
                          className={`text-sm hover:text-black transition-colors uppercase ${
                            active ? "font-bold text-black" : "font-medium text-neutral-450"
                          }`}
                        >
                          {page.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>

              {/* STORE & UTILITIES COLUMN */}
              <motion.div variants={itemVariants} className="flex flex-col gap-8">
                
                {/* Store Section */}
                <div className="flex flex-col gap-4">
                  <span className="text-xs uppercase tracking-[0.25em] text-black font-extrabold">
                    STORE
                  </span>
                  <ul className="flex flex-col gap-3">
                    {storePages.map((page) => {
                      const active = pathname === page.path;
                      return (
                        <li key={page.path}>
                          <Link
                            href={page.path}
                            onClick={onClose}
                            className={`text-sm hover:text-black transition-colors uppercase ${
                              active ? "font-bold text-black" : "font-medium text-neutral-450"
                            }`}
                          >
                            {page.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Utility Pages Section */}
                <div className="flex flex-col gap-4">
                  <span className="text-xs uppercase tracking-[0.25em] text-black font-extrabold">
                    Utility Pages
                  </span>
                  <ul className="flex flex-col gap-3">
                    {utilityPages.map((page) => {
                      const active = pathname === page.path;
                      return (
                        <li key={page.path}>
                          <Link
                            href={page.path}
                            onClick={onClose}
                            className={`text-sm hover:text-black transition-colors uppercase ${
                              active ? "font-bold text-black" : "font-medium text-neutral-450"
                            }`}
                          >
                            {page.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

              </motion.div>

            </div>
          </div>

          {/* 3. Bottom Row Social Links Cards */}
          <motion.div
            variants={itemVariants}
            className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 border-t border-neutral-100 pt-8"
          >
            {socialLinks.map((soc) => (
              <a
                key={soc.name}
                href={soc.url}
                className="group flex items-center justify-between border border-neutral-200 rounded-2xl px-6 py-5 hover:border-black transition-all duration-300 bg-neutral-50 hover:bg-white"
              >
                <span className="text-sm font-bold uppercase tracking-wider text-neutral-600 group-hover:text-black transition-colors">
                  {soc.name}
                </span>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-black group-hover:translate-x-1 transition-all" />
              </a>
            ))}
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
};
