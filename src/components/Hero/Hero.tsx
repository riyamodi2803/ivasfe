"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { GridLines } from "../GridLines";

interface HeroProps {
  backgroundImage: string;
  imageAlt: string;
  subtitle?: React.ReactNode;
  titleNode?: React.ReactNode;
  description?: React.ReactNode;
  heightClass?: string;
  imageClassName?: string;
  rightNode?: React.ReactNode;
  bottomNode?: React.ReactNode;
  children?: React.ReactNode;
}

export const Hero: React.FC<HeroProps> = ({
  backgroundImage,
  imageAlt,
  subtitle,
  titleNode,
  description,
  rightNode,
  bottomNode,
  heightClass = "min-h-screen",
  imageClassName = "object-cover brightness-50",
  children,
}) => {
  return (
    <section className={`relative w-full ${heightClass} flex flex-col justify-end bg-black text-white overflow-hidden`}>
      {/* Background Grid Lines */}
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

      {/* Hero Content Grid (About style layout) */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-20 md:pt-32 pb-8 md:pb-16 h-full flex flex-col justify-end mt-16 md:mt-0">
        {titleNode ? (
          <div className="w-full flex flex-col">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/20 pb-6 md:pb-12 gap-6 md:gap-8 w-full">
              <div className="flex-1 max-w-4xl border-l border-white/20 pl-4 md:pl-10 relative">
                {subtitle && (
                  <motion.span
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-xs uppercase tracking-[0.3em] font-semibold text-white/50 mb-4 block"
                  >
                    {subtitle}
                  </motion.span>
                )}
                <motion.h1
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="text-[34px] sm:text-5xl md:text-6xl lg:text-[85px] font-black uppercase tracking-tighter leading-[0.9] text-white"
                >
                  {titleNode}
                </motion.h1>
                {description && (
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-white/80 text-lg md:text-2xl mt-8 max-w-2xl leading-relaxed"
                  >
                    {description}
                  </motion.p>
                )}
              </div>
              {rightNode && (
                <div className="shrink-0 relative z-20 w-full md:w-auto">
                  {rightNode}
                </div>
              )}
            </div>
            {bottomNode && (
              <div className="pt-8 md:pl-10">
                {bottomNode}
              </div>
            )}
            {children}
          </div>
        ) : (
          children
        )}
      </div>
    </section>
  );
};
