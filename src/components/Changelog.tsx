"use client";

import React from "react";
import { motion } from "framer-motion";
import { GridLines } from "./GridLines";

export const Changelog: React.FC = () => {
  const versions = [
    {
      version: "Ver 1.0",
      releaseDate: "Initial Release",
      details: [
        "Initial release of the IVAS Architecture & Design platform.",
        "Custom, high-end preloader transitions matching the cinematic Webflow design.",
        "Fully responsive typography, floating layout grids, and interactive slider modules.",
        "Modular structural architecture including custom routing pages, about us counters, and custom accordion services."
      ]
    }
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
            TEMPLATE UPDATES
          </span>
          <h1 className="text-4xl md:text-5xl font-black uppercase mt-2 border-b border-neutral-200 pb-6">
            CHANGE LOG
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
            <motion.div key={idx} variants={fadeUp} className="flex flex-col gap-4">
              <div className="flex justify-between items-baseline border-b border-neutral-100 pb-2">
                <h3 className="text-2xl font-black uppercase tracking-tight text-black">
                  {ver.version}
                </h3>
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  {ver.releaseDate}
                </span>
              </div>
              <ul className="list-disc list-inside flex flex-col gap-3 text-neutral-600 text-sm leading-relaxed max-w-2xl font-sans">
                {ver.details.map((detail, dIdx) => (
                  <li key={dIdx} className="pl-2 -indent-5 list-none flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-black rounded-full mt-1.5 shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};
