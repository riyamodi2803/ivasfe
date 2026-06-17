"use client";

import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { GridLines } from "./GridLines";
import { HoverButton } from "./HoverButton";

export const CTASection: React.FC = () => {
  const router = useRouter();

  return (
    <section className="relative py-2 lg:py-14 bg-[#f7f4ef] text-[#5e4028] overflow-hidden">
      <GridLines theme="light" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 border-x border-neutral-200 text-start lg:text-center flex flex-col items-start lg:items-center py-12">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-neutral-400 font-bold font-mono mb-4"
        >
          [ CONTACT US ]
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black uppercase tracking-tight max-w-3xl mb-6 leading-tight text-[#5e4028]"
        >
          READY TO TRANSFORM <br /> YOUR SPACE?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-neutral-700 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed font-normal"
        >
          Whether it is a home renovation, office fit-out, or complete turnkey project — let us start with a free consultation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex justify-start lg:justify-center w-full"
        >
          <HoverButton
            text="Get Consultation"
            onClick={() => router.push("/contact")}
          />
        </motion.div>
      </div>
    </section>
  );
};
