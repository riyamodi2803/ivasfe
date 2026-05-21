"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-black p-10 font-sans text-white"
    >
      <div className="flex justify-between items-start w-full">
        <span className="text-sm tracking-[0.2em] font-medium text-neutral-400">
          STUDIO.ARCH © 2026
        </span>
        <span className="text-sm tracking-[0.2em] font-medium text-neutral-400">
          CRAFTING FUTURE
        </span>
      </div>

      <div className="flex flex-col items-start">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-2">
          CREATING SPACES
        </h1>
        <div className="w-full h-[1px] bg-neutral-800 my-4 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-white"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut" }}
          />
        </div>
        <div className="flex justify-between items-center w-full">
          <span className="text-xs tracking-wider text-neutral-500">
            LOADING PLATFORM...
          </span>
          <span className="text-5xl md:text-7xl font-light font-mono">
            {progress}%
          </span>
        </div>
      </div>
    </motion.div>
  );
};
