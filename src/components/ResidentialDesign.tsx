"use client";

import React from "react";
import { ServiceTemplate } from "./ServiceTemplate";

export const ResidentialDesign: React.FC = () => {
  return (
    <ServiceTemplate
      bgImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391175/residentialhero_bgz1qs.webp"
      bgImageAlt="Modern villa interior living area represent residential architecture excellence"
      heroTitle={
        <>
          RESIDENTIAL <br />
          <span className="text-stroke text-white font-normal italic">INTERIOR DESIGN</span>
        </>
      }
      heroDescription="Transform your house into a beautifully designed home that reflects your lifestyle, personality, and everyday needs."
      aboutTag="[ COMFORT & FUNCTION ]"
      aboutTitle="Designed for Comfortable Everyday Living"
      aboutDesc1="From welcoming living rooms and relaxing bedrooms to functional kitchens, elegant dining areas, modern bathrooms, customized furniture, thoughtful lighting, balanced color schemes, and smart space planning, we design every corner of your home to create a seamless and enjoyable living experience."
      aboutDesc2=""
      aboutImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391170/residentialabout_ezsacl.webp"
      aboutImageAlt="Living room interior design representing comfortable everyday living"
      philosophyTag="[ SPACES CRAFTED FOR YOU ]"
      philosophyTitle="Spaces Crafted Around Your Lifestyle"
      philosophyDesc="Whether it's creating a kitchen you'll love spending time in, a bedroom that helps you unwind, or a living room where family gathers together, our designs combine comfort, functionality, and timeless aesthetics to enhance everyday living."
      processTitle="FROM VISION TO REALITY"
      processSteps={[
        {
          step: "01",
          title: "Consultation",
          desc: "Understanding your lifestyle, requirements, and vision.",
        },
        {
          step: "02",
          title: "Design Planning",
          desc: "Creating layouts, concepts, and space plans.",
        },
        {
          step: "03",
          title: "3D Visualization",
          desc: "Helping you visualize the final outcome.",
        },
        {
          step: "04",
          title: "Material Selection",
          desc: "Choosing finishes, furniture, colors, and lighting.",
        },
        {
          step: "05",
          title: "Execution",
          desc: "Managing every detail with precision and quality.",
        },
        {
          step: "06",
          title: "Final Handover",
          desc: "Delivering a beautifully finished home.",
        },
      ]}
      featuresTitle="Key Features"
      features={[
        {
          items: [
            "Living Room Design",
            "Bedroom Design",
            "Modular Kitchen Design",
            "Dining Area Planning",
            "Bathroom Design",
            "Customized Furniture",
            "Lighting Design",
            "Color & Material Selection",
            "Space Optimization",
            "Vastu-Friendly Layouts"
          ]
        }
      ]}
      featuresImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391172/residentialfeatures1_m0aq2w.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391173/residentialfeatures2_otvxbo.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391174/residentialfeatures3_lrh9is.webp"
      ]}
      featuresImageAlt="Beautiful residential interior living space showcase"
      benefits={[
        "Personalized Home Design",
        "Vastu-Based Planning",
        "Smart Space Utilization",
        "Functional & Elegant Interiors",
        "Premium Materials & Finishes",
        "End-to-End Execution",
        "Transparent Budget & Pricing",
        "Bespoke Furniture Solutions",
        "Quality & Durability Assurance"
      ]}
      benefitsImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391168/resedentialbenefits1_lmgyy1.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391171/residentialbenefits2_xo37k0.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391169/resedentialbenefits3_isvsgi.webp"
      ]}
      benefitsImageAlt="Cozy residential dining layout representing quality design benefits"
    />
  );
};
