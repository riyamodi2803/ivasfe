import React from "react";
import type { Metadata } from "next";
import { BedroomDesign } from "@/components/BedroomDesign";

export const metadata: Metadata = {
  title: "Luxury Bedroom Design | Serene & Comfortable Suites",
  description: "Create your serene retreat with premium bedroom designs, custom headboards, lighting configurations, and cozy styling by IVAS.",
  keywords: ["bedroom design", "luxury master bedroom", "custom headboard", "bedroom lighting", "serene suite", "home interiors"],
  openGraph: {
    title: "Luxury Bedroom Design | Serene & Comfortable Suites",
    description: "Create your serene retreat with premium bedroom designs, custom headboards, lighting configurations, and cozy styling by IVAS.",
  }
};

export default function BedroomDesignPage() {
  return <BedroomDesign />;
}
