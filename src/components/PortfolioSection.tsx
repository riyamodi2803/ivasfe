"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";
import { SplitTextReveal } from "./SplitTextReveal";

interface PortfolioSectionProps {
  onPageChange: (page: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onPageChange,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const projectsList = [
    {
      title: "SKYLEAF",
      shortTitle: "Skyleaf",
      category: "Interior Architecture",
      description:
        "A premium residential project featuring bespoke design and luxury accents in Vaishnodevi, Ahmedabad.",
      image:
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687221/sky1_ryybd2.webp",
    },
    {
      title: "DAYASAGAR AURA",
      shortTitle: "Dayasagar Aura",
      category: "Interior Architecture",
      description:
        "A modern commercial and residential project located at Nikol, Ahmedabad, displaying elegant spaces.",
      image:
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/1_pmyms9.webp",
    },
    {
      title: "PRIVATE VILLA",
      shortTitle: "Private Villa",
      category: "Interior Architecture",
      description:
        "A private luxurious villa with clean lines, high-end Vastu-inspired layouts, and modern architecture.",
      image:
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa1_rzdaw7.webp",
    },
  ];

  const activeProject = projectsList[activeIndex];

  const renderProjectButton = (
    project: (typeof projectsList)[0],
    index: number,
  ) => {
    const isActive = activeIndex === index;
    const numStr = String(index + 1).padStart(2, "0");
    return (
      <button
        key={index}
        onClick={() => setActiveIndex(index)}
        className={`w-full text-left py-7 px-8 rounded-2xl border transition-all duration-300 flex items-center gap-6 cursor-pointer hover:scale-[1.02] ${
          isActive
            ? "bg-[#5e4028] border-[#5e4028] text-[#f7f4ef] shadow-xl translate-x-1"
            : "bg-white border-[#5e4028]/10 text-[#5e4028] hover:border-[#5e4028]/35 hover:shadow-md"
        }`}
      >
        <span
          className={`text-xl md:text-2xl font-black tracking-tight ${
            isActive ? "text-[#f7f4ef]/60" : "text-[#5e4028]/20"
          }`}
        >
          {numStr}
        </span>
        <span className="font-extrabold text-sm md:text-base uppercase tracking-wider grow leading-tight">
          {project.shortTitle}
        </span>
      </button>
    );
  };

  const renderMobileButton = (
    project: (typeof projectsList)[0],
    index: number,
  ) => {
    const isActive = activeIndex === index;
    const numStr = String(index + 1).padStart(2, "0");
    return (
      <button
        key={index}
        onClick={() => setActiveIndex(index)}
        className={`aspect-square rounded-2xl border transition-all duration-300 flex items-center justify-center cursor-pointer shadow-xs ${
          isActive
            ? "bg-[#5e4028] border-[#5e4028] text-[#f7f4ef] shadow-md scale-105"
            : "bg-white border-[#5e4028]/10 text-[#5e4028]/70 hover:border-[#5e4028]/35 hover:bg-neutral-50"
        }`}
      >
        <span className="text-lg sm:text-xl font-extrabold tracking-tight">
          {numStr}
        </span>
      </button>
    );
  };

  return (
    <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028] overflow-hidden">
      <GridLines theme="light" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400">
              [ PROJECTS SHOWCASE ]
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase text-[#5e4028] mt-2 leading-none">
              <SplitTextReveal text="OUR" mode="letter-stagger" />{" "}
              <span className="inline-block">
                <SplitTextReveal
                  text="PROJECTS"
                  mode="letter-stagger"
                  delay={0.1}
                />
              </span>
            </h2>
            <p className="text-neutral-700 text-sm mt-3 leading-relaxed">
              Explore our architectural masterpieces and luxury residential
              spaces designed with creativity, elegance, and precision.
            </p>
          </div>
          <HoverButton
            text="View All Projects"
            onClick={() => onPageChange("projects")}
            className="bg-white hover:text-neutral-500 shrink-0"
          />
        </div>

        {/* 1. Desktop Interactive Split-Panel Layout (>= lg) */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-stretch mt-10 min-h-[420px]">
          {/* Left Column: Vertical stack of the 3 project buttons */}
          <div className="col-span-4 flex flex-col justify-center gap-5">
            {projectsList.map((proj, idx) => renderProjectButton(proj, idx))}
          </div>

          {/* Right Showcase Panel (Takes larger portion now) */}
          <div className="col-span-8 relative rounded-3xl overflow-hidden border border-[#5e4028]/10 bg-neutral-100 shadow-xl group">
            <div
              onClick={() => onPageChange("projects")}
              className="w-full h-full relative cursor-pointer min-h-[420px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={activeProject.image}
                    alt={activeProject.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 800px"
                    priority
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Tic-Tac-Toe Grid Overlay on Hover */}
              <div className="absolute inset-0 pointer-events-none z-20 scale-150 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 ease-[0.25,1,0.5,1]">
                {/* Vertical Lines */}
                <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/45" />
                <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/45" />
                {/* Horizontal Lines */}
                <div className="absolute top-1/3 left-0 right-0 h-px bg-white/45" />
                <div className="absolute top-2/3 left-0 right-0 h-px bg-white/45" />
              </div>

              {/* Text overlays inside the image */}
              <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end z-10 select-none">
                <motion.span
                  key={`cat-${activeIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs uppercase tracking-[0.2em] font-extrabold text-white/60 mb-2"
                >
                  {activeProject.category}
                </motion.span>
                <motion.h3
                  key={`title-${activeIndex}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 }}
                  className="text-xl md:text-2xl font-black uppercase text-[#f7f4ef] tracking-tight"
                >
                  {activeProject.title}
                </motion.h3>
                <motion.p
                  key={`desc-${activeIndex}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16 }}
                  className="text-white/80 text-xs md:text-sm mt-3 font-medium leading-relaxed max-w-xl"
                >
                  {activeProject.description}
                </motion.p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Mobile/Tablet Responsive Layout (< lg) */}
        <div className="flex lg:hidden flex-col gap-6 mt-6">
          {/* Grid of number buttons (above the image card) */}
          <div className="grid grid-cols-3 gap-3 max-w-[280px] mx-auto w-full">
            {projectsList.map((proj, idx) => renderMobileButton(proj, idx))}
          </div>

          {/* Active Image Showcase Card */}
          <div className="relative aspect-4/3 rounded-3xl overflow-hidden border border-[#5e4028]/10 bg-neutral-100 shadow-md group">
            <div
              onClick={() => onPageChange("projects")}
              className="w-full h-full relative cursor-pointer"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={activeProject.image}
                    alt={activeProject.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 450px"
                    className="object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Tic-Tac-Toe Grid Overlay on Hover */}
              <div className="absolute inset-0 pointer-events-none z-20 scale-150 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 ease-[0.25,1,0.5,1]">
                {/* Vertical Lines */}
                <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/45" />
                <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/45" />
                {/* Horizontal Lines */}
                <div className="absolute top-1/3 left-0 right-0 h-px bg-white/45" />
                <div className="absolute top-2/3 left-0 right-0 h-px bg-white/45" />
              </div>

              {/* Text Overlays */}
              <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end z-10">
                <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-white/60 mb-1">
                  {activeProject.category}
                </span>
                <h3 className="text-base font-black uppercase text-[#f7f4ef] tracking-tight">
                  {activeProject.title}
                </h3>
                <p className="text-white/70 text-[11px] mt-1.5 leading-relaxed">
                  {activeProject.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
