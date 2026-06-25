import React from "react";
import type { Metadata } from "next";
import { ResidentialDesign } from "@/components/ResidentialDesign";

export const metadata: Metadata = {
  title: "Residential Design | Bespoke Living Spaces by IVAS",
  description: "Bespoke luxury home interior design. We design custom living rooms, comfortable bedrooms, and functional spaces tailored to your family's lifestyle.",
  keywords: ["residential design", "luxury home interior", "bespoke living", "custom spaces", "house interior planning", "modern house layout"],
  openGraph: {
    title: "Residential Design | Bespoke Living Spaces by IVAS",
    description: "Bespoke luxury home interior design. We design custom living rooms, comfortable bedrooms, and functional spaces tailored to your family's lifestyle.",
  }
};

export default function ResidentialDesignPage() {
  return <ResidentialDesign />;
}
