"use client";

import React from "react";
import { ServiceTemplate } from "./ServiceTemplate";

export const LivingRoomDesign: React.FC = () => {
  return (
    <ServiceTemplate
      bgImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391043/livinghero_xnrzzt.webp"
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
      aboutImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391038/livingabout_q3m7v5.webp"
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
      featuresImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391040/livingfeatures1_dilxyq.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391041/livingfeatures2_j9zd2z.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391042/livingfeatures3_zna4wx.webp"
      ]}
      featuresImageAlt="Living room TV unit setup and modern feature wall decoration"
      benefits={[
        "Personalized Living Room Design",
        "Comfortable Seating Layouts",
        "Modern TV Unit & Feature Walls",
        "Smart Storage Solutions",
        "Elegant Lighting Design",
        "Premium Finishes & Décor"
      ]}
      benefitsImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391038/livingbenefits1_pnpf7l.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391040/livingbenefits2_cvay85.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391040/livingbenefits3_fomamw.webp"
      ]}
      benefitsImageAlt="Comfortable family lounge environment representing living room benefits"
    />
  );
};
