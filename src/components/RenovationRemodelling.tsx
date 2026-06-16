"use client";

import React from "react";
import { ServiceTemplate } from "./ServiceTemplate";

export const RenovationRemodelling: React.FC = () => {
  return (
    <ServiceTemplate
      bgImage="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=1600&auto=format&fit=crop"
      bgImageAlt="Modern residential renovation makeover showing new home upgrades"
      heroTitle={
        <>
          RENOVATION & <br />
          <span className="text-stroke text-white font-normal italic">REMODELING</span>
        </>
      }
      heroDescription="Love your home but feel it needs a fresh start? We transform outdated spaces into modern, functional, and beautiful interiors without changing the memories attached to them."
      aboutTitle="Give Your Space a New Life"
      aboutDesc1="Sometimes you don't need a new home—you just need a better version of your current one. Whether it's an old kitchen that feels cramped, a living room that looks outdated, a bedroom that lacks storage, or an office that no longer supports your workflow, renovation can completely transform the way you experience your space. We upgrade interiors while keeping your budget, lifestyle, and future needs in mind."
      aboutDesc2="Our upgrades optimize layouts and incorporate modern smart-home storage solutions seamlessly."
      aboutImage="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=1000&auto=format&fit=crop"
      aboutImageAlt="Professional remodeling design updates"
      philosophyTitle="Keep the Memories, Upgrade the Experience"
      philosophyDesc="Your home may hold years of memories, but that doesn't mean you have to live with outdated designs. Imagine walking into your renovated home and feeling like you've moved into a brand-new space. From modern kitchens and stylish living rooms to upgraded bedrooms and functional workspaces, we help transform existing spaces into environments you'll love for years to come."
      processTitle="FROM OLD TO OUTSTANDING"
      processSteps={[
        {
          step: "01",
          title: "Site Assessment & Consultation",
          desc: "Understanding your existing space and renovation goals.",
        },
        {
          step: "02",
          title: "Design & Planning",
          desc: "Creating layouts and concepts for the upgraded space.",
        },
        {
          step: "03",
          title: "Material Selection",
          desc: "Choosing finishes, fixtures, furniture, and décor elements.",
        },
        {
          step: "04",
          title: "Renovation & Execution",
          desc: "Managing demolition, upgrades, and construction work.",
        },
        {
          step: "05",
          title: "Quality Checks & Finishing",
          desc: "Ensuring every detail meets our quality standards.",
        },
        {
          step: "06",
          title: "Final Reveal & Handover",
          desc: "Delivering a refreshed space that's ready to enjoy.",
        },
      ]}
      featuresTitle="Complete Renovation & Remodeling Services"
      features={[
        {
          items: [
            "Home Renovation",
            "Office Renovation",
            "Kitchen Remodeling",
            "Bathroom Remodeling",
            "Living Room Makeover",
            "Bedroom Upgrades",
            "Space Reconfiguration",
            "Flooring Replacement",
            "False Ceiling Upgrades",
            "Electrical & Plumbing Upgrades",
            "Painting & Wall Finishes",
            "Furniture & Storage Enhancements",
            "Lighting Improvements",
            "Structural Modifications (Where Applicable)"
          ]
        }
      ]}
      featuresImage="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop"
      featuresImageAlt="Active construction remodeling work upgrading home ceilings and walls"
      benefits={[
        "Modern Space Transformation",
        "Better Functionality",
        "Increased Property Value",
        "Smart Space Utilization",
        "Updated Materials & Finishes",
        "Hassle-Free Renovation"
      ]}
      benefitsImage="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=800&auto=format&fit=crop"
      benefitsImageAlt="Beautiful newly renovated living room space representing property value benefits"
    />
  );
};
