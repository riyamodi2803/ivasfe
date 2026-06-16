"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Hero } from "./Hero/Hero";
import { HoverButton } from "./HoverButton";
import { SplitTextReveal } from "./SplitTextReveal";


interface TrailImage {
  id: number;
  x: number;
  y: number;
  src: string;
  rotation: number;
}

interface HomeHeroProps {
  onPageChange: (page: string) => void;
}

const TRAIL_IMAGES = [
  "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/1_pmyms9.webp",
  "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687221/sky1_ryybd2.webp",
  "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa1_rzdaw7.webp",
  "/bedroom_interior_1779281509422.png",
  "/vorta_studios_1779281524283.png",
  "/nova_workspace_1779281554645.png",
];

export const HomeHero: React.FC<HomeHeroProps> = ({ onPageChange }) => {
  const [trail, setTrail] = useState<TrailImage[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPos = useRef({ x: 0, y: 0 });
  const imageIndex = useRef(0);
  const nextId = useRef(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const distance = Math.hypot(clientX - lastPos.current.x, clientY - lastPos.current.y);

    // Only spawn a new image if moved beyond threshold (75px)
    if (distance > 75) {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const relativeX = clientX - rect.left;
      const relativeY = clientY - rect.top;

      const src = TRAIL_IMAGES[imageIndex.current % TRAIL_IMAGES.length];
      const rotation = Math.random() * 24 - 12; // random tilt

      const newItem: TrailImage = {
        id: nextId.current++,
        x: relativeX,
        y: relativeY,
        src,
        rotation,
      };

      setTrail((prev) => [...prev, newItem]);
      lastPos.current = { x: clientX, y: clientY };
      imageIndex.current++;

      // Automatically fade out and remove after 1000ms
      setTimeout(() => {
        setTrail((prev) => prev.filter((item) => item.id !== newItem.id));
      }, 1000);
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-full overflow-hidden"
    >
      <Hero
        backgroundImage="/hero_bg_1779281491581.png"
        imageAlt="Dusk Architecture Landscape"
        imageClassName="object-cover brightness-75 scale-105"
        subtitle="IVAS INTERIORS"
        titleNode={
          <span className="flex flex-col">
            <span className="block"><SplitTextReveal text="WE SHAPE" delay={0.1} /></span>
            <span className="text-stroke text-white font-normal italic block my-1">
              <SplitTextReveal text="SPACES" delay={0.25} />
            </span>
            <span className="block"><SplitTextReveal text="FOR TOMORROW" delay={0.4} /></span>
          </span>
        }
        rightNode={
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            onClick={() => onPageChange("projects")}
            className="bg-neutral-900/90 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-neutral-800/90 transition-all duration-300 w-full max-w-sm"
          >
            <div className="w-16 h-16 relative rounded-lg overflow-hidden shrink-0">
              <Image
                src="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa1_rzdaw7.webp"
                alt="Villa Oasis Sanctuary Preview"
                fill
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="grow">
              <span className="text-[10px] text-neutral-450 font-bold tracking-widest uppercase">
                FEATURED WORK
              </span>
              <h3 className="text-sm font-semibold mt-0.5 text-white">Villa Oasis Sanctuary</h3>
              <p className="text-xs text-neutral-400 mt-0.5">Modernist Retreat, LA</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <ArrowRight className="w-4 h-4 text-white hover:text-black transform -rotate-45" />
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
      >
        {/* Floating image trail elements */}
        <AnimatePresence>
          {trail.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.6, rotate: item.rotation }}
              animate={{ opacity: 0.85, scale: 1, rotate: item.rotation }}
              exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.4 } }}
              transition={{ type: "spring", stiffness: 150, damping: 15 }}
              style={{
                position: "absolute",
                left: item.x - 110, // center horizontally on cursor (half of 220px)
                top: item.y - 82,   // center vertically on cursor (half of 165px)
                width: 220,
                height: 165,
                pointerEvents: "none",
                zIndex: 5,
              }}
              className="rounded-2xl overflow-hidden shadow-2xl border border-white/20"
            >
              <Image
                src={item.src}
                alt="Interior design preview snippet"
                fill
                className="object-cover"
                sizes="220px"
                loading="lazy"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </Hero>
    </div>
  );
};
