import React from "react";
import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";

export const metadata: Metadata = {
  title: "Contact IVAS | Book Your Design Consultation",
  description: "Ready to transform your space? Contact IVAS Interiors to schedule a consultation. Let's collaborate on your next residential, commercial, or modular project.",
  keywords: [
    "contact interior designers",
    "design consultation",
    "hire architects",
    "IVAS contact",
    "interior design consultation",
    "Ahmedabad"
  ],
  openGraph: {
    title: "Contact IVAS | Book Your Design Consultation",
    description: "Ready to transform your space? Contact IVAS Interiors to schedule a consultation. Let's collaborate on your next residential, commercial, or modular project.",
  }
};

export default function Contact() {
  return <ContactPage />;
}
