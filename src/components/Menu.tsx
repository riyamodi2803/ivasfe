"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
  onPageChange: (page: string) => void;
  activePage: string;
}

export const Menu: React.FC<MenuProps> = ({
  isOpen,
  onClose,
  onPageChange,
}) => {
  const pathname = usePathname();
  const [isPagesOpen, setIsPagesOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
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

  const storePages = [{ name: "Project Listing", path: "/store/projects" }];

  const utilityPages = [
    { name: "Style Guide", path: "/utility/style-guide" },
    { name: "Pass Protected", path: "/utility/pass-protected" },
    { name: "Change log", path: "/utility/changelog" },
    { name: "License", path: "/utility/license" },
    { name: "404", path: "/not-existent-page" },
  ];

  const socialLinks = [
    { name: "Instagram", url: "#" },
    { name: "LinkedIn", url: "#" },
    { name: "Behance", url: "#" },
  ];

  // Stagger animation for child items (desktop menu)
  const itemVariants = {
    closed: { y: 20, opacity: 0 },
    open: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: "easeOut" as const },
    },
  };

  const containerVariants = {
    closed: { opacity: 0 },
    open: {
      opacity: 1,
      transition: { delayChildren: 0.15, staggerChildren: 0.05 },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark backdrop without blur to prevent rendering jerk/stutter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
            className="fixed inset-0 z-[99]"
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.5)",
            }}
          />

          {/* ========================================================================= */}
          {/* 1. MOBILE & TABLET DROPDOWN MENU (Visible below lg screens)               */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] as const }}
            className="lg:hidden fixed left-0 top-[80px] z-[101] flex flex-col pointer-events-auto"
            style={{
              right: "var(--scrollbar-width, 0px)",
            }}
          >
            {/* White Menu Dropdown Box */}
            <div className="w-full bg-white text-black px-6 pt-7 pb-9 flex flex-col gap-6 shadow-xl rounded-none border-b border-neutral-200">
              {/* Menu Label */}
              <div>
                <span className="text-[13px] uppercase tracking-wider text-neutral-400 font-semibold font-sans">
                  Menu
                </span>
              </div>

              {/* Main Links */}
              <nav className="flex flex-col gap-5 text-[20px] font-medium text-neutral-900">
                {/* Home */}
                <Link
                  href="/"
                  onClick={onClose}
                  className="hover:text-neutral-500 transition-colors"
                >
                  Home
                </Link>

                {/* About */}
                <Link
                  href="/about"
                  onClick={onClose}
                  className="hover:text-neutral-500 transition-colors"
                >
                  About
                </Link>

                {/* Pages Dropdown Accordion */}
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setIsPagesOpen(!isPagesOpen)}
                    className="flex items-center gap-1.5 hover:text-neutral-500 transition-colors"
                  >
                    <span>Pages</span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-300 mt-0.5 ${
                        isPagesOpen ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  {/* Nested Pages links list */}
                  {isPagesOpen && (
                    <div className="pl-4 flex flex-col gap-3 py-2 mt-1 border-l border-neutral-100 text-[16px] text-neutral-500 font-normal">
                      <Link
                        href="/services/architectural"
                        onClick={onClose}
                        className="hover:text-black transition-colors"
                      >
                        Service Single
                      </Link>
                      <Link
                        href="/pricing/basic"
                        onClick={onClose}
                        className="hover:text-black transition-colors"
                      >
                        Pricing Single
                      </Link>
                      <Link
                        href="/projects/vorta-studios"
                        onClick={onClose}
                        className="hover:text-black transition-colors"
                      >
                        Project Single
                      </Link>
                      <Link
                        href="/blogs/evolution-of-minimalist-layouts"
                        onClick={onClose}
                        className="hover:text-black transition-colors"
                      >
                        Blog Single
                      </Link>
                      <Link
                        href="/contact"
                        onClick={onClose}
                        className="hover:text-black transition-colors"
                      >
                        Contact
                      </Link>
                      <Link
                        href="/store/projects"
                        onClick={onClose}
                        className="hover:text-black transition-colors"
                      >
                        Project Listing
                      </Link>
                      <Link
                        href="/utility/style-guide"
                        onClick={onClose}
                        className="hover:text-black transition-colors"
                      >
                        Style Guide
                      </Link>
                      <Link
                        href="/utility/changelog"
                        onClick={onClose}
                        className="hover:text-black transition-colors"
                      >
                        Change log
                      </Link>
                      <Link
                        href="/utility/license"
                        onClick={onClose}
                        className="hover:text-black transition-colors"
                      >
                        License
                      </Link>
                    </div>
                  )}
                </div>

                {/* Projects */}
                <Link
                  href="/projects"
                  onClick={onClose}
                  className="hover:text-neutral-500 transition-colors"
                >
                  Projects
                </Link>

                {/* Pricing */}
                <Link
                  href="/pricing"
                  onClick={onClose}
                  className="hover:text-neutral-500 transition-colors"
                >
                  Pricing
                </Link>
              </nav>

              {/* General Inquiries */}
              <div className="mt-4 flex flex-col gap-1 border-t border-neutral-100 pt-5">
                <span className="text-[13px] uppercase tracking-wider text-neutral-400 font-semibold font-sans">
                  General Inquiries
                </span>
                <a
                  href="mailto:support@ivas.co"
                  className="text-[19px] font-bold text-black hover:text-neutral-600 transition-colors"
                >
                  support@ivas.co
                </a>
              </div>
            </div>
          </motion.div>

          {/* ========================================================================= */}
          {/* 2. DESKTOP VIEW DROPDOWN PANEL (Visible on lg screens and up)              */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] as const }}
            className="hidden lg:flex fixed left-0 top-[110px] z-[101] bg-white text-black overflow-y-auto max-h-[calc(100vh-150px)] flex-col shadow-2xl rounded-none border-b border-neutral-100"
            style={{
              right: "var(--scrollbar-width, 0px)",
            }}
          >
            <div className="w-full max-w-[1360px] mx-auto flex flex-col pt-8 pb-10 px-8">
              {/* Main content grid — matching .navbar-all-menu-wrap */}
              <motion.div
                variants={containerVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="w-full"
              >
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-[30px] justify-between items-start">
                  {/* Left column: Image + Logo */}
                  <motion.div
                    variants={itemVariants}
                    className="hidden lg:flex flex-col gap-5 lg:max-w-[360px] w-full"
                  >
                    <div className="relative aspect-[16/11] rounded-xl overflow-hidden bg-neutral-100">
                      <Image
                        src="/hero_bg_1779281491581.png"
                        alt="Architecture Design"
                        fill
                        priority
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-black/20" />
                    </div>
                    <Link
                      href="/"
                      onClick={onClose}
                      className="h-6 hover:opacity-80 transition-opacity flex items-center shrink-0"
                    >
                      <Image
                        src="/IVAS-LOGO.png"
                        alt="IVAS"
                        width={60}
                        height={26}
                        className="h-full w-auto object-contain opacity-80"
                      />
                    </Link>
                  </motion.div>

                  {/* Right columns: Navigation links */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-x-12 sm:gap-y-10 w-full lg:max-w-[584px]">
                    {/* PAGES column */}
                    <motion.div
                      variants={itemVariants}
                      className="flex flex-col gap-2.5 md:gap-3 min-w-[120px]"
                    >
                      <h6 className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-extrabold text-black mb-1">
                        PAGES
                      </h6>
                      <nav className="flex flex-col gap-2.5 md:gap-3.5">
                        {pages.map((page) => {
                          const active = pathname === page.path;
                          return (
                            <Link
                              key={page.path}
                              href={page.path}
                              onClick={onClose}
                              className={`text-base md:text-[20px] font-medium transition-all duration-500 hover:translate-x-[10px] ${
                                active
                                  ? "text-black font-semibold"
                                  : "text-neutral-450"
                              }`}
                            >
                              {page.name}
                            </Link>
                          );
                        })}
                      </nav>
                    </motion.div>

                    {/* INNER PAGES column */}
                    <motion.div
                      variants={itemVariants}
                      className="flex flex-col gap-2.5 md:gap-3 min-w-[120px]"
                    >
                      <h6 className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-extrabold text-black mb-1">
                        INNER PAGES
                      </h6>
                      <nav className="flex flex-col gap-2.5 md:gap-3.5">
                        {innerPages.map((page) => {
                          const active = pathname === page.path;
                          return (
                            <Link
                              key={page.path}
                              href={page.path}
                              onClick={onClose}
                              className={`text-base md:text-[20px] font-medium transition-all duration-500 hover:translate-x-[10px] ${
                                active
                                  ? "text-black font-semibold"
                                  : "text-neutral-450"
                              }`}
                            >
                              {page.name}
                            </Link>
                          );
                        })}
                      </nav>
                    </motion.div>

                    {/* STORE + UTILITY column */}
                    <motion.div
                      variants={itemVariants}
                      className="flex flex-col gap-6 md:gap-8 min-w-[120px] col-span-2 sm:col-span-1"
                    >
                      {/* Store */}
                      <div className="flex flex-col gap-2.5 md:gap-3">
                        <h6 className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-extrabold text-black mb-1">
                          STORE
                        </h6>
                        <nav className="flex flex-col gap-2.5 md:gap-3.5">
                          {storePages.map((page) => {
                            const active = pathname === page.path;
                            return (
                              <Link
                                key={page.path}
                                href={page.path}
                                onClick={onClose}
                                className={`text-base md:text-[20px] font-medium transition-all duration-500 hover:translate-x-[10px] ${
                                  active
                                    ? "text-black font-semibold"
                                    : "text-neutral-450"
                                }`}
                              >
                                {page.name}
                              </Link>
                            );
                          })}
                        </nav>
                      </div>
                      {/* Utility Pages */}
                      <div className="flex flex-col gap-2.5 md:gap-3">
                        <h6 className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-extrabold text-black mb-1">
                          Utility Pages
                        </h6>
                        <nav className="flex flex-col gap-2.5 md:gap-3.5">
                          {utilityPages.map((page) => {
                            const active = pathname === page.path;
                            return (
                              <Link
                                key={page.path}
                                href={page.path}
                                onClick={onClose}
                                className={`text-base md:text-[20px] font-medium transition-all duration-500 hover:translate-x-[10px] ${
                                  active
                                    ? "text-black font-semibold"
                                    : "text-neutral-450"
                                }`}
                              >
                                {page.name}
                              </Link>
                            );
                          })}
                        </nav>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Social links grid */}
                <motion.div
                  variants={itemVariants}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5 mt-8 lg:mt-[40px]"
                >
                  {socialLinks.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.url}
                      className="group flex items-center justify-between border border-neutral-200 rounded-[12px] md:rounded-[20px] px-5 py-4 md:px-10 md:py-12 transition-all duration-[550ms] hover:rounded-full"
                    >
                      <span className="text-xs md:text-sm font-medium text-black">
                        {soc.name}
                      </span>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="text-neutral-400 group-hover:text-black group-hover:translate-x-1 transition-all duration-300"
                      >
                        <path
                          d="M7 17L17 7M17 7H7M17 7V17"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
