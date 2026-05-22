"use client";

import React from "react";
import { Hero } from "./Hero/Hero";
import { GridLines } from "./GridLines";

export const ContactPage: React.FC = () => {
  return (
    <div className="w-full bg-white font-sans overflow-hidden">
      {/* 1. HERO SECTION (DARK BACKGROUND) */}
      <Hero
        backgroundImage="/hero_bg_1779281491581.png"
        imageAlt="Architectural planning mockup landscape"
        subtitle="CONNECT WITH US"
        titleNode={
          <>
            LET&apos;S SHAPE <br />
            <span className="text-stroke text-white font-normal italic">YOUR SPACE</span>
          </>
        }
        description="Whether you want to start a new architectural design, remodel your workspace, or request an interior layout consultation, our principal leads are ready to collaborate."
        rightNode={
          <div className="hidden md:flex flex-col items-end border-r border-white/20 pr-10 pb-4 h-[200px] justify-between relative">
            <span className="text-white text-[10px] uppercase tracking-widest font-mono">[CONTACT]</span>
            <span className="text-white text-[10px] uppercase tracking-widest font-mono absolute bottom-0 right-8 translate-y-full -rotate-90 origin-bottom-right whitespace-nowrap">SCROLL DOWN</span>
          </div>
        }
      />

      {/* 2. INQUIRY CARDS (CREAM BACKGROUND WITH BRAND BROWN TEXT) */}
      <section className="relative py-24 bg-[#f7f4ef] text-[#5e4028]">
        {/* Background Grid Lines */}
        <GridLines theme="light" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
            <div className="bg-white border border-[#5e4028]/10 p-8 rounded-3xl text-center flex flex-col items-center gap-2 hover:border-[#5e4028]/35 transition-all duration-300 shadow-sm">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#5e4028]/50">
                PROJECT INQUIRIES
              </span>
              <a
                href="mailto:hello@studioarch.com"
                className="text-xl font-bold hover:opacity-80 transition-opacity mt-2 text-[#5e4028]"
              >
                hello@studioarch.com
              </a>
              <span className="text-xs text-neutral-500 mt-1">Average response: 12 hours</span>
            </div>

            <div className="bg-[#5e4028] border border-[#5e4028] p-8 rounded-3xl text-center flex flex-col items-center gap-2 hover:bg-[#5e4028]/95 transition-all duration-300 shadow-md text-[#f7f4ef]">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#f7f4ef]/60">
                OFFICE LINE
              </span>
              <a
                href="tel:+1234567890"
                className="text-xl font-bold hover:opacity-80 transition-opacity mt-2 text-[#f7f4ef]"
              >
                +1 (234) 567-890
              </a>
              <span className="text-xs text-[#f7f4ef]/70 mt-1">Mon - Fri: 9:00 AM - 6:00 PM EST</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
