"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import Image from "next/image";
import { GridLines } from "./GridLines";

import { SplitTextReveal } from "./SplitTextReveal";

export const WhyChooseUs: React.FC = () => {
  const whyChooseUsItems = [
    "Creative & Customized Designs",
    "Modern Luxury Interior Concepts",
    "End-to-End Project Execution",
    "Space Optimization Expertise",
    "High-Quality Materials & Finishes",
    "On-Time Delivery",
    "Transparent Communication",
    "Budget-Friendly Solutions",
    "Experienced Design Team",
    "3D Visualization Before Execution",
  ];

  return (
    <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028]">
      <GridLines theme="light" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Header */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-450 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#5e4028]" /> WHY CHOOSE US
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase leading-tight text-[#5e4028]">
              <SplitTextReveal text="Why Clients Trust" className="block" />
              <span className="text-stroke-brand inline-block">
                <SplitTextReveal text="IVAS INTERIORS" />
              </span>
            </h2>
            <p className="text-neutral-550 text-sm md:text-base leading-relaxed mt-2 max-w-md">
              We combine creative styling with precise planning and premium materials to build bespoke rooms that align perfectly with your daily routine and layout needs.
            </p>
            <div className="relative aspect-video rounded-3xl overflow-hidden mt-6 border border-[#5e4028]/10 hidden lg:block">
              <Image
                src="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa1_rzdaw7.webp"
                alt="Modern studio presentation"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right bullet cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whyChooseUsItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="bg-white border border-[#5e4028]/5 p-5 rounded-2xl flex items-center gap-3.5 hover:border-[#5e4028]/30 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-8 h-8 rounded-full bg-[#5e4028]/5 group-hover:bg-[#5e4028] text-[#5e4028] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold tracking-tight text-[#5e4028]/90">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
