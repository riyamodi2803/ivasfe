"use client";

import React from "react";
import { ServiceTemplate } from "./ServiceTemplate";

export const TurnkeyInteriors: React.FC = () => {
  return (
    <ServiceTemplate
      bgImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391198/turnkeyhero_zgqzkc.webp"
      bgImageAlt="Complete luxury home turnkey interior styling project execution"
      heroTitle={
        <>
          TURNKEY INTERIOR <br />
          <span className="text-stroke text-white font-normal italic">SOLUTIONS</span>
        </>
      }
      heroDescription="From design to final handover, we take care of everything under one roof—so you can enjoy your dream space without the stress of managing multiple vendors and contractors."
      aboutTitle="One Team, One Vision"
      aboutDesc1="Many homeowners hire different vendors for different rooms, which can lead to inconsistent designs, coordination challenges, delays, and unexpected costs. With our turnkey interior solutions, one team handles everything—from design and material selection to execution and final handover—while keeping your budget, quality, and timelines in mind. The result is a seamless experience and a home where every space feels perfectly connected."
      aboutDesc2="We coordinate all trades, schedules, deliveries, and detailing so that your project stays perfectly synchronized."
      aboutImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391191/turnkeyabout_notav8.webp"
      aboutImageAlt="Hassle free turnkey interiors execution"
      philosophyTitle="We Handle Everything, So You Don't Have To"
      philosophyDesc="Instead of coordinating separate teams for your living room, kitchen, bedroom, furniture, and pooja space, let one experienced team manage it all. This ensures consistent design, better quality control, smoother execution, and efficient budget management. You focus on your vision—we handle the rest."
      processTitle="FROM VISION TO FINAL HANDOVER"
      processSteps={[
        {
          step: "01",
          title: "Consultation & Planning",
          desc: "Understanding your lifestyle, requirements, and budget.",
        },
        {
          step: "02",
          title: "Design & 3D Visualization",
          desc: "Creating concepts and realistic views of your future space.",
        },
        {
          step: "03",
          title: "Material Selection & Procurement",
          desc: "Managing all materials, finishes, and furniture requirements.",
        },
        {
          step: "04",
          title: "Execution & Site Supervision",
          desc: "Coordinating every stage of work with expert supervision.",
        },
        {
          step: "05",
          title: "Quality Control & Finishing",
          desc: "Ensuring every detail meets the highest standards.",
        },
        {
          step: "06",
          title: "Final Handover",
          desc: "Delivering a complete, move-in-ready space.",
        },
      ]}
      featuresTitle="Complete Turnkey Interior Services"
      features={[
        {
          items: [
            "End-to-End Interior Solutions",
            "Design & Execution",
            "Material Procurement",
            "Site Supervision",
            "Quality Control",
            "On-Time Project Delivery",
            "Vendor Coordination",
            "Furniture & Décor Installation",
            "Budget Management",
            "Final Styling & Handover"
          ]
        }
      ]}
      featuresImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391195/turnkeyfeatures1_biqziz.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391196/turnkeyfeatures2_olxbgz.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391197/turnkeyfeatures3_rgdpyw.webp"
      ]}
      featuresImageAlt="Expert engineers executing structural supervision work"
      benefits={[
        "End-to-End Project Management",
        "Single Point of Contact",
        "Budget-Friendly Execution",
        "Quality Assurance",
        "On-Time Delivery",
        "Hassle-Free Experience"
      ]}
      benefitsImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391192/turnkeybenefits1_mctimj.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391193/turnkeybenefits2_dyvdvp.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391194/turnkeybenefits3_ovvhf9.webp"
      ]}
      benefitsImageAlt="Premium custom furniture installation representing turnkey delivery"
    />
  );
};
