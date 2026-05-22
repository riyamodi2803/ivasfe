"use client";

import React from "react";
import { motion } from "framer-motion";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";
import { useRouter } from "next/navigation";

export const NotFound: React.FC = () => {
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-[#f7f4ef] font-sans overflow-hidden text-black pt-36 pb-24 min-h-[75vh] flex items-center justify-center text-center"
    >
      <GridLines theme="light" />

      <div className="relative z-10 max-w-lg mx-auto px-6 flex flex-col items-center gap-6">
        <span className="text-xs uppercase tracking-[0.3em] font-bold text-neutral-400">
          ERROR CODE 404
        </span>
        <h1 className="text-5xl md:text-7xl font-black uppercase text-stroke-brand text-[#5e4028] leading-none">
          PAGE NOT FOUND
        </h1>
        <p className="text-neutral-500 text-xs md:text-sm max-w-sm leading-relaxed mt-2">
          The structural drawing or page path you requested has either been moved, deleted, or does not exist.
        </p>
        <HoverButton
          text="Back to Home"
          onClick={() => router.push("/")}
          className="text-black hover:text-neutral-500 mt-4"
        />
      </div>
    </motion.div>
  );
};
