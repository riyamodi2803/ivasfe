"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";

import { SplitTextReveal } from "./SplitTextReveal";

interface AboutSnippetProps {
  onPageChange: (page: string) => void;
}

export const AboutSnippet: React.FC<AboutSnippetProps> = ({ onPageChange }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028]">
      <GridLines theme="light" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col gap-6"
        >
          <motion.span
            variants={itemVariants}
            className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400"
          >
            [ WHO WE ARE ]
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight uppercase text-[#5e4028]">
            <SplitTextReveal text="WE'VE CRAFTED OVER" className="block" />
            <span className="text-stroke-brand inline-block mr-2">
              <SplitTextReveal text="600+ UNIQUE" />
            </span>
            <SplitTextReveal text="DESIGNS" />
          </h2>
          <motion.p
            variants={itemVariants}
            className="text-neutral-600 text-base md:text-lg leading-relaxed max-w-xl"
          >
            We specialize in transforming ordinary spaces into inspiring environments that reflect personality, comfort, and elegance. From modern residential interiors to premium commercial projects, our team focuses on delivering aesthetic, practical, and high-quality interior solutions tailored to every client&apos;s vision.
            <br />
            <br />
            At IVAS INTERIORS, we believe interior design is not just about decoration—it is about creating experiences, improving lifestyles, and building spaces that truly feel meaningful.
          </motion.p>
          <motion.div variants={itemVariants}>
            <HoverButton
              text="Learn More"
              onClick={() => onPageChange("about")}
              className="bg-white"
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-4/3 md:aspect-4/3 overflow-hidden shadow-md border border-[#5e4028]/10 rounded-3xl"
        >
          <Image
            src="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/1_pmyms9.webp"
            alt="Architectural luxury living setup"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
          />
        </motion.div>
      </div>
    </section>
  );
};
