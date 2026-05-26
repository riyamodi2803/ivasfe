"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GridLines } from "./GridLines";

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

export const StatsGrid: React.FC = () => {
  const stats = [
    { label: "HAPPY CLIENTS", val: "100+" },
    { label: "PROJECTS DELIVERED", val: "20+" },
    { label: "EXPERIENCE YEARS", val: "2+" },
    { label: "SATISFACTION", val: "99.99%" },
  ];

  return (
    <section className="relative py-14 bg-[#f7f4ef] text-[#5e4028]">
      <GridLines theme="light" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="flex flex-col gap-1 border-l border-neutral-200 pl-3 sm:pl-6"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
              {stat.label}
            </span>
            <span className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tighter text-[#5e4028]">
              <CountUp value={stat.val} />
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
