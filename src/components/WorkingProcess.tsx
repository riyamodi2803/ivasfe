"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GridLines } from "./GridLines";
import { SplitTextReveal } from "./SplitTextReveal";

export const WorkingProcess: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  
  // Track vertical scroll progress of the container
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const [translationEnd, setTranslationEnd] = useState("-68%");

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setTranslationEnd("-85%"); // Mobile view
      } else if (w < 1024) {
        setTranslationEnd("-78%"); // Tablet view
      } else {
        setTranslationEnd("-68%"); // Laptop/PC view (remains unchanged)
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Map scroll progress to horizontal translation
  const x = useTransform(scrollYProgress, [0, 1], ["0%", translationEnd]);

  const processSteps = [
    {
      step: "01",
      title: "Consultation",
      desc: "We understand your requirements, lifestyle, budget, and vision.",
    },
    {
      step: "02",
      title: "Planning & Concept",
      desc: "Our designers create layout plans, mood boards, and design concepts.",
    },
    {
      step: "03",
      title: "3D Visualization",
      desc: "We present realistic 3D interior views for better understanding and visualization.",
    },
    {
      step: "04",
      title: "Material Selection",
      desc: "Careful selection of textures, colors, materials, lighting, and furniture.",
    },
    {
      step: "05",
      title: "Execution",
      desc: "Professional project execution with proper supervision and strict quality control.",
    },
    {
      step: "06",
      title: "Final Delivery",
      desc: "We hand over a beautifully finished space, ready for immediate use.",
    },
  ];

  return (
    <div ref={targetRef} className="relative h-[300vh] bg-[#f7f4ef]">
      {/* Background Grid Lines across the whole scroll height */}
      <GridLines theme="light" />

      {/* Sticky container that stays pinned on viewport */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        
        {/* Top Header Section */}
        <div className="w-full max-w-7xl mx-auto px-6 md:px-16 mb-12 relative z-10">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400 block">
            [ HOW WE WORK ]
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase mt-2 text-[#5e4028]">
            <SplitTextReveal text="OUR" mode="letter-stagger" />{" "}
            <span className="text-stroke-brand inline-block">
              <SplitTextReveal text="WORKING PROCESS" mode="letter-stagger" delay={0.1} />
            </span>
          </h2>
          <p className="text-neutral-700 text-xs md:text-sm mt-3.5 max-w-xl">
            Our systematic horizontal scroll flow details how we coordinate every phase of spatial design.
          </p>
        </div>

        {/* Horizontal Sliding Track */}
        <div className="relative flex items-center z-10">
          <motion.div style={{ x }} className="flex gap-8 pl-6 md:pl-16 pr-[20vw]">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="w-[300px] sm:w-[350px] md:w-[420px] shrink-0 bg-white border border-[#5e4028]/5 p-8 md:p-10 relative overflow-hidden group hover:border-[#5e4028]/25 hover:shadow-xl transition-all duration-500 rounded-3xl"
              >
                {/* Outlined Background Step Number */}
                <div className="absolute right-6 top-6 text-6xl md:text-7xl font-black text-neutral-100 select-none group-hover:text-[#5e4028]/5 transition-colors duration-500 font-mono">
                  {step.step}
                </div>

                <div className="flex flex-col gap-3 relative z-10 pt-4 md:pt-6">
                  <span className="text-xs font-mono font-bold text-neutral-450 tracking-wider">
                    PHASE {step.step}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold uppercase tracking-tight text-[#5e4028]">
                    {step.title}
                  </h3>
                  <p className="text-xs md:text-sm text-neutral-500 font-medium leading-relaxed mt-1">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scrolling Progress Indicator Line */}
        <div className="w-full max-w-7xl mx-auto px-6 md:px-16 mt-16 relative z-10">
          <div className="w-full bg-[#5e4028]/10 h-[2px] relative rounded-full">
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="absolute left-0 top-0 h-full bg-[#5e4028] origin-left w-full rounded-full"
            />
          </div>
          <div className="flex justify-between items-center text-[9px] text-neutral-400 font-mono tracking-widest mt-3.5">
            <span>INITIATION</span>
            <span>HANDOVER</span>
          </div>
        </div>

      </div>
    </div>
  );
};
