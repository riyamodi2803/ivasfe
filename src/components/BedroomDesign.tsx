"use client";

import React from "react";
import { ServiceTemplate } from "./ServiceTemplate";

export const BedroomDesign: React.FC = () => {
  return (
    <ServiceTemplate
      bgImage="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1600&auto=format&fit=crop"
      bgImageAlt="Luxury master bedroom interior layout design"
      heroTitle={
        <>
          BEDROOM INTERIOR <br />
          <span className="text-stroke text-white font-normal italic">DESIGN</span>
        </>
      }
      heroDescription="Your bedroom should be the most comfortable space in your home—a place where you can relax, unwind, and recharge after a long day."
      aboutTag="[ THE HAVEN ]"
      aboutTitle="Designed for Rest, Comfort & Everyday Living"
      aboutDesc1="After 5–6 days of traveling and staying in different places, coming back to your own bedroom should feel just as special. It should instantly make you feel relaxed, comfortable, and at home."
      aboutDesc2="From cozy bed designs and spacious wardrobes to calming colours, smart storage, perfect lighting, study spaces, and personalized furniture, every detail is thoughtfully designed to create a bedroom you'll always love coming back to."
      aboutImage="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1000&auto=format&fit=crop"
      aboutImageAlt="Expert master bedroom layout"
      philosophyTag="[ PERSONALIZED SANCTUARY ]"
      philosophyTitle="A Space That Helps You Unwind"
      philosophyDesc="Your bedroom is the most personal space in your home, and it should reflect your personality, lifestyle, and comfort needs. Whether you prefer a clean modern look, a warm traditional style, or a sleek minimalist design, we design bedrooms that help you escape daily stress and enjoy peaceful rest."
      processTitle="FROM VISION TO REALITY"
      processSteps={[
        {
          step: "01",
          title: "Consultation & Requirement Gathering",
          desc: "Understanding your storage needs, comfort preferences, and style.",
        },
        {
          step: "02",
          title: "Space Planning & Layout Design",
          desc: "Designing furniture layouts that maximize space and comfort.",
        },
        {
          step: "03",
          title: "3D Design & Visualization",
          desc: "Helping you visualize your bedroom design before execution.",
        },
        {
          step: "04",
          title: "Material & Finish Selection",
          desc: "Choosing wardrobe finishes, bed designs, and lighting.",
        },
        {
          step: "05",
          title: "Manufacturing & Installation",
          desc: "Precision-built wardrobes and beds installed with care.",
        },
        {
          step: "06",
          title: "Final Styling & Handover",
          desc: "Delivering a comfortable, relaxing, and organized bedroom.",
        },
      ]}
      featuresTitle="Thoughtfully Designed Bedroom Spaces"
      features={[
        {
          items: [
            "Bed Design (With & Without Storage)",
            "Wardrobe Design (Sliding & Openable)",
            "Walk-in Wardrobe Design",
            "Dressing Table & Mirror",
            "Study Table & Home Office Setup",
            "TV Unit Design for Bedroom",
            "Side Tables & Bed Back Panel",
            "False Ceiling & Lighting Design",
            "Wall Panelling & Wallpaper",
            "Window Seating & Daybeds",
            "Bookshelves & Display Units",
            "Smart Wardrobe Organizers",
            "Curtains & Blinds Selection",
            "Comfortable Flooring Options",
            "Smart Storage Solutions"
          ]
        }
      ]}
      featuresImage="https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=800&auto=format&fit=crop"
      featuresImageAlt="Modern bedroom wardrobe details and custom layout elements"
      benefits={[
        "Personalized Bedroom Design",
        "Smart Storage Solutions",
        "Modern Wardrobe Planning",
        "Comfortable & Functional Layouts",
        "Premium Finishes & Materials",
        "Relaxing Atmosphere"
      ]}
      benefitsImage="https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800&auto=format&fit=crop"
      benefitsImageAlt="Relaxing master bedroom cozy bed and lighting layout"
    />
  );
};
