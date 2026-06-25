import React from "react";
import type { Metadata } from "next";
import { FurnitureDesign } from "@/components/FurnitureDesign";

export const metadata: Metadata = {
  title: "Bespoke Furniture Design | Artisanal Custom Woodwork",
  description: "Custom handcrafted furniture. From dining tables to storage cabinets, we create bespoke furniture pieces designed for durability and elegance.",
  keywords: ["furniture design", "custom woodwork", "handcrafted furniture", "bespoke joinery", "luxury furniture", "custom cabinets"],
  openGraph: {
    title: "Bespoke Furniture Design | Artisanal Custom Woodwork",
    description: "Custom handcrafted furniture. From dining tables to storage cabinets, we create bespoke furniture pieces designed for durability and elegance.",
  }
};

export default function FurnitureDesignPage() {
  return <FurnitureDesign />;
}
