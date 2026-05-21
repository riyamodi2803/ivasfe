"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";
import { useRouter } from "next/navigation";

export const ProjectSingle: React.FC = () => {
  const router = useRouter();

  const details = [
    { label: "LOCATION", val: "TOKYO, JAPAN" },
    { label: "SURFACE AREA", val: "1,200 SQM" },
    { label: "YEAR COMPLETED", val: "2025" },
    { label: "CLIENT", val: "VORTA STUDIOS INC" },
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
      <section className="relative w-full h-[60vh] md:h-[80vh] flex flex-col justify-end p-6 md:p-16 bg-black text-white">
        <GridLines theme="dark" />
        <div className="absolute inset-0 z-0">
          <Image
            src="/vorta_studios_1779281524283.png"
            alt="Vorta Studios Building Exterior Case Study"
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
            CASE STUDY SHOWCASE
          </motion.span>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white"
          >
            VORTA STUDIOS <br />
            <span className="text-stroke">HEADQUARTERS</span>
          </motion.h1>
        </div>
      </section>

      {/* 2. SPECS SUMMARY (WHITE BACKGROUND) */}
      <section className="relative py-16 bg-white text-black border-b border-neutral-100">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {details.map((det, i) => (
            <motion.div
              key={i}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col gap-1 border-l border-neutral-200 pl-6"
            >
              <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">
                {det.label}
              </span>
              <span className="text-sm md:text-base font-extrabold uppercase text-black font-sans">
                {det.val}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. CASE DETAILS (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black border-b border-neutral-100">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="flex flex-col gap-6"
          >
            <motion.span variants={fadeUp} className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-400">
              THE CHALLENGE
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold uppercase leading-tight">
              MINIMALISM MEETS HIGH-VOLUME DENSITY
            </motion.h2>
            <motion.p variants={fadeUp} className="text-neutral-600 text-sm md:text-base leading-relaxed">
              Vorta Studios required a workspace layout that housed over 150 team members while preserving the airy feeling of traditional Japanese design. The building context demanded strict acoustics segregation without constructing heavy solid walls.
            </motion.p>
            <motion.p variants={fadeUp} className="text-neutral-650 text-sm leading-relaxed">
              We addressed this by engineering movable glass partitions and installing acoustic fabric screens. We oriented desks to face central skylights, guaranteeing natural lighting across work hours.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-neutral-100 border border-neutral-200 shadow-xl shadow-black/5"
          >
            <Image
              src="/nova_workspace_1779281554645.png"
              alt="Workspace layout details"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 4. RESULTS SECTION (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-3xl mx-auto text-center px-6 flex flex-col items-center gap-6">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-400">
            PROJECT RESULTS
          </span>
          <h2 className="text-3xl font-extrabold uppercase leading-tight">
            A COHESIVE ARCHITECTURAL OUTCOME
          </h2>
          <p className="text-neutral-650 text-sm md:text-base leading-relaxed">
            The finished corporate office incorporates custom timber fittings, smart lighting, and energy-conscious heat pumps, reducing annual carbon emissions by 25% while increasing employee satisfaction metrics.
          </p>
          <HoverButton
            text="Return to Projects"
            onClick={() => router.push("/projects")}
            className="text-black hover:text-neutral-500 mt-6"
          />
        </div>
      </section>
    </motion.div>
  );
};
