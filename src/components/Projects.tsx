"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { GridLines } from "./GridLines";
import { Hero } from "./Hero/Hero";
import { HoverButton } from "./HoverButton";
import { SectionDivider } from "./SectionDivider";
import { CTASection } from "./CTASection";
import { SplitTextReveal } from "./SplitTextReveal";

export const Projects: React.FC = () => {
  const router = useRouter();

  const projects = [
    {
      title: "SKYLEAF",
      category: "INTERIOR ARCHITECTURE",
      location: "VAISHNODEVI, AHMEDABAD",
      image: "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/1_pmyms9.webp",
    },
    {
      title: "DAYASAGAR AURA",
      category: "INTERIOR ARCHITECTURE",
      location: "NIKOL, AHMEDABAD",
      image: "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687221/sky1_ryybd2.webp",
    },
    {
      title: "PRIVATE VILLA",
      category: "INTERIOR ARCHITECTURE",
      location: "AMIPURA, MEHSANA",
      image: "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa1_rzdaw7.webp",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-[#f7f4ef] font-sans overflow-hidden"
    >
      {/* 1. HERO SECTION (DARK BACKGROUND) */}
      <Hero
        backgroundImage="/concrete_stairs_1779281572692.png"
        imageAlt="Concrete pavilion architectural stairs background"
        subtitle="OUR PORTFOLIO"
        titleNode={
          <>
            PROJECTS THAT SHOW <br />
            <span className="text-stroke text-white font-normal italic">EXCELLENCE</span>
          </>
        }
        description="Browse our curated collection of architectural achievements, bespoke interior modules, and modern structural designs."
        rightNode={
          <div className="hidden md:flex flex-col items-end border-r border-white/20 pr-10 pb-4 h-[200px] justify-between relative">
            <span className="text-white text-[10px] uppercase tracking-widest font-mono">[WORKS]</span>
            <span className="text-white text-[10px] uppercase tracking-widest font-mono absolute bottom-0 right-8 translate-y-full -rotate-90 origin-bottom-right whitespace-nowrap">SCROLL DOWN</span>
          </div>
        }
        bottomNode={
          <HoverButton text="Get Consultation" onClick={() => router.push("/contact")} />
        }
      />
      <SectionDivider />

      {/* 2. THE STORY BEHIND THIS SPACE */}
      <section className="relative py-24 bg-[#f7f4ef] text-[#5e4028]">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 border-x border-neutral-200 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative aspect-4/3 w-full rounded-3xl overflow-hidden shadow-xl border border-neutral-200 group"
          >
            <Image
              src="/story_behind_space.png"
              alt="Luxurious open plan home interior space representing the story behind the design"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </motion.div>

          {/* Right Column: Copy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5e4028]/75 font-mono">[ UNDERSTANDING THE VISION ]</span>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[#5e4028] leading-tight">
                The Story Behind This Space
              </h2>
            </div>
            
            <p className="text-neutral-700 text-lg leading-relaxed font-medium">
              The homeowners wanted a home that felt spacious, peaceful, and welcoming.
            </p>
            <p className="text-neutral-600 text-base leading-relaxed font-normal">
              From a functional kitchen where cooking feels enjoyable to comfortable bedrooms and dedicated spaces for family time, every requirement was carefully considered during the design journey.
            </p>
          </motion.div>
        </div>
      </section>
      <SectionDivider />

      {/* 3. THE DESIGN APPROACH */}
      <section className="relative py-28 bg-[#5e4028] text-[#f7f4ef] overflow-hidden">
        <GridLines theme="dark" />
        <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#f7f4ef]/5 filter blur-3xl -z-10 pointer-events-none" />
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-16 text-center flex flex-col items-center gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#f7f4ef]/60 font-mono">[ THE DESIGN APPROACH ]</span>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[#f7f4ef]">
              <SplitTextReveal text="From Concept to Creation" />
            </h2>
          </motion.div>

          <p className="text-lg md:text-2xl font-light leading-relaxed max-w-4xl text-[#f7f4ef]/90 italic font-serif">
            <SplitTextReveal 
              text={`"A home should work around the people who live in it. That's why every room was designed with purpose—from creating a living room where families can gather, to planning bedrooms that suit individual needs, and ensuring the kitchen feels organized, efficient, and enjoyable to spend time in. Vastu principles, smart storage, natural lighting, and modern finishes were thoughtfully integrated throughout the home."`}
              delay={0.15}
            />
          </p>
        </div>
      </section>
      <SectionDivider />

      {/* 4. PROJECT HIGHLIGHTS */}
      <section className="relative py-20 bg-[#f7f4ef] text-black">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-16 text-center flex flex-col items-center gap-4">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#5e4028]/75 font-mono">[ THE HIGHLIGHTS ]</span>
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-[#5e4028]">
            PROJECT HIGHLIGHTS
          </h2>
          <p className="text-neutral-600 text-base md:text-lg leading-relaxed max-w-3xl font-medium mt-2">
            A perfect blend of Vastu-inspired planning, smart functionality, and modern aesthetics, creating a home that feels comfortable, practical, and truly personal.
          </p>
        </div>
      </section>
      <SectionDivider />

      {/* 5. PROJECTS GRID (WHITE BACKGROUND) */}
      <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028]">
        {/* Background Grid Lines */}
        <GridLines theme="light" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 border-x border-neutral-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-x-12 md:gap-y-24">
            {projects.map((project, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ y: 80, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] as const }}
                  className={`group flex flex-col gap-4 cursor-pointer ${
                    !isEven ? "md:mt-24" : ""
                  }`}
                >
                  {/* Image Container with Custom Zoom and Overlay */}
                  <div className="relative aspect-4/3 md:aspect-3/4 rounded-3xl overflow-hidden bg-neutral-50 border border-neutral-100 shadow-sm">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-all duration-300" />

                    {/* Top Badge: Category */}
                    <div className="absolute top-6 left-6">
                      <span className="text-[10px] tracking-wider font-bold uppercase bg-white/90 backdrop-blur-sm border border-neutral-200 text-neutral-800 px-3 py-1.5 rounded-full">
                        {project.category}
                      </span>
                    </div>

                    {/* Bottom Info Overlay */}
                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="text-xs font-semibold tracking-wider bg-[#f7f4ef] text-[#5e4028] border border-[#5e4028]/10 hover:bg-[#5e4028] hover:text-[#f7f4ef] hover:border-[#5e4028] px-4 py-2 rounded-full flex items-center gap-1.5 uppercase transition-all duration-300">
                        VIEW CASE STUDY
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Text Info */}
                  <div className="flex justify-between items-start mt-2">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight uppercase text-[#5e4028] group-hover:text-[#5e4028]/80 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-neutral-500 font-medium mt-1">
                        {project.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-neutral-400 font-bold group-hover:text-black transition-colors">
                      (0{index + 1})
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      <CTASection />
    </motion.div>
  );
};
