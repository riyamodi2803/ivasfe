"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, MapPin, Mail } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="w-full bg-[#0c0c0c] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-16 pb-10 flex flex-col gap-16">
        {/* THREE COLUMN FOOTER LINKS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Logo & Statement */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="h-7 hover:opacity-80 transition-opacity flex items-center shrink-0 w-fit"
            >
              <span className="text-[#f7f4ef] font-black text-xl tracking-widest uppercase">
                IVAS INTERIORS
              </span>
            </Link>
            <p className="text-neutral-500 text-xs leading-relaxed max-w-sm">
              We design environments that combine modern engineering, aesthetic
              clarity, and environmental harmony to improve modern living.
            </p>

           
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-400">
              NAVIGATION
            </span>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Projects", href: "/projects" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-neutral-400 hover:text-white transition-colors py-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Contact & Office Info */}
          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-400">
              OFFICE LOCATION
            </span>
            <div className="flex flex-col gap-3 text-sm text-neutral-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-neutral-600 shrink-0 mt-0.5" />
                <span>23 Park Avenue, Suite 104, New York</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-neutral-600 shrink-0" />
                <a
                  href="mailto:hello@ivas.design"
                  className="hover:text-white transition-colors"
                >
                  info@ivasinteriors.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* GIANT FOOTER BRANDING (IVAS in the background with overlapping divider) */}
      <div className="relative w-full flex flex-col justify-center items-center bg-[#0c0c0c] py-24 md:py-28 select-none overflow-hidden mt-12 min-h-[300px]">
        {/* Giant Outlined Text in the background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <span
            className="text-[25vw] font-black tracking-[0.1em] text-transparent uppercase font-sans select-none block leading-none pl-[0.1em]"
            style={{ WebkitTextStroke: "1px rgba(247, 244, 239, 0.08)" }}
          >
            IVAS
          </span>
        </div>

        {/* Foreground Divider Bar overlapping the text */}
        <div className="w-full bg-[#0c0c0c] border-y border-white/10 relative z-10 py-4 lg:py-4 md:py-1 flex flex-col md:flex-row justify-between items-center text-[9px] md:text-[10px] text-neutral-450 tracking-[0.22em] font-mono gap-4 px-6 md:px-16 shadow-2xl">
          <span className="uppercase text-neutral-400 font-semibold text-center md:text-left">
            COPYRIGHT & DESIGN BY @REDDEVS - 2026
          </span>
          
          {/* Three Social Media Icons: Instagram, Facebook, X */}
          <div className="flex items-center gap-5 text-neutral-400 select-none">
            <a
              href="https://www.instagram.com/ivasinteriors?igsh=ZWlhMm0wczZlbDdj&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 text-neutral-400 hover:bg-[#5e4028] hover:text-white transition-all duration-300"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 text-neutral-400 hover:bg-[#5e4028] hover:text-white transition-all duration-300"
              aria-label="Facebook"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 text-neutral-400 hover:bg-[#5e4028] hover:text-white transition-all duration-300"
              aria-label="X"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>

          {/* Scroll back to top inside middle bar */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 uppercase font-bold text-neutral-500 hover:text-white transition-colors cursor-pointer text-[10px]"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </div>
    </footer>
  );
};
