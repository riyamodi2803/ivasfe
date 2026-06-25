"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";

export const ServicesSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const servicesList = [
    {
      title: "Residential Design",
      category: "Bespoke Living",
      focus: "BESPOKE",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Commercial Space",
      category: "Office & Retail",
      focus: "STRATEGIC",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Modular Kitchen",
      category: "Smart Cooking",
      focus: "PRECISION",
      image:
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Bedroom Design",
      category: "Suites & Textures",
      focus: "SERENE",
      image:
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Living Room",
      category: "Lounge & Comfort",
      focus: "CONTEMPORARY",
      image:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Office Solutions",
      category: "Workspaces",
      focus: "PRODUCTIVE",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Furniture Design",
      category: "Custom Woodwork",
      focus: "ARTISANAL",
      image:
        "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "3D Visualization",
      category: "Virtual Renders",
      focus: "HYPER-REAL",
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Turnkey Interiors",
      category: "Full Execution",
      focus: "END-TO-END",
      image:
        "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Renovation & Remodelling",
      category: "Makeovers",
      focus: "REIMAGINED",
      image:
        "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=600&auto=format&fit=crop",
    },
  ];

  const isAtStart = scrollProgress <= 0.02;
  const isAtEnd = scrollProgress >= 0.98;

  const handleScroll = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll > 0) {
        const rawProgress = scrollLeft / maxScroll;
        // Round up to 1 (100%) if close to the end (within 3%) to solve subpixel snapping issues on mobile
        setScrollProgress(rawProgress >= 0.97 ? 1 : rawProgress);
      } else {
        setScrollProgress(0);
      }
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

  const handleScrollClick = (direction: "prev" | "next") => {
    if (containerRef.current) {
      const cardEl = containerRef.current.querySelector(".service-card");
      const cardWidth = cardEl ? cardEl.clientWidth : 360;
      const gap = 24;
      const scrollAmount = cardWidth + gap;
      if (direction === "prev") {
        containerRef.current.scrollLeft -= scrollAmount;
      } else {
        containerRef.current.scrollLeft += scrollAmount;
      }
    }
  };

  return (
    <section id="services" className="relative py-14 bg-[#f7f4ef] text-[#5e4028] overflow-hidden">
      <GridLines theme="light" />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400 block mb-3">
              [ OUR SERVICE EXPERTISE ]
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-extrabold tracking-tight uppercase leading-[1.1] text-[#5e4028]">
              Where Design <br /> Meets Purpose.
            </h2>
          </div>

          <Link href="/contact" className="shrink-0 w-full sm:w-auto">
            <HoverButton
              text="Book a Consultation"
              className="w-full sm:w-auto"
            />
          </Link>
        </div>

        {/* Mobile/Tablet Navigation Controls (Above Slider) */}
        <div className="flex md:hidden items-center justify-end gap-3 mb-6">
          <button
            onClick={() => handleScrollClick("prev")}
            className={`w-10 h-10 rounded-full border border-[#5e4028]/15 bg-white text-[#5e4028] flex items-center justify-center transition-all duration-300 ${
              isAtStart ? "opacity-30 pointer-events-none" : "opacity-100"
            }`}
            aria-label="Previous service"
          >
            <ArrowRight className="w-5 h-5 rotate-180" />
          </button>
          <button
            onClick={() => handleScrollClick("next")}
            className={`w-10 h-10 rounded-full border border-[#5e4028]/15 bg-white text-[#5e4028] flex items-center justify-center transition-all duration-300 ${
              isAtEnd ? "opacity-30 pointer-events-none" : "opacity-100"
            }`}
            aria-label="Next service"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Slider Container with absolute floating buttons */}
        <div className="relative w-full">
          {/* Left Arrow Button (Desktop Only, Hides at start limit) */}
          <button
            onClick={() => handleScrollClick("prev")}
            className={`hidden md:flex absolute md:-left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/95 text-[#5e4028] border border-[#5e4028]/10 hover:bg-[#5e4028] hover:text-[#f7f4ef] hover:border-[#5e4028] items-center justify-center shadow-lg transition-all duration-300 cursor-pointer ${
              isAtStart ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
            aria-label="Previous service"
          >
            <ArrowRight className="w-5 h-5 rotate-180" />
          </button>

          {/* Horizontal Sliding Cards Container */}
          <div
            ref={containerRef}
            className="hide-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 cursor-grab active:cursor-grabbing px-2 md:px-0"
            style={{ scrollBehavior: "smooth" }}
          >
            {servicesList.map((srv, idx) => {
              const getServiceHref = (title: string) => {
                if (title === "Residential Design") return "/services/residential-design";
                if (title === "Commercial Space") return "/services/commercial-design";
                if (title === "Modular Kitchen") return "/services/modular-kitchen";
                if (title === "Bedroom Design") return "/services/bedroom-design";
                if (title === "Living Room") return "/services/living-room";
                if (title === "Office Solutions") return "/services/office-solutions";
                if (title === "Furniture Design") return "/services/furniture-design";
                if (title === "3D Visualization") return "/services/3d-visualization";
                if (title === "Turnkey Interiors") return "/services/turnkey-interiors";
                if (title === "Renovation & Remodelling") return "/services/renovation-remodelling";
                return "/#services";
              };
              return (
                <Link
                  key={idx}
                  href={getServiceHref(srv.title)}
                  className="service-card shrink-0 w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] aspect-3/4 snap-center block relative"
                >
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: idx * 0.05 }}
                    className="w-full h-full bg-neutral-100 border border-[#5e4028]/10 group cursor-pointer relative overflow-hidden rounded-3xl"
                  >
                    {/* Background Zoom Image */}
                    <Image
                      src={srv.image}
                      alt={srv.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Dark Vignette Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-500" />

                    {/* Hover Content Box (Same layout and design as screenshot) */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 transition-all duration-500 ease-out transform translate-y-0 opacity-100 lg:translate-y-[120%] lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      <div className="bg-white text-[#5e4028] border border-[#5e4028]/20 w-full overflow-hidden relative shadow-2xl rounded-2xl">
                        {/* Row 1: Subtitle/Category & Explore */}
                        <div className="flex border-b border-[#5e4028]/15">
                          <div className="grow p-3 font-semibold text-[10px] tracking-wider uppercase text-[#5e4028]/80 flex items-center">
                            {srv.category}
                          </div>
                          <div className="bg-[#5e4028] text-[#f7f4ef] px-4 py-3 font-bold uppercase tracking-widest text-[9px] flex items-center justify-center min-w-[75px] transition-colors duration-300 group-hover:bg-[#5e4028]/90">
                            Explore
                          </div>
                        </div>

                        {/* Row 2: Title & Focus Tag */}
                        <div className="flex justify-between items-center p-3 relative bg-white">
                          {/* Decorative Corner Squares */}
                          <div className="absolute top-1 right-1 w-1 h-1 bg-[#5e4028]/30 rounded-xs" />
                          <div className="absolute bottom-1 left-1 w-1 h-1 bg-[#5e4028]/30 rounded-xs" />

                          <span className="text-xs font-black uppercase tracking-tight text-[#5e4028]">
                            {srv.title}
                          </span>
                          <span className="text-[10px] font-bold tracking-wider text-[#5e4028]/50 uppercase">
                            {srv.focus}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* Right Arrow Button (Desktop Only, Hides at end limit) */}
          <button
            onClick={() => handleScrollClick("next")}
            className={`hidden md:flex absolute md:-right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/95 text-[#5e4028] border border-[#5e4028]/10 hover:bg-[#5e4028] hover:text-[#f7f4ef] hover:border-[#5e4028] items-center justify-center shadow-lg transition-all duration-300 cursor-pointer ${
              isAtEnd ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
            aria-label="Next service"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Scroll Progress Line */}
        <div className="w-full sm:max-w-md h-[2px] bg-[#5e4028]/10 rounded-full relative overflow-hidden mt-6">
          <motion.div
            className="absolute top-0 left-0 h-full bg-[#5e4028] rounded-full"
            style={{ width: `${scrollProgress * 100}%` }}
            layout
          />
        </div>
      </div>
    </section>
  );
};
