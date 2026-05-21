"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Compass, CheckSquare, PencilRuler, Layers } from "lucide-react";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";
import { useRouter } from "next/navigation";

export const ServiceSingle: React.FC = () => {
  const router = useRouter();

  const milestones = [
    {
      phase: "PHASE 01",
      title: "PRELIMINARY STUDY",
      desc: "Comprehensive site layout analysis, structural restrictions studies, and design constraints outlines to build initial schematic models.",
    },
    {
      phase: "PHASE 02",
      title: "SCHEMATIC DESIGN",
      desc: "Translating initial concepts into detailed 2D architectural drafts, selecting textures, and building basic 3D walkthrough wireframes.",
    },
    {
      phase: "PHASE 03",
      title: "CONSTRUCTION DRAFTS",
      desc: "Generating final blueprinted working plans, mechanical layouts, material schedules, and contractor coordination specs.",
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
      <section className="relative w-full h-[50vh] md:h-[70vh] flex flex-col justify-end p-6 md:p-16 bg-black text-white">
        <GridLines theme="dark" />
        <div className="absolute inset-0 z-0">
          <Image
            src="/concrete_stairs_1779281572692.png"
            alt="Service single architectural concrete structure"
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
            SERVICE DETAILS
          </motion.span>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white"
          >
            ARCHITECTURAL <br />
            <span className="text-stroke">DESIGN SERVICES</span>
          </motion.h1>
        </div>
      </section>

      {/* 2. OVERVIEW (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black border-b border-neutral-100">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={container}
            className="flex flex-col gap-6"
          >
            <motion.span variants={fadeUp} className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-400">
              SERVICE SCOPE
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold uppercase leading-tight">
              SHAPING SPACE WITH PRECISION
            </motion.h2>
            <motion.p variants={fadeUp} className="text-neutral-600 text-sm md:text-base leading-relaxed">
              Our architectural design process is structured around client needs, environmental considerations, and building efficiency. We optimize each layout from concept blueprint to structural handover, guaranteeing premium aesthetics and strict engineering safety.
            </motion.p>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4 pt-4">
              {[
                { icon: <Compass className="w-5 h-5" />, label: "Site Inspection" },
                { icon: <PencilRuler className="w-5 h-5" />, label: "3D Rendering" },
                { icon: <Layers className="w-5 h-5" />, label: "Structural BIM" },
                { icon: <CheckSquare className="w-5 h-5" />, label: "Zoning Approvals" },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-sm text-neutral-700">
                  <div className="w-9 h-9 rounded-lg bg-neutral-55 flex items-center justify-center border border-neutral-200">
                    {item.icon}
                  </div>
                  <span className="font-semibold">{item.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-neutral-100 border border-neutral-200 shadow-xl shadow-black/5"
          >
            <Image
              src="/vorta_studios_1779281524283.png"
              alt="Design study schematic render"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 3. WORKFLOW TIMELINE (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black border-b border-neutral-100">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-400">
              DEVELOPMENT STEPS
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold uppercase mt-2">
              OUR PROJECT PIPELINE
            </h2>
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {milestones.map((mil, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="bg-neutral-55 border border-neutral-150 p-8 rounded-3xl flex flex-col gap-4 hover:border-neutral-350 transition-all duration-300 shadow-sm"
              >
                <span className="font-mono text-xs text-neutral-450 font-bold">{mil.phase}</span>
                <h3 className="text-lg font-bold uppercase tracking-tight text-black">{mil.title}</h3>
                <p className="text-neutral-600 text-xs md:text-sm leading-relaxed">{mil.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. CALL TO ACTION */}
      <section className="relative py-20 bg-white text-black text-center">
        <GridLines theme="light" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase">
            WANT TO REVIEW YOUR BLUEPRINT?
          </h2>
          <p className="text-neutral-500 text-xs md:text-sm max-w-md">
            Schedule a session with our drafting specialists to get a detailed breakdown of your site potential.
          </p>
          <HoverButton
            text="Get Consultation"
            onClick={() => router.push("/contact")}
            className="text-black hover:text-neutral-500 mt-2"
          />
        </div>
      </section>
    </motion.div>
  );
};
