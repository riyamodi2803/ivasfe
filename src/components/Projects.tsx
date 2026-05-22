"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GridLines } from "./GridLines";
import { Hero } from "./Hero/Hero";

export const Projects: React.FC = () => {
  const projects = [
    {
      title: "VORTA STUDIOS",
      category: "INTERIOR ARCHITECTURE",
      location: "TOKYO, JP",
      image: "/vorta_studios_1779281524283.png",
    },
    {
      title: "NOVA DESIGN WORKSPACE",
      category: "WORKSPACE DEVELOPMENT",
      location: "ZURICH, CH",
      image: "/nova_workspace_1779281554645.png",
    },
    {
      title: "TERRA COURTYARD",
      category: "URBAN LANDSCAPE",
      location: "SEATTLE, US",
      image: "/minimalist_landscape_1779281601612.png",
    },
    {
      title: "LUMEN ATRIUM",
      category: "RESIDENTIAL INTERIOR",
      location: "MUNICH, DE",
      image: "/bedroom_interior_1779281509422.png",
    },
    {
      title: "STONEWAVE PAVILION",
      category: "CIVIC MONUMENT",
      location: "COPENHAGEN, DK",
      image: "/concrete_stairs_1779281572692.png",
    },
    {
      title: "VISTA ESCAPE",
      category: "ECOLOGICAL LODGE",
      location: "COLORADO, US",
      image: "/media__1779281227605.png",
    },
    {
      title: "HORIZON RESIDENCE",
      category: "LUXURY RESIDENCE",
      location: "LOS ANGELES, US",
      image: "/hero_bg_1779281491581.png",
    },
    {
      title: "NOVA WORKSPACE",
      category: "COMMERCIAL CENTRE",
      location: "AUSTIN, US",
      image: "/media__1779281229749.png",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-[#f7f4ef] font-sans overflow-hidden"
    >
      {/* 1. HERO SECTION (DARK BACKGROUND) */}
      <Hero
        backgroundImage="/concrete_stairs_1779281572692.png"
        imageAlt="Concrete pavilion architectural stairs background"
        subtitle="OUR PORTFOLIO"
        titleNode={
          <>
            PROJECTS THAT SHOW <br />
            <span className="text-stroke text-white font-normal italic">EXCELLENCE</span>
          </>
        }
        description="Browse our curated collection of architectural achievements, bespoke interior modules, and modern structural designs."
        rightNode={
          <div className="hidden md:flex flex-col items-end border-r border-white/20 pr-10 pb-4 h-[200px] justify-between relative">
            <span className="text-white text-[10px] uppercase tracking-widest font-mono">[WORKS]</span>
            <span className="text-white text-[10px] uppercase tracking-widest font-mono absolute bottom-0 right-8 translate-y-full -rotate-90 origin-bottom-right whitespace-nowrap">SCROLL DOWN</span>
          </div>
        }
      />


      {/* 2. PROJECTS GRID (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-[#f7f4ef] text-[#5e4028]">
        {/* Background Grid Lines */}
        <GridLines theme="light" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-x-12 md:gap-y-24">
            {projects.map((project, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ y: 80, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] as const }}
                  className={`group flex flex-col gap-4 cursor-pointer ${
                    !isEven ? "md:mt-24" : ""
                  }`}
                >
                  {/* Image Container with Custom Zoom and Overlay */}
                  <div className="relative aspect-4/3 md:aspect-3/4 rounded-3xl overflow-hidden bg-neutral-50 border border-neutral-100 shadow-sm">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-all duration-300" />

                    {/* Top Badge: Category */}
                    <div className="absolute top-6 left-6">
                      <span className="text-[10px] tracking-wider font-bold uppercase bg-white/90 backdrop-blur-sm border border-neutral-200 text-neutral-800 px-3 py-1.5 rounded-full">
                        {project.category}
                      </span>
                    </div>

                    {/* Bottom Info Overlay */}
                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="text-xs font-semibold tracking-wider bg-[#f7f4ef] text-[#5e4028] border border-[#5e4028]/10 hover:bg-[#5e4028] hover:text-[#f7f4ef] hover:border-[#5e4028] px-4 py-2 rounded-full flex items-center gap-1.5 uppercase transition-all duration-300">
                        VIEW CASE STUDY
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Text Info */}
                  <div className="flex justify-between items-start mt-2">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight uppercase text-[#5e4028] group-hover:text-[#5e4028]/80 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-neutral-500 font-medium mt-1">
                        {project.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-neutral-400 font-bold group-hover:text-black transition-colors">
                      (0{index + 1})
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
