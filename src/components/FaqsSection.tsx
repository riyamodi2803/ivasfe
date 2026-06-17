"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { GridLines } from "./GridLines";
import { SplitTextReveal } from "./SplitTextReveal";

export const FaqsSection: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "How long does an interior project take?",
      a: "Project timelines depend on the size and complexity of the project. Most projects are completed within 4–12 weeks.",
    },
    {
      q: "Do you provide 3D designs before execution?",
      a: "Yes. We provide realistic 3D visualizations before starting the execution process.",
    },
    {
      q: "Do you handle turnkey projects?",
      a: "Yes. We provide complete turnkey interior solutions from design to final execution.",
    },
    {
      q: "Can you work within my budget?",
      a: "Absolutely. We customize designs, materials, and solutions according to your budget and requirements.",
    },
    {
      q: "Which areas do you serve?",
      a: "We provide interior design services for residential and commercial projects across multiple locations.",
    },
  ];

  return (
    <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028]">
      <GridLines theme="light" />
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-16">
        <div className="text-start lg:text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-400">
            [ HAVE QUESTIONS? ]
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase mt-2">
            <SplitTextReveal text="FREQUENTLY ASKED" mode="letter-stagger" />{" "}
            <span className="text-stroke-brand inline-block">
              <SplitTextReveal text="QUESTIONS" mode="letter-stagger" delay={0.18} />
            </span>
          </h2>
        </div>

        <div className="flex flex-col gap-2">
          {faqs.map((faq, idx) => {
            const active = activeFaq === idx;
            return (
              <div
                key={idx}
                onMouseEnter={() => setActiveFaq(idx)}
                onMouseLeave={() => setActiveFaq(null)}
                className="  border-b-2 border-black overflow-hidden hover:border-black transition-all duration-300"
              >
                <button
                  onClick={() => setActiveFaq(active ? null : idx)}
                  className="w-full flex justify-between items-center text-left py-5 px-6 font-bold text-base text-[#5e4028] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <div className="w-8 h-8 rounded-full border-[#5e4028]/10 flex items-center justify-center bg-[#f7f4ef] text-[#5e4028] shrink-0 transition-transform duration-300">
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        active ? "rotate-180 text-[#5e4028]" : ""
                      }`}
                    />
                  </div>
                </button>

                <motion.div
                  initial={false}
                  animate={{ height: active ? "auto" : 0 }}
                  transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-1 text-sm text-neutral-700 leading-relaxed font-medium">
                    {faq.a}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
