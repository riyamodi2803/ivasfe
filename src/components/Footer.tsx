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
                IVAS STUDIO
              </span>
            </Link>
            <p className="text-neutral-500 text-xs leading-relaxed max-w-sm">
              We design environments that combine modern engineering, aesthetic clarity, and environmental harmony to improve modern living.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-2">
              {[
                {
                  label: "Instagram",
                  href: "https://www.instagram.com/ivasinteriors?igsh=ZWlhMm0wczZlbDdj&utm_source=qr",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                },
                {
                  label: "LinkedIn",
                  href: "https://linkedin.com",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                },
                {
                  label: "Twitter",
                  href: "https://twitter.com",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                    </svg>
                  ),
                },
              ].map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.label}
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 text-neutral-400 hover:bg-[#5e4028] hover:text-white transition-all duration-300"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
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
                  hello@ivas.design
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* COPYRIGHT & SCROLL TO TOP */}
        <div className="flex justify-between items-center border-t border-neutral-900 pt-8 text-[10px] text-neutral-600 tracking-wider">
          <span>© 2026 IVAS. ALL RIGHTS RESERVED.</span>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 uppercase font-bold text-neutral-500 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
