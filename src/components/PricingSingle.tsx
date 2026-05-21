"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Check, ShieldAlert, Award, FileText } from "lucide-react";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";
import { useRouter } from "next/navigation";

export const PricingSingle: React.FC = () => {
  const router = useRouter();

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
            src="/media__1779281231806.png"
            alt="Pricing single banner"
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
            TIER DETAILS
          </motion.span>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white"
          >
            ESSENTIALS: <br />
            <span className="text-stroke">BASIC PLAN</span>
          </motion.h1>
        </div>
      </section>

      {/* 2. DESCRIPTION GRID (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Package Overview */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <motion.span variants={fadeUp} className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-400">
              PLAN OVERVIEW
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold uppercase leading-tight">
              DELIVERING CORE ARCHITECTURAL VALUATION
            </motion.h2>
            <motion.p variants={fadeUp} className="text-neutral-600 text-sm md:text-base leading-relaxed">
              The Essentials plan is optimized for developers and residential builders requiring primary drafts, architectural schematics, and site validation reports. We supply fully dimensioned CAD layouts, building elevations, and zoning assessments to verify full constructibility.
            </motion.p>

            <motion.div variants={fadeUp} className="border-t border-neutral-100 pt-8 flex flex-col gap-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-black">
                INCLUDED SPECIFICATIONS:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Architectural schematics drafting",
                  "2D Elevations & sectional cuts",
                  "Zoning restriction assessments",
                  "Site planning layouts",
                  "1 Revision cycle",
                  "Ready-to-print PDF exports",
                ].map((spec, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-neutral-700">
                    <Check className="w-4.5 h-4.5 text-black flex-shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Pricing Column Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-neutral-50 border border-neutral-200 p-8 rounded-3xl h-fit flex flex-col gap-6 shadow-sm"
          >
            <div>
              <span className="text-[10px] tracking-widest font-bold uppercase bg-white border border-neutral-200 px-3 py-1 rounded-full text-neutral-550">
                MONTHLY RATE
              </span>
              <div className="flex items-baseline gap-1 mt-4">
                <span className="text-5xl font-black tracking-tighter text-black">$349</span>
                <span className="text-neutral-550 text-sm">/mo</span>
              </div>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Standard commercial license applies. Includes email ticketing and file exports.
            </p>
            <div className="flex flex-col gap-3">
              <HoverButton
                text="Acquire Plan"
                onClick={() => router.push("/contact")}
                className="w-full text-black hover:text-neutral-500"
              />
            </div>
            <div className="border-t border-neutral-200 pt-4 flex flex-col gap-2 text-[10px] text-neutral-450 uppercase tracking-wider font-bold">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-3.5 h-3.5" /> Secure Checkout
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-3.5 h-3.5" /> Full SLA Guarantee
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-3.5 h-3.5" /> Cancel Anytime
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </motion.div>
  );
};
