"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { GridLines } from "./GridLines";
import { Hero } from "./Hero/Hero";
import { HoverButton } from "./HoverButton";
import { SectionDivider } from "./SectionDivider";
import { CTASection } from "./CTASection";
import { SplitTextReveal } from "./SplitTextReveal";

interface Project {
  title: string;
  category: string;
  location: string;
  image: string;
  images: string[];
}

export const Projects: React.FC = () => {
  const router = useRouter();

  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  const projects = [
    {
      title: "DAYASAGAR AURA",
      category: "INTERIOR ARCHITECTURE",
      location: "NIKOL, AHMEDABAD",
      image:
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/1_pmyms9.webp",
      images: [
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/1_pmyms9.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/2_ykcj8h.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/3_fzuibq.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/4_dpl5br.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/5_rror1b.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/6_tst1ky.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/7_neckoh.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687111/8_bhgap3.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687111/9_ec1v7l.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687111/10_ecwddu.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687111/11_aru00q.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/12_bsoj2l.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687110/13_eegy8y.webp",
      ],
    },
    {
      title: "SKYLEAF",
      category: "INTERIOR ARCHITECTURE",
      location: "VAISHNODEVI, AHMEDABAD",
      image:
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687221/sky1_ryybd2.webp",
      images: [
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687221/sky1_ryybd2.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687220/sky2_flotva.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687221/sky3_tv1jkw.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687221/sky4_nv3fdk.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687221/sky5_phc5ur.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779687220/sky6_q8yi42.webp",
      ],
    },
    {
      title: "PRIVATE VILLA",
      category: "INTERIOR ARCHITECTURE",
      location: "AMIPURA, MEHSANA",
      image:
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa1_rzdaw7.webp",
      images: [
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa1_rzdaw7.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa2_bcvrtj.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa3_zkb4l6.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711139/villa4_afy2kq.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711140/villa5_tsvfxg.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711140/villa6_nzfclf.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711140/villa7_spqja6.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1779711141/villa8_yptddl.webp",
      ],
    },
  ];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeProject) return;
      if (e.key === "ArrowRight") {
        setCurrentImageIdx((prev) => (prev + 1) % activeProject.images.length);
      } else if (e.key === "ArrowLeft") {
        setCurrentImageIdx(
          (prev) =>
            (prev - 1 + activeProject.images.length) %
            activeProject.images.length,
        );
      } else if (e.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject]);

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeProject) return;
    setCurrentImageIdx((prev) => (prev + 1) % activeProject.images.length);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeProject) return;
    setCurrentImageIdx(
      (prev) =>
        (prev - 1 + activeProject.images.length) % activeProject.images.length,
    );
  };

  const handleProjectClick = (project: Project) => {
    setActiveProject(project);
    setCurrentImageIdx(0);
  };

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
        backgroundImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390921/project_hero_kighne.webp"
        imageAlt="Concrete pavilion architectural stairs background"
        subtitle="OUR PROJECTS"
        titleNode={
          <>
            PROJECTS THAT SHOW <br />
            <span className="text-stroke text-white font-normal italic">
              EXCELLENCE
            </span>
          </>
        }
        description="Browse our curated collection of architectural achievements, bespoke interior modules, and modern structural designs."
        rightNode={
          <div className="hidden md:flex flex-col items-end border-r border-white/20 pr-10 pb-4 h-[200px] justify-between relative">
            <span className="text-white text-[10px] uppercase tracking-widest font-mono">
              [WORKS]
            </span>
            <span className="text-white text-[10px] uppercase tracking-widest font-mono absolute bottom-0 right-8 translate-y-full -rotate-90 origin-bottom-right whitespace-nowrap">
              SCROLL DOWN
            </span>
          </div>
        }
        bottomNode={
          <HoverButton
            text="Get Consultation"
            onClick={() => router.push("/contact")}
          />
        }
      />
      <SectionDivider />

      {/* 2. THE STORY BEHIND THIS SPACE */}
      <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028]">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 border-x border-neutral-200 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 order-2 lg:order-1 relative aspect-4/3 w-full rounded-3xl overflow-hidden shadow-xl border border-neutral-200 group"
          >
            <Image
              src="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390921/ourvision_olnqr3.webp"
              alt="Luxurious open plan home interior space representing the story behind the design"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
          </motion.div>

          {/* Right Column: Copy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400 font-mono">
                [ UNDERSTANDING THE VISION ]
              </span>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[#5e4028] leading-tight">
                The Story Behind This Space
              </h2>
            </div>

            <p className="text-neutral-700 text-lg leading-relaxed font-normal">
              The homeowners wanted a home that felt spacious, peaceful, and
              welcoming.
            </p>
            <p className="text-neutral-700 text-lg leading-relaxed font-normal">
              From a functional kitchen where cooking feels enjoyable to
              comfortable bedrooms and dedicated spaces for family time, every
              requirement was carefully considered during the design journey.
            </p>
          </motion.div>
        </div>
      </section>
      <SectionDivider />

      {/* 3. THE DESIGN APPROACH */}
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
              [ THE DESIGN APPROACH ]
            </span>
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
      <section className="relative py-14 bg-[#f7f4ef] text-black">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-16 lg:text-center text-start flex flex-col lg:items-center items-start gap-4">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-neutral-400 font-mono">
            [ THE HIGHLIGHTS ]
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#5e4028]">
            PROJECT HIGHLIGHTS
          </h2>
          <p className="text-neutral-600 text-base md:text-lg leading-relaxed max-w-3xl font-medium mt-2">
            A perfect blend of Vastu-inspired planning, smart functionality, and
            modern aesthetics, creating a home that feels comfortable,
            practical, and truly personal.
          </p>
        </div>
      </section>

      {/* 5. PROJECTS GRID (WHITE BACKGROUND) */}
      <section className="relative pb-14 bg-[#f7f4ef] text-[#5e4028]">
        {/* Background Grid Lines */}
        <GridLines theme="light" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 border-x border-neutral-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-12 md:gap-y-24">
            {projects.map((project, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ y: 80, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    duration: 0.8,
                    ease: [0.25, 1, 0.5, 1] as const,
                  }}
                  onClick={() => handleProjectClick(project)}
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
                      loading="lazy"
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
                        VIEW GALLERY
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Text Info */}
                  <div className="flex justify-between items-start">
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

      {/* 6. IMAGE SLIDER MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-200 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-8 select-none"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-6 right-6 z-250 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-all border border-white/10 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Slider Content Wrapper */}
            <div className="relative w-full max-w-5xl aspect-16/10 md:aspect-video flex items-center justify-center">
              {/* Left Arrow Button */}
              <button
                onClick={handlePrevImage}
                className="absolute left-4 z-230 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white/85 hover:text-white transition-all border border-white/10 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Main Image Container */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              >
                <motion.div
                  key={currentImageIdx}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={activeProject.images[currentImageIdx]}
                    alt={`${activeProject.title} image ${currentImageIdx + 1}`}
                    fill
                    sizes="(max-width: 1200px) 100vw, 1200px"
                    className="object-contain"
                    loading="lazy"
                  />
                </motion.div>

                {/* Badge Indicator */}
                <div className="absolute bottom-6 left-6 px-3 py-1.5 rounded-full bg-black/60 border border-white/10 text-[10px] font-mono font-bold tracking-widest text-white/90">
                  {currentImageIdx + 1} / {activeProject.images.length}
                </div>

                {/* Title and Category info overlay */}
                <div className="absolute top-6 left-6 px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white flex flex-col gap-0.5">
                  <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-white/60">
                    {activeProject.category}
                  </span>
                  <h4 className="text-sm font-black uppercase tracking-tight">
                    {activeProject.title}
                  </h4>
                </div>
              </div>

              {/* Right Arrow Button */}
              <button
                onClick={handleNextImage}
                className="absolute right-4 z-230 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white/85 hover:text-white transition-all border border-white/10 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Mini Thumbnails indicator */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-6 flex gap-2 max-w-full overflow-x-auto px-4 py-2 scrollbar-none"
            >
              {activeProject.images.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIdx(idx)}
                  className={`relative w-12 aspect-16/10 rounded-lg overflow-hidden border transition-all duration-300 shrink-0 cursor-pointer ${
                    currentImageIdx === idx
                      ? "border-white scale-110 shadow-lg ring-2 ring-white/20"
                      : "border-white/20 opacity-50 hover:opacity-85"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    sizes="48px"
                    className="object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SectionDivider />
      <CTASection />
    </motion.div>
  );
};
