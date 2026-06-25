"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";
import { useRouter } from "next/navigation";
import { Hero } from "./Hero/Hero";
import { SectionDivider } from "./SectionDivider";
import { CTASection } from "./CTASection";
import { SplitTextReveal } from "./SplitTextReveal";

export const About: React.FC = () => {
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-[#f7f4ef] font-sans overflow-x-clip"
    >
      {/* 1. HERO SECTION (SECTION 1) */}
      <Hero
        backgroundImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390885/abouthero_nhla8z.webp"
        imageAlt="Architecture House in Forest"
        subtitle="IVAS INTERIORS"
        titleNode={<>About IVAS</>}
        description="When you come home after a long day, your space should make you feel relaxed, comfortable, and at peace."
        rightNode={
          <div className="hidden md:flex flex-col items-end border-r border-white/20 pr-10 pb-4 h-[200px] justify-between relative">
            <span className="text-white text-[10px] uppercase tracking-widest font-mono">
              [2026]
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

      {/* 2. SECTION 2 — HOW IT STARTED */}
      <section className="relative py-14 bg-[#f7f4ef] text-black">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-x border-neutral-200">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 order-2 lg:order-1 relative aspect-4/3 w-full rounded-3xl overflow-hidden shadow-xl border border-neutral-200 group cursor-pointer"
          >
            <Image
              src="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390885/ourstory_uarxvy.webp"
              alt="Designer working at workspace with blueprints"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            {/* Tic-Tac-Toe Grid Overlay on Hover */}
            <div className="absolute inset-0 pointer-events-none z-10 scale-150 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 ease-[0.25,1,0.5,1]">
              {/* Vertical Lines */}
              <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/45" />
              <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/45" />
              {/* Horizontal Lines */}
              <div className="absolute top-1/3 left-0 right-0 h-px bg-white/45" />
              <div className="absolute top-2/3 left-0 right-0 h-px bg-white/45" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400 font-mono">
                {" "}
                [ OUR STORY ]
              </span>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[#5e4028] leading-tight">
                A Simple Thought, <br /> A Creative Journey
              </h2>
            </div>

            <div className="text-neutral-700 text-base md:text-lg leading-relaxed flex flex-col gap-4 font-normal">
              <p>
                One day, while observing different spaces, a simple thought came
                to mind — why do some interiors instantly feel inspiring and
                comfortable while others don&apos;t?
              </p>
              <p>
                That curiosity turned into a passion for creating spaces that
                blend beauty, functionality, and personality. What started as an
                idea soon evolved into IVAS INTERIORS, with a vision to
                transform ordinary spaces into extraordinary experiences through
                thoughtful design and quality craftsmanship.
              </p>
              <p className="text-neutral-600 font-medium">
                Today, we continue to create interiors that reflect the people
                who live and work in them.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      <SectionDivider />

      {/* 4. SECTION 4 — WHAT WE BELIEVE */}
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
              [ OUR PHILOSOPHY ]
            </span>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[#f7f4ef]">
              <SplitTextReveal text="What We Believe" mode="letter-stagger" />
            </h2>
          </motion.div>

          <p className="text-xl md:text-3xl font-light leading-relaxed max-w-4xl text-[#f7f4ef]/90 italic font-serif">
            <SplitTextReveal
              text={`"We believe your home should always feel special. Even after traveling and experiencing new places, coming back home should feel just as comforting, inspiring, and enjoyable. Great design isn't just about looks—it's about creating a space you love living in every day."`}
              delay={0.15}
              mode="blur-up"
            />
          </p>
        </div>
      </section>
      <SectionDivider />

      {/* 5. SECTION 5 — OUR APPROACH */}
      <section className="relative py-14 bg-[#f7f4ef] text-black">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-x border-neutral-200">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400 font-mono">
                [ OUR APPROACH ]
              </span>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[#5e4028] leading-tight">
                From Vision to Reality
              </h2>
            </div>

            <p className="text-neutral-700 text-lg leading-relaxed font-normal">
              Your home is where life happens—from relaxing in the living room
              with family to starting your day in the kitchen and finding peace
              in your pooja space.
            </p>
            <p className="text-neutral-700 text-lg leading-relaxed font-normal">
              That&apos;s why we thoughtfully design every corner of your home
              to feel comfortable, beautiful, and perfectly suited to your
              everyday lifestyle.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative aspect-4/3 w-full rounded-3xl overflow-hidden shadow-xl border border-neutral-200 group cursor-pointer"
          >
            <Image
              src="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390885/ourapproach_xmorj0.webp"
              alt="Beautiful modern living room and open plan kitchen"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            {/* Tic-Tac-Toe Grid Overlay on Hover */}
            <div className="absolute inset-0 pointer-events-none z-10 scale-150 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 ease-[0.25,1,0.5,1]">
              {/* Vertical Lines */}
              <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/45" />
              <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/45" />
              {/* Horizontal Lines */}
              <div className="absolute top-1/3 left-0 right-0 h-px bg-white/45" />
              <div className="absolute top-2/3 left-0 right-0 h-px bg-white/45" />
            </div>
          </motion.div>
        </div>
      </section>
      <SectionDivider />

      {/* 3. SECTION 3 — MEET OUR FOUNDERS */}
      <section className="relative py-14 bg-[#f7f4ef] text-black">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 border-x border-neutral-200">
          <div className="flex flex-col gap-2 mb-10 lg:text-center text-start">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400 font-mono">
              [ THE VISIONARIES ]
            </span>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[#5e4028]">
              MEET OUR FOUNDERS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {[
              {
                name: "Preet Patel",
                role: "Founder",
                desc: "Believes that great interiors should make everyday life more comfortable, organized, and enjoyable. With a focus on functionality and thoughtful design, every space is carefully planned to create the perfect balance between beauty and practicality.",
                img: "/founder_preet.png",
              },
              {
                name: "Khushi Patel",
                role: "Founder",
                desc: "Passionate about creating spaces that feel warm, welcoming, and personal. Every design is approached with creativity and attention to detail, ensuring that each space reflects the unique lifestyle and personality of the people who use it.",
                img: "/founder_khushi.png",
              },
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="flex flex-col group bg-white/40 border border-neutral-200 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-6 shadow-md border border-neutral-200">
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight text-[#5e4028]">
                  {member.name}
                </h3>
                <span className="text-xs text-[#5e4028]/75 font-bold uppercase tracking-widest mt-1 mb-3 block">
                  {member.role}
                </span>
                <p className="text-neutral-600 text-sm leading-relaxed font-normal font-sans">
                  {member.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />

      {/* 6. CTA SECTION */}
      <CTASection />
    </motion.div>
  );
};
