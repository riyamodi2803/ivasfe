"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GridLines } from "./GridLines";

export const Blogs: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Architecture Trends", "Project Spotlights", "Workplace Design"];

  const articles = [
    {
      title: "The Evolution of Minimalist Layouts in Tokyo Offices",
      category: "Workplace Design",
      date: "May 18, 2026",
      image: "/vorta_studios_1779281524283.png",
    },
    {
      title: "How Net-Zero Architecture is Redefining Suburban Living",
      category: "Architecture Trends",
      date: "May 12, 2026",
      image: "/minimalist_landscape_1779281601612.png",
    },
    {
      title: "Designing the Horizon Residence: A Case Study in Concrete",
      category: "Project Spotlights",
      date: "May 08, 2026",
      image: "/hero_bg_1779281491581.png",
    },
    {
      title: "Integrating Natural Light in Dense Urban Environments",
      category: "Architecture Trends",
      date: "April 29, 2026",
      image: "/bedroom_interior_1779281509422.png",
    },
    {
      title: "The Return of Brutalist Elements in Modern Civic Squares",
      category: "Architecture Trends",
      date: "April 22, 2026",
      image: "/concrete_stairs_1779281572692.png",
    },
    {
      title: "Collaborative Workspaces: Post-Pandemic Space Planning",
      category: "Workplace Design",
      date: "April 15, 2026",
      image: "/nova_workspace_1779281554645.png",
    },
  ];

  const filteredArticles =
    activeCategory === "All"
      ? articles
      : articles.filter((art) => art.category === activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-white font-sans overflow-hidden text-black"
    >
      {/* 1. HERO SECTION (DARK BACKGROUND) */}
      <section className="relative w-full h-[50vh] md:h-[70vh] flex flex-col justify-end p-6 md:p-16 bg-black text-white">
        {/* Background Grid Lines */}
        <GridLines theme="dark" />

        <div className="absolute inset-0 z-0">
          <Image
            src="/media__1779281237196.png"
            alt="Sunset stone villa background"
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
            OUR INSIGHTS
          </motion.span>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white"
          >
            INSIDE OUR LATEST <br />
            <span className="text-stroke">ARCHITECTURE TRENDS</span>
          </motion.h1>
        </div>
      </section>

      {/* 2. ARTICLES FEED SECTION (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black">
        {/* Background Grid Lines */}
        <GridLines theme="light" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16">
          {/* Category Pill Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-16 border-b border-neutral-100 pb-8">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full border transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-black text-white border-black"
                    : "bg-transparent text-neutral-500 border-neutral-200 hover:border-black hover:text-black"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Staggered Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-y-16">
            <AnimatePresence mode="popLayout">
              {filteredArticles.map((article, idx) => {
                // Staggered column offsets
                const isOffset = idx % 3 === 1;
                const isOffsetMore = idx % 3 === 2;

                return (
                  <motion.article
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    key={article.title}
                    className={`group flex flex-col gap-4 cursor-pointer ${
                      isOffset ? "lg:translate-y-8" : isOffsetMore ? "lg:translate-y-16" : ""
                    }`}
                  >
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-neutral-50 border border-neutral-100 shadow-sm">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100"
                      />
                      <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-all duration-300" />
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center text-[10px] tracking-widest font-bold uppercase text-neutral-400">
                        <span>{article.category}</span>
                        <span>{article.date}</span>
                      </div>
                      <h3 className="text-lg md:text-xl font-bold leading-snug tracking-tight text-black uppercase group-hover:text-neutral-500 transition-colors">
                        {article.title}
                      </h3>
                      <span className="flex items-center gap-1 text-[10px] font-bold tracking-widest uppercase text-neutral-600 group-hover:text-black transition-colors mt-1">
                        READ ARTICLE <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
          <div className="h-20" /> {/* Grid spacer to account for staggered cards */}
        </div>
      </section>
    </motion.div>
  );
};
