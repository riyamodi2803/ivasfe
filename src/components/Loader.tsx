"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, useAnimationControls } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const overlayControls = useAnimationControls();
  const containerControls = useAnimationControls();

  useEffect(() => {
    const runSequence = async () => {
      // 1. Brief pause to let the page settle
      await new Promise((resolve) => setTimeout(resolve, 400));

      // 2. Reveal the logo — overlay slides from right-to-left (width 100% → 0%)
      await overlayControls.start({
        width: "0%",
        transition: { duration: 1.0, ease: "easeInOut" },
      });

      // 3. Hold the revealed logo for a beat
      await new Promise((resolve) => setTimeout(resolve, 500));

      // 4. Curtain fades out (opacity 1 → 0)
      await containerControls.start({
        opacity: 0,
        transition: { duration: 1.0, ease: "easeInOut" },
      });

      // 5. Done
      onComplete();
    };

    runSequence();
  }, [onComplete, overlayControls, containerControls]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={containerControls}
      className="fixed inset-0 overflow-hidden"
      style={{
        zIndex: 2147483647, // Webflow uses max z-index
      }}
    >
      {/* Preloader Inner — centered container */}
      <div
        className="flex flex-col items-center justify-center w-full"
        style={{
          backgroundColor: "#f2f2f2",
          minHeight: "100vh",
        }}
      >
        {/* Logo Wrapper — positioned relative for the overlay mask */}
        <div className="relative ">
          {/* The actual IVAS logo image */}
          <Image
            src="/ivasloader.png"
            alt="IVAS"
            width={180}
            height={76}
            priority
            className="block h-[300px] w-auto object-contain "
          />

          {/* Overlay mask — same background color, starts at 100% width, shrinks to 0% */}
          <motion.div
            initial={{ width: "100%" }}
            animate={overlayControls}
            className="absolute inset-0"
            style={{
              backgroundColor: "#f2f2f2",
              // opacity: 0.95,
              marginLeft: "auto",
              originX: 1,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};
