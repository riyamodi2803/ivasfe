"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { GridLines } from "../GridLines";

interface HeroProps {
  backgroundImage: string;
  imageAlt: string;
  subtitle?: string;
  titleNode?: React.ReactNode;
  heightClass?: string; // defaults to "h-[60vh] md:h-[80vh]"
  imageClassName?: string; // defaults to "object-cover brightness-50"
  children?: React.ReactNode;
}

export const Hero: React.FC<HeroProps> = ({
  backgroundImage,
  imageAlt,
  subtitle,
  titleNode,
  heightClass = "h-screen",
  imageClassName = "object-cover brightness-50",
  children,
}) => {
  return (
    <section className={`relative w-full ${heightClass} flex flex-col justify-end p-6 md:p-16 bg-black text-white`}>
      {/* Background Grid Lines (Only Left & Right) */}
      <GridLines theme="dark" />

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt={imageAlt}
          fill
          priority
          className={imageClassName}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-5xl">
        {subtitle && (
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400 mb-2 block"
          >
            {subtitle}
          </motion.span>
        )}
        {titleNode && (
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white mb-2"
          >
            {titleNode}
          </motion.h1>
        )}
        {children}
      </div>
    </section>
  );
};
