"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GridLines } from "./GridLines";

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
      className="w-full bg-white font-sans overflow-hidden"
    >
      {/* 1. HERO SECTION (DARK BACKGROUND) */}
      <section className="relative w-full h-[50vh] md:h-[70vh] flex flex-col justify-end p-6 md:p-16 bg-black text-white">
        {/* Background Grid Lines */}
        <GridLines theme="dark" />

        <div className="absolute inset-0 z-0">
          <Image
            src="/concrete_stairs_1779281572692.png"
            alt="Concrete pavilion architectural stairs background"
            fill
            priority
            className="object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-5xl">
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400 mb-2 block"
          >
            OUR PORTFOLIO
          </motion.span>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white"
          >
            PROJECTS THAT SHOW <br />
            <span className="text-stroke">EXCELLENCE</span>
          </motion.h1>
        </div>
      </section>

      {/* 2. PROJECTS GRID (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black">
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
                  <div className="relative aspect-[4/3] md:aspect-[3/4] rounded-3xl overflow-hidden bg-neutral-50 border border-neutral-100 shadow-sm">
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
                      <span className="text-xs font-semibold tracking-wider bg-black text-white px-4 py-2 rounded-full flex items-center gap-1.5 uppercase">
                        VIEW CASE STUDY
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Text Info */}
                  <div className="flex justify-between items-start mt-2">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight uppercase text-black group-hover:text-neutral-500 transition-colors">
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
