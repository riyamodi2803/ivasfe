"use client";

import React from "react";
import { motion } from "framer-motion";
import { GridLines } from "./GridLines";

export const License: React.FC = () => {
  const sections = [
    {
      title: "PHOTOGRAPHY & IMAGES",
      desc: "All spatial photography and building drafts used throughout this project template are licensed under Creative Commons Zero (CC0) or sourced from Unsplash assets under standard commercial usage terms.",
    },
    {
      title: "TYPOGRAPHY SYSTEM",
      desc: "The Geist Sans and Geist Mono font families are distributed under the SIL Open Font License (OFL) v1.1. They are free to modify, integrate, and distribute for commercial purposes.",
    },
    {
      title: "VECTOR ICONS",
      desc: "All UI control icons are supplied by the Lucide package, licensed under the MIT Open Source license parameters, permitting integration across private and corporate commercial platforms.",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-white font-sans overflow-hidden text-black pt-36 pb-24 min-h-[75vh]"
    >
      <GridLines theme="light" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 flex flex-col gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-neutral-400">
            LEGAL RIGHTS
          </span>
          <h1 className="text-4xl md:text-5xl font-black uppercase mt-2 border-b border-neutral-200 pb-6">
            LICENSES & RIGHTS
          </h1>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={container}
          className="flex flex-col gap-10"
        >
          {sections.map((sec, idx) => (
            <motion.div key={idx} variants={fadeUp} className="flex flex-col gap-3">
              <h3 className="text-lg font-bold uppercase tracking-tight text-black font-sans">
                {sec.title}
              </h3>
              <p className="text-neutral-600 text-sm leading-relaxed max-w-2xl font-sans">
                {sec.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};
