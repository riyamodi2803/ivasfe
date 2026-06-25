"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

type AnimationMode = "word-slide" | "letter-stagger" | "blur-up";

interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  once?: boolean;
  mode?: AnimationMode;
  stagger?: number;
}

export const SplitTextReveal: React.FC<SplitTextRevealProps> = ({
  text,
  className = "",
  delay = 0,
  once = true,
  mode = "word-slide",
  stagger,
}) => {

  /* ─── WORD-SLIDE (default, existing) ─── */
  if (mode === "word-slide") {
    const words = text.split(" ");
    const containerVariants: Variants = {
      hidden: {},
      visible: {
        transition: { staggerChildren: stagger ?? 0.06, delayChildren: delay },
      },
    };
    const wordVariants: Variants = {
      hidden: { y: "105%", opacity: 0 },
      visible: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.75, ease: [0.215, 0.61, 0.355, 1] },
      },
    };
    return (
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-40px" }}
        className={`inline ${className}`}
      >
        {words.map((word, idx) => (
          <span
            key={idx}
            className="inline-block overflow-hidden mr-[0.07em] py-[0.05em] my-[-0.05em]"
          >
            <motion.span variants={wordVariants} className="inline-block pr-[0.15em]">
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    );
  }

  /* ─── LETTER-STAGGER (per-char skew + scale) ─── */
  if (mode === "letter-stagger") {
    const words = text.split(" ");
    const containerVariants: Variants = {
      hidden: {},
      visible: {
        transition: {
          staggerChildren: stagger ?? 0.03,
          delayChildren: delay,
        },
      },
    };
    const letterVariants: Variants = {
      hidden: { y: "60%", opacity: 0, skewY: 8, scale: 0.9 },
      visible: {
        y: 0,
        opacity: 1,
        skewY: 0,
        scale: 1,
        transition: { duration: 0.55, ease: [0.215, 0.61, 0.355, 1] },
      },
    };
    return (
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-40px" }}
        className={`inline ${className}`}
        aria-label={text}
      >
        {words.map((word, wordIdx) => (
          <span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.22em]">
            {word.split("").map((char, charIdx) => (
              <span key={charIdx} className="inline-block overflow-hidden">
                <motion.span
                  variants={letterVariants}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              </span>
            ))}
          </span>
        ))}
      </motion.span>
    );
  }

  /* ─── BLUR-UP (gaussian blur fade-in per word) ─── */
  if (mode === "blur-up") {
    const words = text.split(" ");
    const containerVariants: Variants = {
      hidden: {},
      visible: {
        transition: {
          staggerChildren: stagger ?? 0.07,
          delayChildren: delay,
        },
      },
    };
    const wordVariants: Variants = {
      hidden: { opacity: 0, y: 18, filter: "blur(10px)" },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
      },
    };
    return (
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-40px" }}
        className={`inline ${className}`}
      >
        {words.map((word, idx) => (
          <motion.span
            key={idx}
            variants={wordVariants}
            className="inline-block mr-[0.22em]"
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    );
  }

  return null;
};
