"use client";

import React from "react";
import { ServiceTemplate } from "./ServiceTemplate";

export const LivingRoomDesign: React.FC = () => {
  return (
    <ServiceTemplate
      bgImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop"
      bgImageAlt="Warm modern family living room design representing cozy inviting spaces"
      heroTitle={
        <>
          LIVING ROOM <br />
          <span className="text-stroke text-white font-normal italic">DESIGN</span>
        </>
      }
      heroDescription="The living room is where families gather, guests are welcomed, and memories are created. We design living spaces that feel warm, inviting, and impossible to leave."
      aboutTag="[ THE FIRST IMPRESSION ]"
      aboutTitle="Designed to Make Everyone Feel Welcome"
      aboutDesc1="Your living room creates the first impression of your home. It's the space where guests are welcomed, families spend quality time together, and special moments are shared. A thoughtfully designed living room should feel so comfortable and inviting that guests naturally want to stay longer, enjoy conversations, and leave with compliments about your beautiful home."
      aboutDesc2="From stylish furniture and feature walls to lighting, décor, and smart layouts, every detail is designed to create a lasting impression."
      aboutImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop"
      aboutImageAlt="Expert living room layout designs with TV units and custom walls"
      philosophyTag="[ THE LIFESTYLE ]"
      philosophyTitle="A Space People Love Spending Time In"
      philosophyDesc="Imagine inviting friends or family over and having them say, 'Your living room feels amazing,' or finding themselves comfortably sitting for hours because the space feels so welcoming. Whether it's family movie nights, festive celebrations, weekend gatherings, or casual conversations over tea, we create living rooms that bring people together and make every moment more enjoyable."
      processTitle="FROM VISION TO REALITY"
      processSteps={[
        {
          step: "01",
          title: "Consultation & Lifestyle Understanding",
          desc: "Learning how you use your living room and entertain guests.",
        },
        {
          step: "02",
          title: "Layout & Seating Planning",
          desc: "Designing comfortable and functional seating arrangements.",
        },
        {
          step: "03",
          title: "3D Design & Visualization",
          desc: "Helping you see the final design before execution.",
        },
        {
          step: "04",
          title: "Material & Décor Selection",
          desc: "Selecting furniture, finishes, lighting, and decorative elements.",
        },
        {
          step: "05",
          title: "Execution & Installation",
          desc: "Ensuring quality craftsmanship in every detail.",
        },
        {
          step: "06",
          title: "Final Styling & Handover",
          desc: "Creating a living room that's ready to impress.",
        },
      ]}
      featuresTitle="Thoughtfully Designed Living Spaces"
      features={[
        {
          items: [
            "Sofa Set Design",
            "TV Unit Design",
            "Center & Coffee Tables",
            "Accent Wall Design",
            "Wall Panelling & Wallpaper",
            "False Ceiling Design",
            "Ceiling & Decorative Lighting",
            "Curtains & Blinds",
            "Display Shelves & Cabinets",
            "Flooring Design",
            "Rugs & Carpets",
            "Artwork & Decorative Elements",
            "Indoor Plants & Mirrors",
            "Comfortable Seating Arrangements",
            "Smart Storage Solutions"
          ]
        }
      ]}
      featuresImage="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=800&auto=format&fit=crop"
      featuresImageAlt="Living room TV unit setup and modern feature wall decoration"
      benefits={[
        "Personalized Living Room Design",
        "Comfortable Seating Layouts",
        "Modern TV Unit & Feature Walls",
        "Smart Storage Solutions",
        "Elegant Lighting Design",
        "Premium Finishes & Décor"
      ]}
      benefitsImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop"
      benefitsImageAlt="Comfortable family lounge environment representing living room benefits"
    />
  );
};
