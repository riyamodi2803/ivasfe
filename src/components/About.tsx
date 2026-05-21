"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Compass, PencilRuler, ShieldCheck } from "lucide-react";
import { GridLines } from "./GridLines";

export const About: React.FC = () => {
  const approaches = [
    {
      step: "01",
      title: "CREATIVE DISCOVERY",
      icon: <Compass className="w-6 h-6 text-neutral-500" />,
      desc: "We begin with immersive conversations to understand your spatial routines, aesthetic targets, and structural expectations. We research the site context and micro-climates to draft blueprints that align with your requirements.",
    },
    {
      step: "02",
      title: "STRATEGIC DESIGN",
      icon: <PencilRuler className="w-6 h-6 text-neutral-500" />,
      desc: "Translating ideas into concrete shapes. Our draftsmen build 3D virtual walkthroughs and select high-end textures and raw materials. We model environmental integrations to guarantee full structural viability.",
    },
    {
      step: "03",
      title: "FLAWLESS EXECUTION",
      icon: <ShieldCheck className="w-6 h-6 text-neutral-500" />,
      desc: "Craftsmanship meets strict engineering guidelines. We collaborate with master builders to supervise construction workflows. We refine finishing touches, alignments, and fixtures to secure full quality satisfaction.",
    },
  ];

  const awards = [
    { year: "2025", title: "Best Architectural Concept", platform: "Red Dot Award" },
    { year: "2024", title: "Winner - Residential Design", platform: "World Architecture Festival" },
    { year: "2023", title: "Special Mention - Sustainable Housing", platform: "Architizer A+ Awards" },
    { year: "2022", title: "Shortlisted - Emerging Architects", platform: "Dezeen Awards" },
  ];

  const team = [
    { name: "Leo Ducan", role: "Principal Architect", initials: "LD" },
    { name: "Leo Varek", role: "Interior Design Director", initials: "LV" },
    { name: "Mira Elan", role: "Landscape Architect", initials: "ME" },
    { name: "Kai Monroe", role: "Technical Drafting Lead", initials: "KM" },
    { name: "Jascon Solis", role: "Project Director", initials: "JS" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-white font-sans overflow-hidden"
    >
      {/* 1. HERO SECTION (DARK BACKGROUND) */}
      <section className="relative w-full h-[60vh] md:h-[80vh] flex flex-col justify-end p-6 md:p-16 bg-black text-white">
        {/* Background Grid Lines */}
        <GridLines theme="dark" />

        <div className="absolute inset-0 z-0">
          <Image
            src="/minimalist_landscape_1779281601612.png"
            alt="Minimalist landscape mountains backdrop"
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
            WELCOME TO STUDIO.ARCH
          </motion.span>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white"
          >
            DESIGN THAT SPEAKS, <br />
            <span className="text-stroke">STRUCTURES</span> THAT LAST
          </motion.h1>
        </div>
      </section>

      {/* 2. OUR APPROACH SECTION (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black border-b border-neutral-100">
        {/* Background Grid Lines */}
        <GridLines theme="light" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16">
          <div className="mb-16">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400">
              HOW WE WORK
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-black mt-2">
              OUR SYSTEMATIC APPROACH
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {approaches.map((app, i) => (
              <motion.div
                key={i}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`bg-neutral-50 border border-neutral-100 rounded-3xl p-8 flex flex-col gap-6 hover:border-neutral-300 transition-all duration-300 ${
                  i === 1 ? "md:translate-y-8" : i === 2 ? "md:translate-y-16" : ""
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-mono text-sm text-neutral-450 font-bold">
                    STEP {app.step}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-neutral-200 shadow-sm">
                    {app.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight mb-3 uppercase text-black">
                    {app.title}
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {app.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="h-16 md:h-24" /> {/* Spacer due to offset cards */}
        </div>
      </section>

      {/* 3. AWARDS GALLERY SECTION (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black border-b border-neutral-100">
        {/* Background Grid Lines */}
        <GridLines theme="light" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Section Info Left */}
          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-450">
              RECOGNITION
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-black">
              HONORS & <br />
              AWARDS
            </h2>
            <p className="text-neutral-600 text-sm leading-relaxed mt-2 max-w-md">
              We take pride in our work. Over the years, our structural innovations and ecological integrations have been recognized by top design institutions globally.
            </p>
          </div>

          {/* Table List Right */}
          <div className="lg:col-span-2 flex flex-col border-t border-neutral-200">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="grid grid-cols-4 py-6 border-b border-neutral-100 items-center gap-4 text-xs md:text-sm hover:bg-neutral-50 transition-colors px-2"
              >
                <span className="font-mono text-neutral-400">{award.year}</span>
                <span className="col-span-2 font-bold tracking-tight text-black uppercase">
                  {award.title}
                </span>
                <span className="text-right text-neutral-500 font-medium">
                  {award.platform}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TEAM SECTION (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black">
        {/* Background Grid Lines */}
        <GridLines theme="light" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16">
          <div className="mb-16 text-center md:text-left">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400">
              CREATIVE MINDS
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-black mt-2">
              MEET OUR TEAM
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group flex flex-col items-center text-center bg-neutral-50 border border-neutral-100 rounded-3xl p-6 hover:border-neutral-300 transition-all duration-300"
              >
                {/* Avatar Placeholder */}
                <div className="w-24 h-24 rounded-full bg-white border border-neutral-200 flex items-center justify-center mb-6 group-hover:bg-black group-hover:border-black transition-all duration-505 relative overflow-hidden shadow-sm">
                  <span className="text-xl font-bold tracking-wider font-mono text-neutral-450 group-hover:text-white transition-colors duration-500">
                    {member.initials}
                  </span>
                </div>
                <h3 className="text-lg font-bold tracking-tight text-black uppercase group-hover:text-neutral-700 transition-colors">
                  {member.name}
                </h3>
                <span className="text-xs text-neutral-400 mt-1 uppercase font-semibold tracking-wider">
                  {member.role}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
