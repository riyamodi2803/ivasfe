"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { HomeHero } from "@/components/HomeHero";
import { AboutSnippet } from "@/components/AboutSnippet";
import { StatsGrid } from "@/components/StatsGrid";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { ServicesSection } from "@/components/ServicesSection";
import { WorkingProcess } from "@/components/WorkingProcess";
import { PortfolioSection } from "@/components/PortfolioSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqsSection } from "@/components/FaqsSection";
import { GetInTouchSection } from "@/components/GetInTouchSection";
import { ScrollingMarquee } from "@/components/ScrollingMarquee";
import { SectionDivider } from "@/components/SectionDivider";

export default function RootPage() {
  const router = useRouter();

  const handlePageChange = (pageId: string) => {
    if (pageId === "home") {
      router.push("/");
    } else if (pageId === "contact") {
      router.push("/contact");
    } else {
      router.push(`/${pageId}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-[#f7f4ef] font-sans"
    >
      {/* 1. Hero Cover */}
      <HomeHero onPageChange={handlePageChange} />
      <SectionDivider />

      {/* 2. Who We Are */}
      <AboutSnippet onPageChange={handlePageChange} />
      <SectionDivider />

      {/* 3. Performance Metrics */}
      <StatsGrid />
      <SectionDivider />

      {/* 4. Why Choose Us */}
      <WhyChooseUs />
      <SectionDivider />

      {/* 5. Our Services list */}
      <ServicesSection />
      <SectionDivider />

      {/* 6. Execution Stages */}
      <WorkingProcess />
      <SectionDivider />

      {/* 7. Gallery showcases */}
      <PortfolioSection onPageChange={handlePageChange} />
      <SectionDivider />

      {/* 8. Customer reviews */}
      <TestimonialsSection />
      <SectionDivider />

      {/* 9. FAQs section */}
      <FaqsSection />
      <SectionDivider />

      {/* 10. Get In Touch section */}
      <GetInTouchSection />
      <SectionDivider />

      {/* 11. Page ticker marquee */}
      <ScrollingMarquee />
    </motion.div>
  );
}
