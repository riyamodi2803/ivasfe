import React from "react";
import type { Metadata } from "next";
import { ModularKitchen } from "@/components/ModularKitchen";

export const metadata: Metadata = {
  title: "Modular Kitchen Design | Smart & Precision Kitchens",
  description: "Discover smart modular kitchen designs with precision engineering, ergonomic layouts, and custom storage solutions by IVAS.",
  keywords: ["modular kitchen", "kitchen design", "smart kitchen", "precision kitchen", "custom cabinets", "ergonomic kitchen"],
  openGraph: {
    title: "Modular Kitchen Design | Smart & Precision Kitchens",
    description: "Discover smart modular kitchen designs with precision engineering, ergonomic layouts, and custom storage solutions by IVAS.",
  }
};

export default function ModularKitchenPage() {
  return <ModularKitchen />;
}
