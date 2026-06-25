import React from "react";
import type { Metadata } from "next";
import { CommercialDesign } from "@/components/CommercialDesign";

export const metadata: Metadata = {
  title: "Commercial Space Design | Modern Office & Retail Interiors",
  description: "Optimize your workspace with modern commercial design solutions. We craft strategic, productive office and retail environments that inspire.",
  keywords: ["commercial design", "office interiors", "retail design", "workspace planning", "corporate interiors", "commercial architects"],
  openGraph: {
    title: "Commercial Space Design | Modern Office & Retail Interiors",
    description: "Optimize your workspace with modern commercial design solutions. We craft strategic, productive office and retail environments that inspire.",
  }
};

export default function CommercialDesignPage() {
  return <CommercialDesign />;
}
