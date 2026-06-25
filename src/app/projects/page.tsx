import React from "react";
import type { Metadata } from "next";
import { Projects } from "@/components/Projects";

export const metadata: Metadata = {
  title: "Our Projects | Architectural & Interior Design Showcases",
  description: "Browse the curated portfolio of IVAS. From luxurious private villas to contemporary commercial spaces, explore our completed interior and architectural achievements.",
  keywords: [
    "interior design projects",
    "residential showcases",
    "commercial architecture",
    "design gallery",
    "private villa",
    "Dayasagar Aura",
    "Skyleaf"
  ],
  openGraph: {
    title: "Our Projects | Architectural & Interior Design Showcases",
    description: "Browse the curated portfolio of IVAS. From luxurious private villas to contemporary commercial spaces, explore our completed interior and architectural achievements.",
  }
};

export default function ProjectsPage() {
  return <Projects />;
}
