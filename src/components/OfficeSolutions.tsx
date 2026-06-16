"use client";

import React from "react";
import { ServiceTemplate } from "./ServiceTemplate";

export const OfficeSolutions: React.FC = () => {
  return (
    <ServiceTemplate
      bgImage="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop"
      bgImageAlt="Modern commercial office workspace interior layout design"
      heroTitle={
        <>
          OFFICE INTERIOR <br />
          <span className="text-stroke text-white font-normal italic">SOLUTIONS</span>
        </>
      }
      heroDescription="A well-designed office does more than look professional—it creates confidence in clients, improves employee productivity, and reflects the values of your business."
      aboutTag="[ THE FOUNDATION ]"
      aboutTitle="Designed for Productivity & Professional Growth"
      aboutDesc1="Your office is often the first place where clients experience your business. A thoughtfully designed reception area builds trust, organized workstations improve focus, comfortable meeting rooms encourage collaboration, and well-planned spaces help teams work more efficiently."
      aboutDesc2="Whether it's a startup office, corporate workspace, or co-working environment, we create interiors that support productivity while leaving a lasting impression."
      aboutImage="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1000&auto=format&fit=crop"
      aboutImageAlt="Professional office design and corporate interiors"
      philosophyTag="[ THE INSPIRATION ]"
      philosophyTitle="A Workspace That Inspires Success"
      philosophyDesc="When clients walk into your office, they immediately form an opinion about your company. A clean, modern, and professionally designed workspace creates confidence and credibility. At the same time, employees spend a significant part of their day at work, so the environment should feel comfortable, motivating, and functional. We design offices that help businesses make stronger impressions, improve workflow, and create better experiences for everyone who walks through the door."
      processTitle="FROM VISION TO REALITY"
      processSteps={[
        {
          step: "01",
          title: "Business Consultation",
          desc: "Understanding your team size, workflow, brand identity, and requirements.",
        },
        {
          step: "02",
          title: "Space Planning & Layout Design",
          desc: "Creating efficient layouts that maximize productivity and comfort.",
        },
        {
          step: "03",
          title: "3D Design & Visualization",
          desc: "Helping you visualize the office before execution begins.",
        },
        {
          step: "04",
          title: "Material & Furniture Selection",
          desc: "Choosing finishes, furniture, lighting, and branding elements.",
        },
        {
          step: "05",
          title: "Execution & Project Management",
          desc: "Ensuring smooth implementation with attention to every detail.",
        },
        {
          step: "06",
          title: "Final Handover",
          desc: "Delivering a fully functional and professionally designed office.",
        },
      ]}
      featuresTitle="Complete Office Interior Solutions"
      features={[
        {
          items: [
            "Space Planning & Layout Design",
            "Reception Area Design",
            "Workstation & Cabin Design",
            "Conference Room Design",
            "Glass Partitions & Office Cabins",
            "Modular Office Furniture",
            "False Ceiling & Lighting Design",
            "Corporate Branding & Signage",
            "Storage & Filing Solutions",
            "Acoustic & Soundproofing Solutions",
            "Flooring & Wall Finishes",
            "Turnkey Office Interior Execution"
          ]
        }
      ]}
      featuresImage="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop"
      featuresImageAlt="Modern office team workstation and glass meeting rooms layout"
      benefits={[
        "Professional First Impression",
        "Better Employee Productivity",
        "Smart Space Planning",
        "Modern & Functional Workspaces",
        "Brand-Focused Design",
        "End-to-End Execution"
      ]}
      benefitsImage="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop"
      benefitsImageAlt="Productive collaborative office environment representing solution benefits"
    />
  );
};
