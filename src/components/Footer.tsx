"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, MapPin, Mail, Phone } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="w-full bg-[#0c0c0c] text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-14">
        {/* THREE COLUMN FOOTER LINKS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 md:gap-x-0 md:gap-y-16 lg:gap-0 items-stretch">
          {/* Column 1: Logo & Statement */}
          <div className="md:col-span-1 lg:col-span-3 flex flex-col gap-6 md:pr-6 justify-between">
            <div className="flex flex-col gap-5">
              <Link
                href="/"
                className="hover:opacity-85 transition-opacity flex items-center shrink-0 w-fit"
              >
                <span className="text-[#f7f4ef] font-black text-2xl tracking-widest uppercase font-sans">
                  IVAS INTERIORS
                </span>
              </Link>
              <p className="text-neutral-400 text-sm leading-relaxed max-w-sm font-sans">
                We design environments that combine modern engineering, aesthetic
                clarity, and environmental harmony to improve modern living.
              </p>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-1 lg:col-span-2 flex flex-col gap-6 md:pl-6 md:border-l md:border-white/10 lg:px-6 lg:border-l lg:border-white/10">
            <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-neutral-400 font-mono relative w-fit pb-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-px after:bg-[#5e4028]">
              NAVIGATION
            </span>
            <div className="flex flex-col gap-3 text-sm pt-1">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Projects", href: "/projects" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-neutral-400 hover:text-white transition-colors py-0.5 inline-flex w-fit relative group/link"
                >
                  <span>{link.label}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-white/40 group-hover/link:w-full transition-all duration-300" />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Services Grid */}
          <div className="md:col-span-1 lg:col-span-4 flex flex-col gap-6 md:pr-6 md:border-0 lg:border-l lg:border-white/10 lg:px-6">
            <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-neutral-400 font-mono relative w-fit pb-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-px after:bg-[#5e4028]">
              SERVICES
            </span>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-3 text-sm pt-1">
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
              ].map((srv) => (
                <Link
                  key={srv.name}
                  href={srv.href}
                  className="text-neutral-400 hover:text-white transition-colors py-0.5 inline-flex w-fit relative group/link lg:whitespace-nowrap leading-snug"
                >
                  <span>{srv.name}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-white/40 group-hover/link:w-full transition-all duration-300" />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Contact & Office Info */}
          <div className="md:col-span-1 lg:col-span-3 flex flex-col gap-6 md:pl-6 md:border-l md:border-white/10 lg:pl-6 lg:border-l lg:border-white/10">
            <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-neutral-400 font-mono relative w-fit pb-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-px after:bg-[#5e4028]">
              CONTACT INFO
            </span>
            <div className="flex flex-col gap-4 text-sm text-neutral-400 pt-1">
              {/* Address */}
              <a
                href="https://maps.google.com/?q=IVAS+Interiors+Ahmedabad+Gujarat"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 hover:text-white transition-colors group/loc"
              >
                <div className="p-2.5 rounded-xl bg-white/5 group-hover/loc:bg-[#5e4028] transition-all duration-300 shrink-0">
                  <MapPin className="w-4 h-4 text-neutral-500 group-hover/loc:text-[#f7f4ef] transition-colors" />
                </div>
                <span className="leading-relaxed">Ahmedabad, Gujarat, India</span>
              </a>
              {/* Phone */}
              <a
                href="tel:+919876543210"
                className="flex items-center gap-3.5 hover:text-white transition-colors group/phone"
              >
                <div className="p-2.5 rounded-xl bg-white/5 group-hover/phone:bg-[#5e4028] transition-all duration-300 shrink-0">
                  <Phone className="w-4 h-4 text-neutral-500 group-hover/phone:text-[#f7f4ef] transition-colors" />
                </div>
                <span>+91 98765 43210</span>
              </a>
              {/* Email */}
              <a
                href="mailto:ivasinteriors@gmail.com"
                className="flex items-center gap-3.5 hover:text-white transition-colors group/mail"
              >
                <div className="p-2.5 rounded-xl bg-white/5 group-hover/mail:bg-[#5e4028] transition-all duration-300 shrink-0">
                  <Mail className="w-4 h-4 text-neutral-500 group-hover/mail:text-[#f7f4ef] transition-colors" />
                </div>
                <span>ivasinteriors@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* GIANT FOOTER BRANDING (IVAS in the background with overlapping divider) */}
      <div className="relative w-full flex flex-col justify-center items-center bg-[#0c0c0c]  md:py-28 select-none overflow-hidden  min-h-[300px]">
        {/* Giant Outlined Text in the background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <span
            className="text-[25vw] font-black tracking-widest text-transparent uppercase font-sans select-none block leading-none pl-[0.1em]"
            style={{ WebkitTextStroke: "1px rgba(247, 244, 239, 0.08)" }}
          >
            IVAS
          </span>
        </div>

        {/* Foreground Divider Bar overlapping the text */}
        <div className="w-full bg-[#0c0c0c] border-y border-white/10 relative z-10 py-4 lg:py-4 md:py-1 flex flex-col md:flex-row justify-between items-center text-[9px] md:text-[10px] text-neutral-450 tracking-[0.22em] font-mono gap-4 px-6 md:px-16 shadow-2xl">
          <span className="uppercase text-neutral-400 font-semibold text-center md:text-left">
            COPYRIGHT & DESIGN BY @IVAS - 2026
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
