"use client";

import React from "react";
import { ServiceTemplate } from "./ServiceTemplate";

export const BedroomDesign: React.FC = () => {
  return (
    <ServiceTemplate
      bgImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390980/bedroomhero_apvwcc.webp"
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
      aboutImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390976/bedroomabout_jnglmd.webp"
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
      featuresImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390978/bedroomfeatures1_fjb6mb.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390978/bedroomfeatures2_whiedq.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390979/bedroomfeatures3_bn7fpr.webp"
      ]}
      featuresImageAlt="Modern bedroom wardrobe details and custom layout elements"
      benefits={[
        "Personalized Bedroom Design",
        "Smart Storage Solutions",
        "Modern Wardrobe Planning",
        "Comfortable & Functional Layouts",
        "Premium Finishes & Materials",
        "Relaxing Atmosphere"
      ]}
      benefitsImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390976/bedroombenefits1_ev3rah.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390977/bedroombenefits2_chnrja.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390977/bedroombenefits3_gdh6da.webp"
      ]}
      benefitsImageAlt="Relaxing master bedroom cozy bed and lighting layout"
    />
  );
};
