"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";
import { SplitTextReveal } from "./SplitTextReveal";

interface PortfolioSectionProps {
  onPageChange: (page: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onPageChange }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const portfolioShowcases = [
    {
      title: "VORTA LUXE APARTMENT",
      shortTitle: "Luxe Apartment",
      category: "Home Interiors",
      description: "A luxury high-rise apartment featuring bespoke marble finishes and organic wood accents.",
      image: "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/1_pmyms9.webp",
    },
    {
      title: "SKYLINE COMMERCIAL HEADQUARTERS",
      shortTitle: "Skyline Headquarters",
      category: "Office Interiors",
      description: "A modern commercial office focusing on ergonomics, collaborative zones, and industrial elements.",
      image: "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687221/sky1_ryybd2.webp",
    },
    {
      title: "VILLA OASIS SANCTUARY",
      shortTitle: "Villa Sanctuary",
      category: "Luxury Interiors",
      description: "A sprawling private estate combining Mediterranean architecture with ultra-modern layout.",
      image: "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa1_rzdaw7.webp",
    },
    {
      title: "URBAN PENTHOUSE ESCAPE",
      shortTitle: "Urban Penthouse",
      category: "Modern Living",
      description: "An open-concept penthouse with panoramic city views and bespoke minimalist design.",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "CHEVRON GOURMET KITCHEN",
      shortTitle: "Gourmet Kitchen",
      category: "Modular Kitchens",
      description: "State-of-the-art modular kitchen featuring built-in smart appliances and integrated storage.",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "ZEN MASTER BEDROOM",
      shortTitle: "Master Bedroom",
      category: "Bedroom Designs",
      description: "A tranquil bedroom sanctuary utilizing neutral tones, warm lighting, and textured linens.",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "THE COFFEESHOP HUB",
      shortTitle: "Commercial Hub",
      category: "Commercial Spaces",
      description: "A welcoming, aesthetic retail workspace designed for productivity and social interaction.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "ELITE RECEPTION LOUNGE",
      shortTitle: "Elite Lounge",
      category: "Custom Furniture",
      description: "A curated hotel reception lobby adorned with customized handcrafted furniture and warm ambiance.",
      image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=800&auto=format&fit=crop",
    },
  ];

  const activeProject = portfolioShowcases[activeIndex];

  const renderProjectButton = (project: typeof portfolioShowcases[0], index: number) => {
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
        <span className="font-extrabold text-sm md:text-base uppercase tracking-wider flex-grow leading-tight">
          {project.shortTitle}
        </span>
      </button>
    );
  };

  const renderMobileButton = (project: typeof portfolioShowcases[0], index: number) => {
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
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-455">
              PORTFOLIO SHOWCASE
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase text-[#5e4028] mt-2">
              <SplitTextReveal text="OUR" />{" "}
              <span className="text-stroke-brand inline-block">
                <SplitTextReveal text="PORTFOLIO" />
              </span>
            </h2>
            <p className="text-neutral-500 text-sm mt-3 leading-relaxed">
              Explore our completed residential, commercial, office, and luxury interior projects designed with creativity, elegance, and precision.
            </p>
          </div>
          <HoverButton
            text="View Full Portfolio"
            onClick={() => onPageChange("projects")}
            className="bg-white hover:text-neutral-500 shrink-0"
          />
        </div>

        {/* 1. Desktop Interactive Split-Panel Layout (>= lg) */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-stretch mt-10 min-h-[500px]">
          {/* Left Column: 01 to 04 */}
          <div className="col-span-3 flex flex-col justify-between gap-4">
            {portfolioShowcases.slice(0, 4).map((proj, idx) => renderProjectButton(proj, idx))}
          </div>

          {/* Central Image Showcase Panel */}
          <div className="col-span-6 relative rounded-3xl overflow-hidden border border-[#5e4028]/10 bg-neutral-100 shadow-xl group">
            <div
              onClick={() => onPageChange("projects")}
              className="w-full h-full relative cursor-pointer"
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
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                </motion.div>
              </AnimatePresence>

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

          {/* Right Column: 05 to 08 */}
          <div className="col-span-3 flex flex-col justify-between gap-4">
            {portfolioShowcases.slice(4, 8).map((proj, idx) => renderProjectButton(proj, idx + 4))}
          </div>
        </div>

        {/* 2. Mobile/Tablet Responsive Layout (< lg) */}
        <div className="flex lg:hidden flex-col gap-6 mt-6">
          {/* Grid of number buttons (above the image card) */}
          <div className="grid grid-cols-4 gap-3 max-w-md mx-auto w-full">
            {portfolioShowcases.map((proj, idx) => renderMobileButton(proj, idx))}
          </div>

          {/* Active Image Showcase Card */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#5e4028]/10 bg-neutral-100 shadow-md group">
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
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                </motion.div>
              </AnimatePresence>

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
