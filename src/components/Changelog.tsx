"use client";

import React from "react";
import { motion } from "framer-motion";
import { GridLines } from "./GridLines";

export const Changelog: React.FC = () => {
  const versions = [
    {
      ver: "v1.0.0",
      date: "May 21, 2026",
      title: "INITIAL TEMPLATE RELEASE",
      updates: [
        "Pre-loader screen with progress percentage triggers",
        "Next.js App routing structure across all pages",
        "Glassmorphic floating navbar pill with morphing hamburger icon",
        "Outermost margin lines overlay integration",
        "Interactive hover-reveal accordion items inside Services page",
        "Featured project scale zoom animation link scroll effects",
        "Responsive grid layout columns scaling to tablet and mobile screens",
      ],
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
            TEMPLATE HISTORY
          </span>
          <h1 className="text-4xl md:text-5xl font-black uppercase mt-2 border-b border-neutral-200 pb-6">
            CHANGELOG VERsionING
          </h1>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={container}
          className="flex flex-col gap-12"
        >
          {versions.map((ver, idx) => (
            <motion.div key={idx} variants={fadeUp} className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex flex-col gap-1 border-l-2 border-black pl-4">
                <span className="text-xl font-black text-black font-mono">{ver.ver}</span>
                <span className="text-[10px] text-neutral-450 uppercase font-bold tracking-wider">
                  {ver.date}
                </span>
              </div>

              <div className="md:col-span-3 flex flex-col gap-4">
                <h3 className="text-lg font-bold uppercase tracking-tight text-black font-sans">
                  {ver.title}
                </h3>
                <ul className="flex flex-col gap-3 pl-4 list-disc text-sm text-neutral-650">
                  {ver.updates.map((upd, uIdx) => (
                    <li key={uIdx}>{upd}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};
