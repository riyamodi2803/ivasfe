"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";
import { useRouter } from "next/navigation";

export const BlogSingle: React.FC = () => {
  const router = useRouter();

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-white font-sans overflow-hidden text-black"
    >
      {/* 1. HERO SECTION (DARK BACKGROUND) */}
      <section className="relative w-full h-[50vh] md:h-[60vh] flex flex-col justify-end p-6 md:p-16 bg-black text-white">
        <GridLines theme="dark" />
        <div className="absolute inset-0 z-0">
          <Image
            src="/bedroom_interior_1779281509422.png"
            alt="Blog article workspace detail design"
            fill
            priority
            className="object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-5xl">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2"
          >
            <span>Workplace Design</span>
            <span>•</span>
            <span>May 18, 2026</span>
          </motion.div>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-none text-white"
          >
            MINIMALIST LAYOUTS <br />
            <span className="text-stroke">IN TOKYO OFFICES</span>
          </motion.h1>
        </div>
      </section>

      {/* 2. ARTICLE CONTENT (WHITE BACKGROUND) */}
      <section className="relative py-24 bg-white text-black">
        <GridLines theme="light" />
        <div className="relative z-10 w-full max-w-3xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1 }
            }}
            className="flex flex-col gap-6 text-sm md:text-base leading-relaxed text-neutral-700 font-sans"
          >
            <motion.p variants={fadeUp} className="font-semibold text-black text-lg">
              Tokyo workspaces have undergone a rapid design transformation. As real estate densities reach peak capacities, architectural firms must combine utility, privacy, and community flow into single rooms.
            </motion.p>
            <motion.p variants={fadeUp}>
              Traditional high-partition office grids are being replaced by adaptive, fluid work tables. Timbers, glass partitions, and raw acoustics panels are utilized to designate spaces without isolating workers.
            </motion.p>

            <motion.blockquote variants={fadeUp} className="border-l-4 border-black pl-6 my-6 italic text-black font-medium text-lg">
              &ldquo;Architecture isn&apos;t just about constructing walls; it&apos;s about framing spaces where human interaction thrives naturally.&rdquo;
            </motion.blockquote>

            <motion.h2 variants={fadeUp} className="text-xl font-bold uppercase text-black mt-4">
              1. Adaptable Space Segregation
            </motion.h2>
            <motion.p variants={fadeUp}>
              Adaptive sliding screens have emerged as a primary solution. These screens allow large meeting desks to transform instantly into private call booths. This flexibility reduces required square footage while improving office ergonomics.
            </motion.p>
            <motion.p variants={fadeUp}>
              We prioritize sustainable materials—recycled cork and local timbers—securing high-performance acoustic absorption while keeping texture variations appealing.
            </motion.p>
          </motion.div>

          <div className="border-t border-neutral-200 mt-16 pt-12 flex justify-between items-center">
            <span className="text-xs text-neutral-450 uppercase font-bold">
              Written by Studio.Arch Editorial Team
            </span>
            <HoverButton
              text="View All Articles"
              onClick={() => router.push("/blogs")}
              className="text-black hover:text-neutral-500"
            />
          </div>
        </div>
      </section>
    </motion.div>
  );
};
