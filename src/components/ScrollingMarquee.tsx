"use client";

import React from "react";
import { GridLines } from "./GridLines";

export const ScrollingMarquee: React.FC = () => {
  return (
    <section className="relative bg-black text-white py-12 overflow-hidden border-t border-neutral-900">
      <GridLines theme="dark" />
      <div className="relative z-10 w-full flex items-center">
        <div className="animate-marquee whitespace-nowrap flex text-4xl md:text-6xl font-black uppercase tracking-tighter text-white/10 select-none">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="inline-block mx-4">
              IVAS <span className="text-stroke text-white/30 font-normal italic mx-2">CRAFTING</span> FUTURE SPACES •
            </span>
          ))}
          {[...Array(6)].map((_, i) => (
            <span key={i} className="inline-block mx-4">
              IVAS <span className="text-stroke text-white/30 font-normal italic mx-2">CRAFTING</span> FUTURE SPACES •
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
