"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Hero } from "./Hero/Hero";
import { HoverButton } from "./HoverButton";
import { SplitTextReveal } from "./SplitTextReveal";

interface HomeHeroProps {
  onPageChange: (page: string) => void;
}

const FEATURED_PROJECTS = [
  {
    title: "Private Villa",
    location: "Amipura, Mehsana",
    image:
      "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa1_rzdaw7.webp",
  },
  {
    title: "Dayasagar Aura",
    location: "Nikol, Ahmedabad",
    image:
      "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/1_pmyms9.webp",
  },
  {
    title: "Skyleaf",
    location: "Vaishnodevi, Ahmedabad",
    image:
      "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687221/sky1_ryybd2.webp",
  },
];

export const HomeHero: React.FC<HomeHeroProps> = ({ onPageChange }) => {
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProjectIndex((prev) => (prev + 1) % FEATURED_PROJECTS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <Hero
        backgroundImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390866/homehero_rjvfay.webp"
        imageAlt="Dusk Architecture Landscape"
        imageClassName="object-cover brightness-75 scale-105"
        subtitle="IVAS INTERIORS"
        titleNode={
          <span className="flex flex-col">
            <span className="block">
              <SplitTextReveal text="WE SHAPE" delay={0.1} />
            </span>
            <span className="text-stroke text-white font-normal italic block my-1">
              <SplitTextReveal text="SPACES" delay={0.25} />
            </span>
            <span className="block">
              <SplitTextReveal text="FOR TOMORROW" delay={0.4} />
            </span>
          </span>
        }
        rightNode={
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            onClick={() => onPageChange("projects")}
            className="bg-neutral-900/90 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-neutral-800/90 transition-all duration-300 w-full md:max-w-[280px] lg:max-w-sm relative overflow-hidden"
          >
            <div className="w-16 h-16 relative rounded-lg overflow-hidden shrink-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProjectIndex}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={FEATURED_PROJECTS[currentProjectIndex].image}
                    alt={`${FEATURED_PROJECTS[currentProjectIndex].title} Preview`}
                    fill
                    className="object-cover"
                    loading="lazy"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="grow flex flex-col justify-center min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProjectIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="min-w-0 flex flex-col justify-center"
                >
                  <span className="text-[10px] text-neutral-450 font-bold tracking-widest uppercase block">
                    FEATURED WORK
                  </span>
                  <h3 className="text-sm font-semibold mt-0.5 text-white truncate pr-2">
                    {FEATURED_PROJECTS[currentProjectIndex].title}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5 truncate pr-2">
                    {FEATURED_PROJECTS[currentProjectIndex].location}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors shrink-0">
              <ArrowRight className="w-4 h-4 transform -rotate-45" />
            </div>
          </motion.div>
        }
        bottomNode={
          <HoverButton
            text="Get Consultation"
            onClick={() => onPageChange("contact")}
            className="text-white border-white/20 hover:text-neutral-300"
          />
        }
      />
    </div>
  );
};
