"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { PenTool, Ruler, Palette } from "lucide-react";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";
import { useRouter } from "next/navigation";

export const About: React.FC = () => {
  const router = useRouter();

  const awards = [
    { year: "2022", title: "World Architecture Festival", platform: "World Architecture Festival (WAF)" },
    { year: "2023", title: "Architizer A+ Awards", platform: "World Architecture Festival (WAF)" },
    { year: "2024", title: "Red Dot Design Award", platform: "World Architecture Festival (WAF)" },
    { year: "2025", title: "Dezeen Awards", platform: "World Architecture Festival (WAF)" },
  ];

  const team = [
    { name: "Leo Ducan", role: "Principal Architect", img: "/vorta_studios_1779281524283.png" },
    { name: "Leo Varek", role: "Interior Design Director", img: "/bedroom_interior_1779281509422.png" },
    { name: "Mira Elan", role: "Landscape Architect", img: "/concrete_stairs_1779281572692.png" },
  ];

  const values = [
    {
      title: "CREATIVE DISCOVERY",
      icon: <PenTool className="w-5 h-5 text-black" />,
      desc: "We begin with immersive conversations to understand your spatial routines, aesthetic targets, and structural expectations.",
    },
    {
      title: "STRATEGIC DESIGN",
      icon: <Ruler className="w-5 h-5 text-black" />,
      desc: "Translating ideas into concrete shapes. Our draftsmen build 3D virtual walkthroughs and select high-end textures.",
    },
    {
      title: "FLAWLESS EXECUTION",
      icon: <Palette className="w-5 h-5 text-black" />,
      desc: "Craftsmanship meets strict engineering guidelines. We collaborate with master builders to secure full quality satisfaction.",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-white font-sans overflow-hidden"
    >
      {/* 1. HERO SECTION (DARK BACKGROUND) */}
      <section className="relative w-full min-h-screen flex flex-col justify-end bg-black text-white">
        {/* Background Grid Lines */}
        <GridLines theme="dark" />
        
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero_bg_1779281491581.png"
            alt="Architecture House in Forest"
            fill
            priority
            className="object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent" />
        </div>

        {/* Hero Content Grid */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-16 pt-32 pb-16 h-full flex flex-col justify-end mt-32">
          <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/20 pb-12 gap-12 md:gap-8">
            <div className="flex-1 max-w-4xl border-l border-white/20 pl-6 md:pl-10 relative">
              <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl lg:text-[90px] font-black uppercase tracking-tighter leading-[0.9] text-white"
              >
                &ldquo;WELCOME TO <br /> THE STUDIO.ARCH&rdquo;
              </motion.h1>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-white/80 text-lg md:text-2xl mt-8 max-w-2xl"
              >
                where design meets innovation. We craft spaces that inspire, blending creativity with purpose in every architectural detail.
              </motion.p>
            </div>
            
            <div className="hidden md:flex flex-col items-end border-r border-white/20 pr-10 pb-4 h-[200px] justify-between relative">
              <span className="text-white text-[10px] uppercase tracking-widest font-mono">[2026]</span>
              <span className="text-white text-[10px] uppercase tracking-widest font-mono absolute bottom-0 right-8 translate-y-full -rotate-90 origin-bottom-right whitespace-nowrap">SCROLL DOWN</span>
            </div>
          </div>
          
          <div className="pt-8 pl-6 md:pl-10">
             <HoverButton text="Get Consultation" onClick={() => router.push("/contact")} />
          </div>
        </div>
      </section>

      {/* 2. ABOUT SNIPPET / HISTORY */}
      <section className="relative py-24 bg-[#f4f4f4] text-black">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-0 border-x border-neutral-200">
          
          {/* Left Column */}
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={container}
            className="flex flex-col border-b lg:border-b-0 lg:border-r border-neutral-200 pr-0 lg:pr-12 pb-12 lg:pb-0"
          >
            <motion.h2 variants={fadeUp} className="text-5xl md:text-6xl font-black uppercase tracking-tight leading-[0.9] mb-12">
              DESIGN IS MADE <br /> IN UNIQUE CRAFT
            </motion.h2>
            <motion.div variants={fadeUp} className="relative aspect-[4/5] w-3/4 rounded-2xl overflow-hidden mb-12 shadow-sm border border-neutral-200">
              <Image src="/bedroom_interior_1779281509422.png" alt="Interior" fill className="object-cover" />
            </motion.div>
            <motion.div variants={fadeUp}>
              <HoverButton text="Contact Now" onClick={() => router.push("/contact")} />
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={container}
            className="flex flex-col pl-0 lg:pl-12 pt-12 lg:pt-0"
          >
            <motion.div variants={fadeUp} className="flex justify-start lg:justify-end w-full mb-12">
               <span className="text-[10px] uppercase tracking-widest border border-neutral-300 px-4 py-1.5 rounded-full font-bold">ABOUT US</span>
            </motion.div>
            <motion.div variants={fadeUp} className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden mb-12 shadow-sm border border-neutral-200">
              <Image src="/vorta_studios_1779281524283.png" alt="Modernist Villa" fill className="object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
            <motion.p variants={fadeUp} className="text-neutral-600 text-lg leading-relaxed max-w-md">
              We&apos;ve crafted over 600+ unique designs, each reflecting a deep commitment to creativity, functionality, and client vision. From residential masterpieces to commercial landmarks, our portfolio spans a diverse range of architectural styles.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 3. STATISTICS / AWARDS TABLE */}
      <section className="relative py-24 bg-[#0c0c0c] text-white">
        <GridLines theme="dark" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 border-x border-white/10">
          <div className="mb-16 border-b border-white/10 pb-12">
             <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">OUR PROUD MOMENTS</h2>
          </div>
          
          <div className="flex flex-col">
            <div className="grid grid-cols-1 md:grid-cols-4 py-4 border-b border-white/10 text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 mb-4">
               <div>YEAR</div>
               <div className="md:col-span-2">AWARD</div>
               <div className="md:text-right">PLATFORM</div>
            </div>
            {awards.map((award, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: i * 0.1 }}
                 className="grid grid-cols-1 md:grid-cols-4 py-8 border-b border-white/10 items-center gap-4 group hover:bg-white/5 transition-colors cursor-pointer"
               >
                 <div className="text-neutral-400 font-mono text-sm">[{award.year}]</div>
                 <div className="md:col-span-2 text-xl font-bold uppercase tracking-tight group-hover:text-neutral-300 transition-colors">{award.title}</div>
                 <div className="text-neutral-500 text-sm uppercase md:text-right font-medium">{award.platform}</div>
               </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TEAM SECTION */}
      <section className="relative py-24 bg-white text-black">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 border-x border-neutral-200">
          <div className="mb-20 text-center border-b border-neutral-200 pb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">CREATIVE CREW BEHIND</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className={`flex flex-col group ${
                  i === 0 ? "md:mt-16" : i === 2 ? "md:-mt-16" : ""
                }`}
              >
                 <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6 shadow-md border border-neutral-100">
                   <Image src={member.img} alt={member.name} fill className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                 </div>
                 <h3 className="text-2xl font-black uppercase tracking-tight">{member.name}</h3>
                 <span className="text-xs text-neutral-500 font-bold uppercase tracking-widest mt-1">{member.role}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PHILOSOPHY / VALUES */}
      <section className="relative py-32 bg-black text-white overflow-hidden border-t border-neutral-900">
        <div className="absolute inset-0 z-0">
           <Image src="/concrete_stairs_1779281572692.png" alt="Architecture" fill className="object-cover opacity-30" />
           <div className="absolute inset-0 bg-black/40" />
        </div>
        <GridLines theme="dark" />
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-center mb-24 drop-shadow-lg">FROM VISION TO EXECUTION</h2>

          <div className="flex flex-col md:flex-row justify-between items-center relative gap-8 md:gap-4 md:h-[600px]">
             {values.map((val, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  className={`w-full md:absolute md:w-[360px] bg-white text-black p-8 rounded-3xl shadow-2xl flex items-stretch gap-6 ${
                     i === 0 ? "md:bottom-0 md:left-0" :
                     i === 1 ? "md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2" :
                     "md:top-0 md:right-0"
                  }`}
                >
                   {/* Vertical Text */}
                   <div className="flex items-center justify-center border-r border-neutral-200 pr-6 shrink-0">
                      <span className="[writing-mode:vertical-rl] rotate-180 text-xl font-black tracking-[0.3em] text-neutral-300 uppercase whitespace-nowrap">
                        {val.title}
                      </span>
                   </div>
                   <div className="flex flex-col gap-4 justify-center">
                     <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center border border-neutral-200 shadow-sm shrink-0">
                        {val.icon}
                     </div>
                     <p className="text-sm text-neutral-600 font-medium leading-relaxed">{val.desc}</p>
                   </div>
                </motion.div>
             ))}
          </div>
        </div>
      </section>

    </motion.div>
  );
};
