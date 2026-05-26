"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";
import { Hero } from "./Hero/Hero";

interface HomeProps {
  onPageChange: (page: string) => void;
}

// Running count-up effect helper component
const CountUp: React.FC<{ value: string }> = ({ value }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const duration = 1800; // 1.8 seconds

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-black tracking-tighter">
      {count}
      {suffix}
    </span>
  );
};

export const Home: React.FC<HomeProps> = ({ onPageChange }) => {
  const [activeService, setActiveService] = useState<number | null>(0);
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("down");

  // Track scroll direction for Change(3)
  useEffect(() => {
    let lastScrollY = window.pageYOffset;

    const handleScroll = () => {
      const scrollY = window.pageYOffset;
      const direction = scrollY < lastScrollY ? "up" : "down";
      
      // Update only if direction changes and we scrolled at least 5px
      if (direction !== scrollDirection && Math.abs(scrollY - lastScrollY) > 5) {
        setScrollDirection(direction);
      }
      lastScrollY = scrollY > 0 ? scrollY : 0;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollDirection]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] as const } },
  };

  const services = [
    {
      num: "01",
      title: "ARCHITECTURAL DESIGN",
      desc: "Our architectural designs blend functionality with aesthetic beauty. We craft structures that stand the test of time, utilizing modern materials and sustainable building practices to shape the landscape of tomorrow.",
      tags: ["Building Design", "Structural Layout", "BIM Modeling"],
    },
    {
      num: "02",
      title: "INTERIOR DESIGNING",
      desc: "We design spaces that tell a story. From residential layouts to large commercial complexes, we focus on material textures, lighting configurations, and space optimization to construct beautiful, livable experiences.",
      tags: ["Material Curation", "Space Planning", "Lighting Design"],
    },
    {
      num: "03",
      title: "SUSTAINABLE ARCHITECTURE",
      desc: "Pioneering eco-friendly engineering solutions. We integrate solar orientation, rainwater harvesting, high-efficiency insulation, and locally sourced recycled materials to reduce carbon footprints without compromising luxury.",
      tags: ["LEED Standards", "Net-Zero Energy", "Green Materials"],
    },
    {
      num: "04",
      title: "URBAN & LANDSCAPE DESIGN",
      desc: "Integrating nature with concrete environments. We create master plans that connect parks, pedestrian walks, and plazas to ensure public spaces remain interactive, fresh, and harmoniously unified.",
      tags: ["Site Planning", "Ecological Design", "Public Spaces"],
    },
    {
      num: "05",
      title: "CUSTOM FURNITURE DESIGN",
      desc: "Unique furniture built to align perfectly with your architectural design. We collaborate with master craftsmen to fabricate tailormade fittings that fulfill specific utility needs and structural styles.",
      tags: ["Bespoke Woodwork", "Metal Detailing", "Ergonomics"],
    },
    {
      num: "06",
      title: "PROJECT CONSULTATION",
      desc: "Expert advisory services spanning feasibility assessments, budget scheduling, and zoning approvals. We guide projects from initial sketches through engineering reviews to flawless construction.",
      tags: ["Feasibility Study", "Cost Analysis", "Zoning Clearance"],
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
        backgroundImage="/hero_bg_1779281491581.png"
        imageAlt="Dusk Architecture Landscape"
        imageClassName="object-cover brightness-75 scale-105"
        subtitle="IVAS ARCHITECTS"
        titleNode={
          <>
            WE SHAPE <br />
            <span className="text-stroke text-white font-normal italic">SPACES</span> FOR <br />
            TOMORROW
          </>
        }
        rightNode={
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            onClick={() => onPageChange("projects")}
            className="bg-neutral-900/90 backdrop-blur-md border border-neutral-850/80 p-4 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-neutral-800/90 transition-all duration-300 w-full max-w-sm"
          >
            <div className="w-16 h-16 relative rounded-lg overflow-hidden shrink-0">
              <Image
                src="/vorta_studios_1779281524283.png"
                alt="Horizon Residence Preview"
                fill
                className="object-cover"
              />
            </div>
            <div className="grow">
              <span className="text-[10px] text-neutral-555 font-bold tracking-widest uppercase">
                FEATURED WORK
              </span>
              <h3 className="text-sm font-semibold mt-0.5 text-white">Horizon Residence</h3>
              <p className="text-xs text-neutral-400 mt-0.5">Modernist Retreat, LA</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <ArrowRight className="w-4 h-4 text-white hover:text-black transform -rotate-45" />
            </div>
          </motion.div>
        }
        bottomNode={
          <HoverButton
            text="Get Consultation"
            onClick={() => onPageChange("contact")}
            className="text-white border-white/20 hover:text-neutral-300"
          />
        }
      />


      {/* 2. ABOUT SNIPPET (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-[#f7f4ef] text-[#5e4028] border-b border-neutral-100">
        {/* Background Grid Lines (Only Left & Right) */}
        <GridLines theme="light" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="flex flex-col gap-6"
          >
            <motion.span
              variants={itemVariants}
              className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400"
            >
              WHO WE ARE
            </motion.span>
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight uppercase text-[#5e4028]"
            >
              WE&apos;VE CRAFTED OVER <br />
              <span className="text-stroke-brand">600+ UNIQUE</span> DESIGNS
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-neutral-600 text-base md:text-lg leading-relaxed max-w-xl"
            >
              We specialize in transforming ordinary spaces into inspiring environments that reflect personality, comfort, and elegance. From modern residential interiors to premium commercial projects, our team focuses on delivering aesthetic, practical, and high-quality interior solutions tailored to every client's vision.<br/><br/>

              At IVAS INTERIORS, we believe interior design is not just about decoration—it is about creating experiences, improving lifestyles, and building spaces that truly feel meaningful.<br/><br/>

              With innovative concepts, attention to detail, and modern execution techniques, we bring your dream spaces to life.
            </motion.p>

            {/* Change(6) Button - Learn More */}
            <motion.div variants={itemVariants}>
              <HoverButton
                text="Learn More"
                onClick={() => onPageChange("about")}
                className="bg-white"
              />
            </motion.div>
          </motion.div>

          {/* Bedroom Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-4/3 rounded-3xl overflow-hidden border border-neutral-100 shadow-xl shadow-black/5"
          >
            <Image
              src="/bedroom_interior_1779281509422.png"
              alt="Architectural bedroom interior layout"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>
      </section>

      {/* 3. STATS GRID (Change 2: Count-up Counter) */}
      <section className="relative py-16 bg-[#f7f4ef] border-b border-neutral-100 text-[#5e4028]">
        {/* Background Grid Lines (Only Left & Right) */}
        <GridLines theme="light" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: "HAPPY CLIENTS", val: "100+" },
            { label: "PROJECTS DELIVERED", val: "20+" },
            { label: "EXPERIENCE YEARS", val: "2+" },
            { label: "SATISFACTION", val: "99.99%" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col gap-1 border-l border-neutral-200 pl-6"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
                {stat.label}
              </span>
              <span className="text-4xl md:text-5xl font-black tracking-tighter text-[#5e4028]">
                {/* Count-up Animation Component */}
                <CountUp value={stat.val} />
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PROJECTS SECTION (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-[#f7f4ef] text-[#5e4028]">
        {/* Background Grid Lines (Only Left & Right) */}
        <GridLines theme="light" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400">
                SELECTED PROJECTS
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase text-[#5e4028] mt-2">
                FEATURED WORKS
              </h2>
            </div>

            {/* Change(6) Button - View All Projects */}
            <HoverButton
              text="View All Projects"
              onClick={() => onPageChange("projects")}
              className="text-black hover:text-neutral-500"
            />
          </div>

          {/* Offset Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-x-12 md:gap-y-24">
            {/* Card 1: Vorta Studios */}
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group flex flex-col gap-4 cursor-pointer"
              onClick={() => onPageChange("projects")}
            >
              <div className="relative aspect-4/3 md:aspect-3/4 rounded-3xl overflow-hidden bg-neutral-50 border border-neutral-100">
                {/* Change(3): grow image slightly when user scroll direction is 'up' */}
                <motion.div
                  animate={{ scale: scrollDirection === "up" ? 1.05 : 1.0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="w-full h-full relative"
                >
                  <Image
                    src="/vorta_studios_1779281524283.png"
                    alt="Vorta Studios Interior"
                    fill
                    className="object-cover brightness-95 group-hover:brightness-100 transition-all duration-300"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-all duration-300" />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#5e4028]">Vorta Studios</h3>
                  <p className="text-sm text-neutral-500 mt-1">Creative Workplace Design, Tokyo</p>
                </div>
                <div className="text-xs font-semibold uppercase bg-[#f7f4ef] border border-[#5e4028]/15 px-4 py-2 rounded-full text-[#5e4028] group-hover:bg-[#5e4028] group-hover:text-[#f7f4ef] group-hover:border-[#5e4028] transition-all duration-300">
                  VIEW WORK
                </div>
              </div>
            </motion.div>

            {/* Card 2: Nova Design Workspace (Offset) */}
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="group flex flex-col gap-4 cursor-pointer md:mt-24"
              onClick={() => onPageChange("projects")}
            >
              <div className="relative aspect-4/3 md:aspect-3/4 rounded-3xl overflow-hidden bg-neutral-50 border border-neutral-100">
                {/* Change(3): grow image slightly when user scroll direction is 'up' */}
                <motion.div
                  animate={{ scale: scrollDirection === "up" ? 1.05 : 1.0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="w-full h-full relative"
                >
                  <Image
                    src="/nova_workspace_1779281554645.png"
                    alt="Nova Workspace Pavilion"
                    fill
                    className="object-cover brightness-95 group-hover:brightness-100 transition-all duration-300"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-all duration-300" />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#5e4028]">Nova Design Workspace</h3>
                  <p className="text-sm text-neutral-500 mt-1">Sustainable Commercial Complex, Zurich</p>
                </div>
                <div className="text-xs font-semibold uppercase bg-[#f7f4ef] border border-[#5e4028]/15 px-4 py-2 rounded-full text-[#5e4028] group-hover:bg-[#5e4028] group-hover:text-[#f7f4ef] group-hover:border-[#5e4028] transition-all duration-300">
                  VIEW WORK
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES ACCORDION SECTION (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-[#f7f4ef] text-[#5e4028] border-t border-neutral-100">
        {/* Background Grid Lines (Only Left & Right) */}
        <GridLines theme="light" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 flex flex-col lg:flex-row gap-16">
          {/* Left Heading */}
          <div className="lg:w-1/3 flex flex-col gap-6 sticky top-32 h-fit">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400">
                WHAT WE DO
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight uppercase text-[#5e4028] mt-2">
                TAILORED <br />
                DESIGN <br />
                <span className="text-stroke-brand">SERVICES</span>
              </h2>
              <p className="text-neutral-500 text-sm md:text-base leading-relaxed mt-4">
                From creative consultation to final handover, we work directly with our clients to customize spaces that suit their personal layout requirements.
              </p>
            </div>

            {/* Change(6) Button - Contact Now */}
            <HoverButton
              text="Contact Now"
              onClick={() => onPageChange("contact")}
              className="text-black hover:text-neutral-500"
            />
          </div>

          {/* Right Accordions (Change 4: Hover open & ChevronUpDown Manual Click) */}
          <div className="lg:w-2/3 flex flex-col">
            {services.map((service, idx) => {
              const active = activeService === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setActiveService(idx)}
                  className="border-b border-neutral-100 py-6 first:pt-0"
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveService(active ? null : idx);
                    }}
                    className="w-full flex items-center justify-between text-left group py-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-4 md:gap-8">
                      <span className="font-mono text-sm text-neutral-450 font-medium">
                        {service.num}
                      </span>
                      <h3 className="text-lg md:text-xl font-bold tracking-wider group-hover:text-neutral-500 transition-colors uppercase text-[#5e4028]">
                        {service.title}
                      </h3>
                    </div>

                    {/* Change(4) Up Down Chevron Icon */}
                    <div className="w-8 h-8 rounded-full bg-[#f7f4ef] border border-[#5e4028]/15 flex items-center justify-center group-hover:bg-[#5e4028] group-hover:border-[#5e4028] transition-all duration-300">
                      <ChevronDown
                        className={`w-4 h-4 text-[#5e4028] group-hover:text-[#f7f4ef] transition-all duration-300 ${
                          active ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  <motion.div
                    initial={false}
                    animate={{ height: active ? "auto" : 0 }}
                    transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] as const }}
                    className="overflow-hidden"
                  >
                    <div className="pl-8 md:pl-16 pr-4 pt-4 pb-2 flex flex-col gap-4">
                      <p className="text-neutral-650 text-sm md:text-base leading-relaxed max-w-2xl">
                        {service.desc}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {service.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-bold tracking-wider uppercase border border-neutral-200 text-neutral-500 px-3 py-1 rounded-full bg-neutral-50"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. SCROLLING MARQUEE SECTION (DARK BACKGROUND) */}
      <section className="relative bg-black text-white py-12 overflow-hidden border-t border-neutral-900">
        {/* Background Grid Lines (Only Left & Right) */}
        <GridLines theme="dark" />

        <div className="relative z-10 w-full flex items-center">
          <div className="animate-marquee whitespace-nowrap flex text-4xl md:text-6xl font-black uppercase tracking-tighter text-white/10 select-none">
            {[...Array(6)].map((_, i) => (
              <span key={i} className="inline-block mx-4">
                IVAS <span className="text-stroke text-white/30 font-normal italic mx-2">CRAFTING</span> FUTURE SPACES •
              </span>
            ))}
            {[...Array(6)].map((_, i) => (
              <span key={i} className="inline-block mx-4">
                IVAS <span className="text-stroke text-white/30 font-normal italic mx-2">CRAFTING</span> FUTURE SPACES •
              </span>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
