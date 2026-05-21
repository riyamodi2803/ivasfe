"use client";

import React from "react";
import { motion } from "framer-motion";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";

export const StyleGuide: React.FC = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-white font-sans overflow-hidden text-black pt-36 pb-24"
    >
      <GridLines theme="light" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-neutral-400">
            SYSTEM STYLE GUIDE
          </span>
          <h1 className="text-4xl md:text-6xl font-black uppercase mt-2 border-b border-neutral-200 pb-6">
            DESIGN ELEMENTS & TYPOGRAPHY
          </h1>
        </motion.div>

        {/* 1. TYPOGRAPHY BLOCK */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="flex flex-col gap-6"
        >
          <motion.h2 variants={fadeUp} className="text-xs font-bold tracking-[0.2em] uppercase text-neutral-400">
            01. TYPOGRAPHY SYSTEM
          </motion.h2>
          <div className="flex flex-col gap-8 border-t border-neutral-100 pt-6">
            <motion.div variants={fadeUp}>
              <span className="text-[10px] text-neutral-450 uppercase font-mono block mb-2">Heading 1</span>
              <h1 className="text-5xl md:text-7xl font-black uppercase leading-none">
                STUDIO ARCH DESIGN
              </h1>
            </motion.div>
            <motion.div variants={fadeUp}>
              <span className="text-[10px] text-neutral-455 uppercase font-mono block mb-2">Heading 1 Outlined</span>
              <h1 className="text-5xl md:text-7xl font-black uppercase leading-none text-stroke-black">
                OUTLINED DRAFTS
              </h1>
            </motion.div>
            <motion.div variants={fadeUp}>
              <span className="text-[10px] text-neutral-450 uppercase font-mono block mb-2">Heading 2</span>
              <h2 className="text-3xl md:text-5xl font-extrabold uppercase">
                TAILORED BLUEPRINT PROJECTS
              </h2>
            </motion.div>
            <motion.div variants={fadeUp}>
              <span className="text-[10px] text-neutral-450 uppercase font-mono block mb-2">Body Standard</span>
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed max-w-xl">
                We shape modern architectural structures that combine clean geometry with high-efficiency engineering layouts to guarantee user comfort.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* 2. BUTTONS BLOCK */}
        <div className="flex flex-col gap-6">
          <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-neutral-400">
            02. INTERACTIVE COMPONENT STATES
          </h2>
          <div className="flex flex-col gap-4 border-t border-neutral-100 pt-6">
            <span className="text-[10px] text-neutral-450 uppercase font-mono block">Hover Button Widget</span>
            <HoverButton text="Button Hover State" className="text-black" />
          </div>
        </div>

        {/* 3. COLOR PALETTE */}
        <div className="flex flex-col gap-6">
          <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-neutral-400">
            03. BRAND COLOR tokens
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-neutral-100 pt-6">
            <div className="flex flex-col gap-2">
              <div className="w-full h-16 bg-black rounded-xl border border-neutral-900" />
              <span className="text-xs font-bold">Black (#000000)</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="w-full h-16 bg-white rounded-xl border border-neutral-200" />
              <span className="text-xs font-bold">White (#FFFFFF)</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="w-full h-16 bg-neutral-100 rounded-xl border border-neutral-200" />
              <span className="text-xs font-bold">Grey-100 (#F5F5F5)</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="w-full h-16 bg-neutral-900 rounded-xl border border-neutral-800" />
              <span className="text-xs font-bold">Dark-900 (#171717)</span>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
};
