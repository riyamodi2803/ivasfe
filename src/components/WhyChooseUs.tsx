"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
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
    <section className="relative py-14">
      <GridLines theme="light" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16">
        
        {/* Centered Header Text */}
        <div className="flex flex-col lg:items-center text-start lg:text-center max-w-3xl mx-auto mb-14 gap-3.5">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400 font-mono">
            [ WHY CHOOSE US ]
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase leading-tight text-neutral-450">
            <SplitTextReveal text="Why Clients Trust" mode="letter-stagger" />{" "}
            <span className="text-stroke-brand inline-block">
              <SplitTextReveal text="IVAS INTERIORS" mode="letter-stagger" delay={0.15} />
            </span>
          </h2>
          <p className="text-neutral-700 text-sm md:text-base leading-relaxed max-w-5xl">
            We combine creative styling with precise planning and premium materials to build bespoke rooms that align perfectly with your daily routine and layout needs.
          </p>
        </div>

        {/* Left Image & Right Points */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left: Image */}
          <div className="lg:col-span-5 relative aspect-video lg:aspect-auto lg:min-h-full overflow-hidden border border-[#5e4028]/10 rounded-3xl w-full shadow-lg group cursor-pointer">
            <Image
              src="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa1_rzdaw7.webp"
              alt="Modern studio presentation"
              fill
              sizes="(max-width: 1024px) 100vw, 450px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            {/* Tic-Tac-Toe Grid Overlay on Hover */}
            <div className="absolute inset-0 pointer-events-none z-10 scale-150 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 ease-[0.25,1,0.5,1]">
              {/* Vertical Lines */}
              <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/45" />
              <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/45" />
              {/* Horizontal Lines */}
              <div className="absolute top-1/3 left-0 right-0 h-px bg-white/45" />
              <div className="absolute top-2/3 left-0 right-0 h-px bg-white/45" />
            </div>
          </div>

          {/* Right: Bullet Cards */}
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
