"use client";

import React from "react";

export default function ContactPage() {
  return (
    <div className="bg-black text-white pt-36 pb-20 min-h-[60vh] flex flex-col justify-center items-center">
      <div className="max-w-3xl text-center px-6 py-12 flex flex-col gap-6">
        <span className="text-xs uppercase tracking-[0.3em] font-bold text-neutral-500">
          CONNECT WITH US
        </span>
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
          LET&apos;S SHAPE <br />
          YOUR SPACE
        </h1>
        <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto mt-4">
          Whether you want to start a new architectural design, remodel your workspace, or request an interior layout consultation, our principal leads are ready to collaborate. Please use the request form in the footer below, or reach out to us directly.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 w-full max-w-2xl mx-auto">
          <div className="bg-neutral-950 border border-neutral-900 p-8 rounded-2xl text-center flex flex-col items-center gap-2 hover:border-neutral-700 transition-all duration-300">
            <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500">
              PROJECT INQUIRIES
            </span>
            <a
              href="mailto:hello@studioarch.com"
              className="text-lg font-bold hover:text-neutral-400 transition-colors mt-2"
            >
              hello@studioarch.com
            </a>
            <span className="text-xs text-neutral-500 mt-1">Average response: 12 hours</span>
          </div>

          <div className="bg-neutral-950 border border-neutral-900 p-8 rounded-2xl text-center flex flex-col items-center gap-2 hover:border-neutral-700 transition-all duration-300">
            <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500">
              OFFICE LINE
            </span>
            <a
              href="tel:+1234567890"
              className="text-lg font-bold hover:text-neutral-400 transition-colors mt-2"
            >
              +1 (234) 567-890
            </a>
            <span className="text-xs text-neutral-500 mt-1">Mon - Fri: 9:00 AM - 6:00 PM EST</span>
          </div>
        </div>
      </div>
    </div>
  );
}
