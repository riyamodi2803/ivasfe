"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { GridLines } from "./GridLines";
import { Hero } from "./Hero/Hero";
import { HoverButton } from "./HoverButton";
import { SectionDivider } from "./SectionDivider";
import { SplitTextReveal } from "./SplitTextReveal";

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface FeatureSection {
  category?: string;
  items: string[];
}

export interface ServiceTemplateProps {
  bgImage: string;
  bgImageAlt?: string;
  heroTitle: React.ReactNode;
  heroDescription: string;
  aboutTitle: string;
  aboutDesc1: string;
  aboutDesc2: string;
  aboutImage: string;
  aboutImageAlt?: string;
  aboutTag?: string;
  philosophyTag?: string;
  philosophyTitle: string;
  philosophyDesc: string;
  processTag?: string;
  processTitle: string;
  processSub?: string;
  processSteps: ProcessStep[];
  featuresTitle: string;
  features: FeatureSection[];
  featuresImage: string | string[];
  featuresImageAlt?: string;
  benefitsTitle?: string;
  benefits: string[];
  benefitsImage: string | string[];
  benefitsImageAlt?: string;
}

export const ServiceTemplate: React.FC<ServiceTemplateProps> = ({
  bgImage,
  bgImageAlt = "Service image representing our professional interior design expertise",
  heroTitle,
  heroDescription,
  aboutTitle,
  aboutDesc1,
  aboutDesc2,
  aboutImage,
  aboutImageAlt = "Expert interior setup",
  aboutTag = "[ THE IMPACT ]",
  philosophyTag = "[ BRAND TRANSFORMATION ]",
  philosophyTitle,
  philosophyDesc,
  processTag = "[ THE JOURNEY ]",
  processTitle,
  processSub = "Our systematic design stages guarantee your space is executed to absolute perfection.",
  processSteps,
  featuresTitle,
  features,
  featuresImage,
  featuresImageAlt = "Key features details",
  benefitsTitle = "Key Benefits",
  benefits,
  benefitsImage,
  benefitsImageAlt = "Key benefits details"
}) => {
  const router = useRouter();
  const processTargetRef = useRef<HTMLDivElement>(null);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);

  // Handle featuresImage rotation if it's an array
  const featuresImagesArray = Array.isArray(featuresImage) ? featuresImage : [featuresImage];
  const [currentFeatureIdx, setCurrentFeatureIdx] = useState(0);

  useEffect(() => {
    if (featuresImagesArray.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentFeatureIdx((prev) => (prev + 1) % featuresImagesArray.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [featuresImagesArray]);

  // Handle benefitsImage rotation if it's an array
  const benefitsImagesArray = Array.isArray(benefitsImage) ? benefitsImage : [benefitsImage];
  const [currentBenefitIdx, setCurrentBenefitIdx] = useState(0);

  useEffect(() => {
    if (benefitsImagesArray.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentBenefitIdx((prev) => (prev + 1) % benefitsImagesArray.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [benefitsImagesArray]);

  // Horizontal scroll for Design Process
  const { scrollYProgress } = useScroll({
    target: processTargetRef,
    offset: ["start start", "end end"],
  });

  const [translationEnd, setTranslationEnd] = useState("-68%");

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setTranslationEnd("-85%");
      } else if (w < 1024) {
        setTranslationEnd("-78%");
      } else {
        setTranslationEnd("-68%");
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const processX = useTransform(scrollYProgress, [0, 1], ["0%", translationEnd]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-[#f7f4ef] font-sans overflow-x-clip"
    >
      {/* 1. HERO SECTION (DARK BACKGROUND) */}
      <Hero
        backgroundImage={bgImage}
        imageAlt={bgImageAlt}
        subtitle="OUR EXPERTISE"
        titleNode={heroTitle}
        description={heroDescription}
        bottomNode={
          <HoverButton text="Get Consultation" onClick={() => router.push("/contact")} />
        }
      />
      <SectionDivider />

      {/* 2. ABOUT THE DESIGN */}
      <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028]">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 border-x border-neutral-200 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Image Container with Coordinate Lines Animation */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 order-2 lg:order-1 relative aspect-4/3 w-full rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 group cursor-pointer"
          >
            <Image
              src={aboutImage}
              alt={aboutImageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 550px"
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            {/* Interactive Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none z-20 scale-150 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-750 ease-out">
              <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/40" />
              <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/40" />
              <div className="absolute top-1/3 left-0 right-0 h-px bg-white/40" />
              <div className="absolute top-2/3 left-0 right-0 h-px bg-white/40" />
            </div>
          </motion.div>

          {/* Right: Copy */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-neutral-400 font-mono">
                {aboutTag}
              </span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-tight text-[#5e4028]">
                {aboutTitle}
              </h2>
            </div>
            <p className="text-neutral-700 text-lg leading-relaxed font-normal">
              {aboutDesc1}
            </p>
            {aboutDesc2 && (
              <p className="text-neutral-700 text-lg leading-relaxed font-normal">
                {aboutDesc2}
              </p>
            )}
          </motion.div>
        </div>
      </section>
      <SectionDivider />

      {/* 3. CORE PHILOSOPHY */}
      <section className="relative py-14 bg-[#5e4028] text-[#f7f4ef] overflow-hidden">
        <GridLines theme="dark" />
        <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#f7f4ef]/5 filter blur-3xl -z-10 pointer-events-none" />
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-16 lg:text-center text-start flex flex-col lg:items-center items-start gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-xs self-start lg:self-center uppercase tracking-[0.3em] font-semibold text-neutral-400 font-mono">
              {philosophyTag}
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#f7f4ef]">
              <SplitTextReveal text={philosophyTitle} mode="letter-stagger" />
            </h2>
          </motion.div>
          <p className="text-lg md:text-2xl font-light leading-relaxed max-w-4xl text-[#f7f4ef]/95 italic font-serif">
            <SplitTextReveal text={philosophyDesc} delay={0.15} mode="blur-up" />
          </p>
        </div>
      </section>
      <SectionDivider />

      {/* 4. OUR DESIGN PROCESS (PINNED VIEWPORT SCROLL) */}
      <div ref={processTargetRef} className="relative h-[300vh] bg-[#f7f4ef]">
        <GridLines theme="light" />

        {/* Sticky container that stays pinned on viewport */}
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
          
          {/* Top Header Section */}
          <div className="w-full max-w-7xl mx-auto px-6 md:px-16 mb-12 relative z-10">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400 block">
              {processTag}
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase mt-2 text-[#5e4028]">
              <SplitTextReveal text={processTitle} />
            </h2>
            <p className="text-neutral-700 text-xs md:text-sm mt-3.5 max-w-xl">
              {processSub}
            </p>
          </div>

          {/* Horizontal Sliding Track */}
          <div className="relative flex items-center z-10">
            <motion.div style={{ x: processX }} className="flex gap-8 pl-6 md:pl-16 pr-[20vw]">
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
            <div className="flex justify-between items-center text-[9px] text-neutral-450 font-mono tracking-widest mt-3.5">
              <span>{processSteps[0]?.title.split(" ")[0].toUpperCase() || "START"}</span>
              <span>{processSteps[processSteps.length - 1]?.title.split(" ")[0].toUpperCase() || "END"}</span>
            </div>
          </div>
        </div>
      </div>
      <SectionDivider />

      {/* 5. KEY FEATURES */}
      <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028]">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 border-x border-neutral-200 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Key Features List */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-[#5e4028] uppercase">
              {featuresTitle}
            </h2>

            {/* Switchable Tabs Indicator if multiple categories */}
            {features.length > 1 && features.some(f => !!f.category) && (
              <div className="flex flex-wrap gap-2 mb-2 border-b border-[#5e4028]/10 pb-4">
                {features.map((section, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveCategoryIdx(idx)}
                    className={`px-4 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 ${
                      activeCategoryIdx === idx
                        ? "bg-[#5e4028] text-[#f7f4ef] shadow-sm"
                        : "bg-white text-[#5e4028]/70 hover:bg-[#5e4028]/5 border border-[#5e4028]/15"
                    }`}
                  >
                    {section.category}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-8 min-h-[290px] sm:min-h-[240px]">
              {features.map((section, sIdx) => {
                const hasMultiple = features.length > 1 && features.some(f => !!f.category);
                const isVisible = !hasMultiple || activeCategoryIdx === sIdx;
                if (!isVisible) return null;

                return (
                  <motion.div
                    key={sIdx}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-4"
                  >
                    {section.category && !hasMultiple && (
                      <span className="text-xs font-mono font-bold tracking-widest text-[#5e4028]/60 uppercase border-b border-[#5e4028]/10 pb-1 w-fit">
                        {section.category}
                      </span>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pl-2">
                      {section.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4 group">
                          <div className="w-6 h-6 rounded-full border border-[#5e4028]/30 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#5e4028] group-hover:border-[#5e4028]">
                            <Check className="w-3.5 h-3.5 text-neutral-700 hover:text-[#5e4028] transition-colors duration-300 group-hover:text-[#f7f4ef]" strokeWidth={3} />
                          </div>
                          <span className="text-neutral-700 hover:text-[#5e4028] text-sm md:text-base font-semibold leading-snug group-hover:translate-x-1 transition-transform duration-300">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Features Image */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 relative aspect-4/3 w-full rounded-3xl overflow-hidden shadow-xl border border-neutral-200 group cursor-pointer"
          >
            <div className="absolute inset-0 w-full h-full">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={currentFeatureIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={featuresImagesArray[currentFeatureIdx]}
                    alt={featuresImageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 550px"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            {/* Interactive Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none z-20 scale-150 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-750 ease-out">
              <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/40" />
              <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/40" />
              <div className="absolute top-1/3 left-0 right-0 h-px bg-white/40" />
              <div className="absolute top-2/3 left-0 right-0 h-px bg-white/40" />
            </div>
          </motion.div>
        </div>
      </section>
      <SectionDivider />

      {/* 6. KEY BENEFITS */}
      <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028]">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 border-x border-neutral-200 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Benefits Image */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 lg:order-1 order-2 relative aspect-4/3 w-full rounded-3xl overflow-hidden shadow-xl border border-neutral-200 group cursor-pointer"
          >
            <div className="absolute inset-0 w-full h-full">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={currentBenefitIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={benefitsImagesArray[currentBenefitIdx]}
                    alt={benefitsImageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 550px"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            {/* Interactive Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none z-20 scale-150 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-750 ease-out">
              <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/40" />
              <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/40" />
              <div className="absolute top-1/3 left-0 right-0 h-px bg-white/40" />
              <div className="absolute top-2/3 left-0 right-0 h-px bg-white/40" />
            </div>
          </motion.div>

          {/* Right Column: Key Benefits List */}
          <div className="lg:col-span-6 lg:order-2 order-1 flex flex-col gap-8 lg:pl-12">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-[#5e4028] uppercase">
              {benefitsTitle}
            </h2>
            <div className="flex flex-col gap-5">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-4 group">
                  <div className="w-6 h-6 rounded-full border border-[#5e4028]/30 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#5e4028] group-hover:border-[#5e4028]">
                    <Check className="w-3.5 h-3.5 text-neutral-700 hover:text-[#5e4028] transition-colors duration-300 group-hover:text-[#f7f4ef]" strokeWidth={3} />
                  </div>
                  <span className="text-neutral-700 hover:text-[#5e4028] text-sm md:text-base font-semibold leading-snug group-hover:translate-x-1 transition-transform duration-300">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <SectionDivider />

      {/* 6. CTA SECTION */}
      <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028] overflow-hidden">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-16 text-start lg:text-center lg:items-center items-start flex flex-col gap-8">
          <div className="flex flex-col items-start lg:items-center gap-4">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400 font-mono">
              [ CONTACT US ]
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-[#5e4028] leading-none">
              READY TO TRANSFORM <br /> YOUR SPACE?
            </h2>
          </div>
          <p className="text-base md:text-lg font-medium leading-relaxed max-w-3xl text-neutral-600 font-sans">
            Whether it is a home renovation, office fit-out, or complete turnkey project — let us start with a free consultation.
          </p>
          <HoverButton 
            text="GET CONSULTATION" 
            onClick={() => router.push("/contact")}
            className="mt-2"
          />
        </div>
      </section>
    </motion.div>
  );
};
