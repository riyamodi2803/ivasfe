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

      // 4. Curtain slides up (height 100vh → 0) with outExpo easing
      await containerControls.start({
        height: "0vh",
        transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
      });

      // 5. Done
      onComplete();
    };

    runSequence();
  }, [onComplete, overlayControls, containerControls]);

  return (
    <motion.div
      initial={{ height: "100vh" }}
      animate={containerControls}
      className="fixed inset-x-0 top-0 overflow-hidden"
      style={{
        zIndex: 2147483647, // Webflow uses max z-index
        originY: 0,
      }}
    >
      {/* Preloader Inner — black centered container */}
      <div
        className="flex flex-col items-center justify-center w-full"
        style={{
          backgroundColor: "#f7f4ef",
          minHeight: "100vh",
        }}
      >
        {/* Logo Wrapper — positioned relative for the overlay mask */}
        <div className="relative ">
          {/* The actual IVAS logo image */}
          <Image
            src="/ivas_loader.png"
            alt="IVAS"
            width={180}
            height={76}
            priority
            className="block h-[500px] w-auto object-contain "
          />

          {/* Overlay mask — same background color, starts at 100% width, shrinks to 0% */}
          <motion.div
            initial={{ width: "100%" }}
            animate={overlayControls}
            className="absolute inset-0"
            style={{
              backgroundColor: "#f7f4ef",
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
