import React from "react";
import type { Metadata } from "next";
import { TurnkeyInteriors } from "@/components/TurnkeyInteriors";

export const metadata: Metadata = {
  title: "Turnkey Interior Execution | Hassle-Free Construction",
  description: "End-to-end turnkey interior design and project management. We handle concept planning, sourcing, construction, and final styling.",
  keywords: ["turnkey interior execution", "hassle-free construction", "end-to-end interior design", "interior project management", "concept to completion", "luxury turnkey design"],
  openGraph: {
    title: "Turnkey Interior Execution | Hassle-Free Construction",
    description: "End-to-end turnkey interior design and project management. We handle concept planning, sourcing, construction, and final styling.",
  }
};

export default function TurnkeyInteriorsPage() {
  return <TurnkeyInteriors />;
}
