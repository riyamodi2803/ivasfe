import React from "react";
import type { Metadata } from "next";
import { OfficeSolutions } from "@/components/OfficeSolutions";

export const metadata: Metadata = {
  title: "Office Interior Solutions | Ergonomic Workspaces",
  description: "Design a high-productivity workspace with ergonomic layouts, acoustic planning, and premium materials designed for efficiency.",
  keywords: ["office interior solutions", "ergonomic workspaces", "corporate design", "acoustic layout", "modern workspace", "productive offices"],
  openGraph: {
    title: "Office Interior Solutions | Ergonomic Workspaces",
    description: "Design a high-productivity workspace with ergonomic layouts, acoustic planning, and premium materials designed for efficiency.",
  }
};

export default function OfficeSolutionsPage() {
  return <OfficeSolutions />;
}
