import React from "react";
import type { Metadata } from "next";
import { LivingRoomDesign } from "@/components/LivingRoomDesign";

export const metadata: Metadata = {
  title: "Living Room Design | Contemporary & Social Lounges",
  description: "Elevate your gathering spaces with elegant living room interiors, custom furniture arrangements, and modern lighting systems.",
  keywords: ["living room design", "lounge design", "contemporary living room", "custom sofa styling", "living room layout", "luxury lounge"],
  openGraph: {
    title: "Living Room Design | Contemporary & Social Lounges",
    description: "Elevate your gathering spaces with elegant living room interiors, custom furniture arrangements, and modern lighting systems.",
  }
};

export default function LivingRoomPage() {
  return <LivingRoomDesign />;
}
