import React from "react";
import type { Metadata } from "next";
import { RenovationRemodelling } from "@/components/RenovationRemodelling";

export const metadata: Metadata = {
  title: "Renovation & Remodelling | Space Makeovers by IVAS",
  description: "Transform outdated spaces into modern masterpieces. Expert home remodelling and commercial renovation services with premium finishes.",
  keywords: ["renovation and remodelling", "home makeover", "space renovation", "remodelling studio", "modern renovation", "premium upgrade"],
  openGraph: {
    title: "Renovation & Remodelling | Space Makeovers by IVAS",
    description: "Transform outdated spaces into modern masterpieces. Expert home remodelling and commercial renovation services with premium finishes.",
  }
};

export default function RenovationRemodellingPage() {
  return <RenovationRemodelling />;
}
