import React from "react";
import type { Metadata } from "next";
import { ThreeDVisualization } from "@/components/ThreeDVisualization";

export const metadata: Metadata = {
  title: "3D Visualization & Virtual Renders | IVAS",
  description: "Visualize your space before construction begins. High-fidelity 3D modeling and photorealistic interior renders by IVAS.",
  keywords: ["3D visualization", "interior renders", "photorealistic rendering", "architectural walkthrough", "space planning", "3D design"],
  openGraph: {
    title: "3D Visualization & Virtual Renders | IVAS",
    description: "Visualize your space before construction begins. High-fidelity 3D modeling and photorealistic interior renders by IVAS.",
  }
};

export default function ThreeDVisualizationPage() {
  return <ThreeDVisualization />;
}
