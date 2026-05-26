"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { GridLines } from "./GridLines";
import { SplitTextReveal } from "./SplitTextReveal";

export const TestimonialsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const testimonials = [
    {
      title: "Amazing Design Experience",
      quote: "IVAS INTERIORS transformed our home beautifully. Their team understood our vision perfectly and delivered beyond expectations.",
      author: "Rahul & Sneha Sharma",
      role: "Residential Client",
    },
    {
      title: "Professional & Creative Team",
      quote: "The entire office interior project was handled professionally with modern and practical designs.",
      author: "Vikram Mehta",
      role: "Founder, TechSpace Solutions",
    },
    {
      title: "Excellent Quality",
      quote: "From planning to execution, everything was smooth and perfectly managed.",
      author: "Pooja Singhal",
      role: "Homeowner",
    },
  ];

  const handleScroll = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      const maxScroll = scrollWidth - clientWidth;
      setScrollProgress(maxScroll > 0 ? scrollLeft / maxScroll : 0);
    }
  };

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      el.addEventListener("scroll", handleScroll);
      handleScroll();
    }
    return () => {
      if (el) el.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const renderTestimonialCard = (test: typeof testimonials[0], idx: number, isSlider: boolean) => (
    <motion.div
      key={idx}
      initial={!isSlider ? { opacity: 0, y: 25 } : undefined}
      whileInView={!isSlider ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: idx * 0.1 }}
      className={`bg-white border border-[#5e4028]/5 p-8 rounded-3xl flex flex-col justify-between shadow-sm relative hover:shadow-md transition-all duration-300 ${
        isSlider ? "flex-shrink-0 w-full sm:w-[calc((100%-24px)/2)] snap-center" : ""
      }`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <Quote className="w-8 h-8 text-[#5e4028]/15" />
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-[#5e4028] text-[#5e4028]" />
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-extrabold uppercase text-[#5e4028] tracking-wider mb-2">
            &quot;{test.title}&quot;
          </h4>
          <p className="text-sm text-neutral-550 italic leading-relaxed">
            &quot;{test.quote}&quot;
          </p>
        </div>
      </div>

      <div className="border-t border-[#5e4028]/5 pt-4 mt-6">
        <span className="block text-sm font-bold text-[#5e4028]">
          {test.author}
        </span>
        <span className="text-[10px] text-neutral-455 uppercase font-mono font-bold tracking-wider">
          {test.role}
        </span>
      </div>
    </motion.div>
  );

  return (
    <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028] overflow-hidden">
      <GridLines theme="light" />
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16">
        {/* Section Header */}
        <div className="text-start lg:text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-455">
            CLIENT TESTIMONIALS
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase mt-2">
            <SplitTextReveal text="CLIENT" />{" "}
            <span className="text-stroke-brand inline-block">
              <SplitTextReveal text="REVIEWS" />
            </span>
          </h2>
          <p className="text-neutral-550 text-sm mt-3">
            Read how our principal designers deliver beautiful layouts and high-end coordination.
          </p>
        </div>

        {/* 1. Desktop Layout (Static Grid) */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {testimonials.map((test, idx) => renderTestimonialCard(test, idx, false))}
        </div>

        {/* 2. Mobile/Tablet Layout (Horizontal Snap Slider) */}
        <div className="relative lg:hidden">
          <div
            ref={containerRef}
            className="hide-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4"
            style={{ scrollBehavior: "smooth" }}
          >
            {testimonials.map((test, idx) => renderTestimonialCard(test, idx, true))}
          </div>

          {/* Slider Progress Bar */}
          <div className="w-24 h-[2px] bg-[#5e4028]/10 rounded-full relative overflow-hidden mt-6 mx-auto">
            <motion.div
              className="absolute top-0 left-0 h-full bg-[#5e4028] rounded-full"
              style={{ width: `${scrollProgress * 100}%` }}
              layout
            />
          </div>
        </div>
      </div>
    </section>
  );
};
