import React from "react";
import type { Metadata } from "next";
import { HomePageClient } from "@/components/HomePageClient";

export const metadata: Metadata = {
  title: "IVAS | Modern Interior Design & Architecture Studio",
  description: "IVAS designs premium, functional, and aesthetic residential, commercial, and turnkey spaces. Explore our projects and transform your space today.",
  keywords: [
    "interior design",
    "architecture",
    "residential design",
    "commercial interiors",
    "modular kitchen",
    "luxury villa",
    "turnkey interiors",
    "IVAS",
    "Ahmedabad"
  ],
  openGraph: {
    title: "IVAS | Modern Interior Design & Architecture Studio",
    description: "IVAS designs premium, functional, and aesthetic residential, commercial, and turnkey spaces. Explore our projects and transform your space today.",
    type: "website",
    url: "https://ivas.co.in", // Placeholder or dynamic if needed
  }
};

export default function RootPage() {
  return <HomePageClient />;
}
