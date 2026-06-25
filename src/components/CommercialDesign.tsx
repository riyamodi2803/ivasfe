"use client";

import React from "react";
import { ServiceTemplate } from "./ServiceTemplate";

export const CommercialDesign: React.FC = () => {
  return (
    <ServiceTemplate
      bgImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390998/commercialhero_ap6akm.webp"
      bgImageAlt="Modern commercial glass architectural building representing business space excellence"
      heroTitle={
        <>
          COMMERCIAL <br />
          <span className="text-stroke text-white font-normal italic">INTERIOR DESIGN</span>
        </>
      }
      heroDescription="Create a space that makes a powerful first impression, strengthens your brand, and delivers exceptional experiences for clients, customers, and employees."
      aboutTag="[ THE IMPACT ]"
      aboutTitle="Designed for Businesses That Want to Stand Out"
      aboutDesc1="Your commercial space speaks about your business before you do. Whether it's an office where clients meet your team, a café where customers decide to stay, a showroom that showcases your products, or a clinic where cleanliness builds trust, every detail matters."
      aboutDesc2="We design commercial interiors that combine functionality, aesthetics, comfort, and brand identity to create spaces people remember and enjoy."
      aboutImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390995/commercialabout_ileh90.webp"
      aboutImageAlt="Beautiful modern commercial office interior layout design"
      philosophyTag="[ BRAND TRANSFORMATION ]"
      philosophyTitle="Spaces That Create Lasting Impressions"
      philosophyDesc="A client's first impression often starts the moment they walk into your office. A well-designed workplace builds confidence and professionalism. In cafés and restaurants, customers are drawn not only by the food but also by the atmosphere and experience. In clinics and hospitals, clean and organized interiors help patients feel comfortable and reassured. No matter the industry, thoughtful interior design helps businesses attract more people, improve experiences, and build stronger connections."
      processTitle="FROM CONCEPT TO COMPLETION"
      processSteps={[
        {
          step: "01",
          title: "Discovery & Consultation",
          desc: "Understanding your business goals, brand identity, and operational needs.",
        },
        {
          step: "02",
          title: "Space Planning & Strategy",
          desc: "Creating layouts that maximize functionality and efficiency.",
        },
        {
          step: "03",
          title: "Design & Visualization",
          desc: "Developing concepts and realistic 3D visualizations.",
        },
        {
          step: "04",
          title: "Material & Finish Selection",
          desc: "Selecting materials, furniture, lighting, and finishes that match your brand.",
        },
        {
          step: "05",
          title: "Execution & Project Management",
          desc: "Ensuring quality execution with attention to every detail.",
        },
        {
          step: "06",
          title: "Final Handover",
          desc: "Delivering a polished commercial space ready for business.",
        },
      ]}
      featuresTitle="Commercial Spaces We Design"
      features={[
        {
          items: [
            "Office Interiors",
            "Corporate Offices",
            "Co-working Spaces",
            "Retail Stores & Showrooms",
            "Restaurants & Cafes",
            "Hotels & Resorts",
            "Salons & Spas",
            "Clinics & Hospitals",
            "Educational Institutes",
            "Banks & Financial Offices",
            "Shopping Malls",
            "Gyms & Fitness Centers"
          ]
        }
      ]}
      featuresImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390997/commercialfeatures1_nng9xb.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390996/commercialbenefits2_f3bnd2.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390997/commercialfeatures3_shv5ui.webp"
      ]}
      featuresImageAlt="Modern office corporate building workspaces representation"
      benefits={[
        "Strong First Impressions",
        "Brand-Focused Design",
        "Smart Space Planning",
        "Better Customer Experience",
        "Enhanced Workplace Productivity",
        "End-to-End Project Execution"
      ]}
      benefitsImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390995/commercialbenefits1_dxvqht.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390996/commercialbenefits2_f3bnd2.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390996/commercialbenefits3_bxmvqt.webp"
      ]}
      benefitsImageAlt="Meeting room with conference setup representing client trust benefits"
    />
  );
};
