import React from "react";
import type { Metadata } from "next";
import { About } from "@/components/About";

export const metadata: Metadata = {
  title: "About IVAS | Our Design Philosophy & Story",
  description: "Learn about IVAS Interiors, our commitment to quality, Vastu-integrated planning, and our journey in crafting spaces that balance purpose, function, and style.",
  keywords: [
    "design philosophy",
    "about IVAS",
    "interior designers",
    "architectural studio",
    "Vastu architecture",
    "space planning"
  ],
  openGraph: {
    title: "About IVAS | Our Design Philosophy & Story",
    description: "Learn about IVAS Interiors, our commitment to quality, Vastu-integrated planning, and our journey in crafting spaces that balance purpose, function, and style.",
  }
};

export default function AboutPage() {
  return <About />;
}
