"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Check, ArrowLeft, ArrowRight, Star } from "lucide-react";
import { GridLines } from "./GridLines";

export const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Founder, Mitchell Retail Group",
      stars: 5,
      comment:
        "Studio Arch transformed our retail layout completely. Their layout optimization resulted in a 35% foot-traffic increase. Professionalism at its finest. Every detail was curated with visual precision.",
    },
    {
      name: "David Lin",
      role: "Principal Developer, Zenith Homes",
      stars: 5,
      comment:
        "We worked with them on the Nova Workspace complex. Their energy-efficient solar configurations and material specifications were key to our LEED Gold certification. An exceptional architecture partner.",
    },
    {
      name: "Amira El-Sayed",
      role: "Homeowner, Horizon Residence",
      stars: 5,
      comment:
        "My private residence feels like a work of art. The way they framed the natural lighting and connected the outdoor courtyard to the living room is magical. We are absolutely in love with the layout.",
    },
  ];

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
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
        {/* Background Grid Lines */}
        <GridLines theme="dark" />

        <div className="absolute inset-0 z-0">
          <Image
            src="/media__1779281231806.png"
            alt="Villa pool design background"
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
            TRANSPARENT RATES
          </motion.span>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white"
          >
            TAILORED PRICING, <br />
            <span className="text-stroke">THAT FIT&apos;S YOU</span>
          </motion.h1>
        </div>
      </section>

      {/* 2. PACKAGES SECTION (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black">
        {/* Background Grid Lines */}
        <GridLines theme="light" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 flex flex-col items-center">
          {/* Billing Switcher */}
          <div className="bg-neutral-100 border border-neutral-200 p-1.5 rounded-full flex items-center mb-16 relative w-64 justify-between">
            <button
              onClick={() => setBillingCycle("monthly")}
              className="relative z-10 w-1/2 text-xs font-semibold py-2 rounded-full uppercase tracking-wider transition-colors cursor-pointer"
              style={{ color: billingCycle === "monthly" ? "#FFF" : "#666" }}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className="relative z-10 w-1/2 text-xs font-semibold py-2 rounded-full uppercase tracking-wider transition-colors cursor-pointer"
              style={{ color: billingCycle === "yearly" ? "#FFF" : "#666" }}
            >
              Yearly
            </button>
            <motion.div
              layoutId="activeCycle"
              animate={{ x: billingCycle === "monthly" ? 0 : "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute left-1.5 top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-black rounded-full z-0"
            />
          </div>

          {/* Plan Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-4xl">
            {/* Card 1: Basic Plan (LIGHT CARD) */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-neutral-50 border border-neutral-200 rounded-3xl p-8 md:p-10 flex flex-col justify-between hover:border-neutral-400 transition-all duration-300 relative overflow-hidden"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] tracking-widest font-bold uppercase bg-white border border-neutral-200 px-3 py-1 rounded-full text-neutral-500">
                    ESSENTIALS
                  </span>
                  <span className="text-xs text-neutral-400 font-medium font-mono">BASIC PLAN</span>
                </div>
                <div className="mb-8">
                  <div className="flex items-baseline gap-1 text-black">
                    <span className="text-5xl font-black tracking-tighter">
                      ${billingCycle === "monthly" ? "349" : "279"}
                    </span>
                    <span className="text-neutral-500 text-sm">/month</span>
                  </div>
                  {billingCycle === "yearly" && (
                    <span className="text-[10px] text-green-600 font-bold uppercase tracking-wider mt-1 block">
                      Billed annually (Save 20%)
                    </span>
                  )}
                </div>

                <div className="border-t border-neutral-200 pt-8 flex flex-col gap-4">
                  {[
                    "Architectural Schematics",
                    "2D Drafting & Elevations",
                    "Site Planning Analysis",
                    "1 Revision Round",
                    "Standard Email Support",
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-neutral-700">
                      <Check className="w-4 h-4 text-black flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full mt-10 bg-white border border-neutral-200 hover:bg-black hover:text-white py-4 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer text-black">
                Get Started
              </button>
            </motion.div>

            {/* Card 2: Advance Plan (DARK CARD FOR CONTRAST) */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-neutral-950 border border-neutral-900 rounded-3xl p-8 md:p-10 flex flex-col justify-between hover:border-neutral-750 transition-all duration-300 relative overflow-hidden shadow-xl text-white"
            >
              {/* Tag */}
              <div className="absolute top-0 right-10 bg-white text-black text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-b-lg">
                POPULAR
              </div>

              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] tracking-widest font-bold uppercase bg-white/10 px-3 py-1 rounded-full text-white border border-white/10">
                    FULL SCALE
                  </span>
                  <span className="text-xs text-neutral-550 font-medium font-mono">ADVANCE PLAN</span>
                </div>
                <div className="mb-8">
                  <div className="flex items-baseline gap-1 text-white">
                    <span className="text-5xl font-black tracking-tighter">
                      ${billingCycle === "monthly" ? "559" : "449"}
                    </span>
                    <span className="text-neutral-500 text-sm">/month</span>
                  </div>
                  {billingCycle === "yearly" && (
                    <span className="text-[10px] text-green-500 font-bold uppercase tracking-wider mt-1 block">
                      Billed annually (Save 20%)
                    </span>
                  )}
                </div>

                <div className="border-t border-neutral-900 pt-8 flex flex-col gap-4">
                  {[
                    "Full 3D BIM Modeling",
                    "Photorealistic Renders (5 views)",
                    "Sustainable Energy Analysis",
                    "Unlimited Revision Rounds",
                    "Direct Developer Consultation",
                    "Interior Texture Selection",
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-neutral-200">
                      <Check className="w-4 h-4 text-white flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full mt-10 bg-white text-black hover:bg-neutral-200 py-4 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer">
                Get Started
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. TESTIMONIALS SECTION (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black border-t border-neutral-100">
        {/* Background Grid Lines */}
        <GridLines theme="light" />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center px-6">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400 mb-2">
            REVIEWS
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-center text-black mb-16">
            INSIGTS FROM OUR CLIENTS
          </h2>

          <div className="w-full relative min-h-[220px] flex flex-col items-center justify-center text-center px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center gap-6"
              >
                {/* Rating */}
                <div className="flex gap-1">
                  {[...Array(testimonials[activeTestimonial].stars)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-black text-black" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-lg md:text-2xl font-medium tracking-tight text-neutral-700 italic leading-relaxed max-w-2xl">
                  &ldquo;{testimonials[activeTestimonial].comment}&rdquo;
                </p>

                {/* Author Info */}
                <div className="flex flex-col items-center mt-2">
                  <span className="text-sm font-bold uppercase tracking-wider text-black">
                    {testimonials[activeTestimonial].name}
                  </span>
                  <span className="text-xs text-neutral-400 mt-0.5">
                    {testimonials[activeTestimonial].role}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controllers */}
          <div className="flex items-center gap-6 mt-12">
            <button
              onClick={handlePrevTestimonial}
              className="w-10 h-10 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer text-black"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs text-neutral-400 font-bold">
              0{activeTestimonial + 1} / 0{testimonials.length}
            </span>
            <button
              onClick={handleNextTestimonial}
              className="w-10 h-10 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer text-black"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
