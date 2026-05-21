"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";
import { useRouter } from "next/navigation";

export const StoreProjects: React.FC = () => {
  const router = useRouter();

  const storeItems = [
    {
      title: "Commercial Layout Revit Pack",
      price: "$120",
      desc: "Standard BIM structure files, material definitions, and detail templates for retail spaces.",
      image: "/vorta_studios_1779281524283.png",
    },
    {
      title: "Residential CAD Drawings",
      price: "$85",
      desc: "Fully dimensioned structural 2D drafts, door schedules, and lighting elevations.",
      image: "/bedroom_interior_1779281509422.png",
    },
    {
      title: "Workspace Furniture Models",
      price: "$60",
      desc: "High-resolution 3D models of modern timber benches, partition screens, and chairs.",
      image: "/nova_workspace_1779281554645.png",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-white font-sans overflow-hidden text-black"
    >
      {/* 1. HERO SECTION (DARK BACKGROUND) */}
      <section className="relative w-full h-[50vh] md:h-[60vh] flex flex-col justify-end p-6 md:p-16 bg-black text-white">
        <GridLines theme="dark" />
        <div className="absolute inset-0 z-0">
          <Image
            src="/media__1779281229749.png"
            alt="Store projects assets background"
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
            className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-405 mb-2 block"
          >
            DIGITAL ASSETS
          </motion.span>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white"
          >
            PROJECT ARCHIVE <br />
            <span className="text-stroke">STORE TEMPLATES</span>
          </motion.h1>
        </div>
      </section>

      {/* 2. STORE GRID (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {storeItems.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="group bg-neutral-55 border border-neutral-150 rounded-3xl p-6 hover:border-black transition-all duration-300 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-250 mb-6 bg-white">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex justify-between items-baseline mb-3">
                    <h3 className="font-extrabold text-base uppercase tracking-tight text-black">
                      {item.title}
                    </h3>
                    <span className="font-mono text-base font-black text-black">{item.price}</span>
                  </div>
                  <p className="text-neutral-600 text-xs md:text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <HoverButton
                  text="Buy Template"
                  onClick={() => router.push("/contact")}
                  className="text-black hover:text-neutral-500"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};
