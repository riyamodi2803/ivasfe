"use client";

import React from "react";
import { ServiceTemplate } from "./ServiceTemplate";

export const FurnitureDesign: React.FC = () => {
  return (
    <ServiceTemplate
      bgImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391018/furniturehero_uxukz4.webp"
      bgImageAlt="Modern premium custom wood furniture design layout"
      heroTitle={
        <>
          FURNITURE <br />
          <span className="text-stroke text-white font-normal italic">DESIGN</span>
        </>
      }
      heroDescription="Furniture is what gives a space its character. From the moment someone enters your home or office, beautifully designed furniture helps create comfort, functionality, and a lasting first impression."
      aboutTag="[ SPATIAL CHARACTER ]"
      aboutTitle="Furniture That Defines Your Space"
      aboutDesc1="When someone walks into your home, one of the first things they notice is the furniture. A beautifully designed sofa, an elegant dining table, a stylish TV unit, or a well-crafted wardrobe instantly tells a story about your home and lifestyle. The right furniture not only makes a space look attractive but also improves comfort, organization, and everyday living."
      aboutDesc2="Whether it's for your home or office, we create furniture that complements your interiors while making every space more functional and inviting."
      aboutImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391013/furnitureabout_omviwi.webp"
      aboutImageAlt="Premium bespoke wood furniture designed to fit perfectly"
      philosophyTag="[ THE BESPOKE FIT ]"
      philosophyTitle="Designed Around the Way You Live"
      philosophyDesc="Great furniture does more than fill a room—it makes the room feel complete. Imagine guests complimenting your living room furniture, family members enjoying comfortable dining spaces, or employees working more efficiently with thoughtfully designed office furniture. From custom wardrobes and beds to executive office desks and multifunctional furniture, we create pieces that perfectly fit your space, needs, and style."
      processTitle="FROM CONCEPT TO CREATION"
      processSteps={[
        {
          step: "01",
          title: "Consultation & Requirement Analysis",
          desc: "Understanding your space, style preferences, and functional needs.",
        },
        {
          step: "02",
          title: "Design & Space Planning",
          desc: "Creating furniture concepts tailored to your interiors.",
        },
        {
          step: "03",
          title: "Material & Finish Selection",
          desc: "Choosing materials, colors, fabrics, and hardware.",
        },
        {
          step: "04",
          title: "3D Visualization",
          desc: "Helping you visualize the furniture before production.",
        },
        {
          step: "05",
          title: "Manufacturing & Craftsmanship",
          desc: "Precision-built furniture crafted with quality materials.",
        },
        {
          step: "06",
          title: "Installation & Handover",
          desc: "Perfectly fitted furniture ready for everyday use.",
        },
      ]}
      featuresTitle="Customized Furniture Solutions"
      features={[
        {
          category: "Home Furniture",
          items: [
            "Sofa Design",
            "Bed Design",
            "Wardrobe Design",
            "Dining Table & Chairs",
            "Coffee Table",
            "TV Unit",
            "Study Table",
            "Dressing Table",
            "Bookshelves",
            "Shoe Rack",
            "Storage Cabinets"
          ]
        },
        {
          category: "Office Furniture",
          items: [
            "Workstations",
            "Office Desks",
            "Executive Tables",
            "Conference Tables",
            "Office Chairs",
            "Reception Counters",
            "Storage Units"
          ]
        },
        {
          category: "Custom Furniture",
          items: [
            "Modular Furniture",
            "Space-Saving Furniture",
            "Multi-Functional Furniture",
            "Built-in Furniture"
          ]
        }
      ]}
      featuresImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391015/furniturefeatures1_ky1ixk.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391018/furniturefeatures2_fcppou.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391018/furniturefeatures3_qsem5w.webp"
      ]}
      featuresImageAlt="Custom wooden shelves and furniture dresser detailing"
      benefits={[
        "Custom-Made Furniture",
        "Space-Saving Solutions",
        "Premium Materials & Finishes",
        "Functional & Stylish Designs",
        "Perfect Fit for Your Space",
        "Modern & Timeless Aesthetics"
      ]}
      benefitsImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391014/furniturebenefits1_otsg15.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391014/furniturebenefits2_o0hu8g.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391015/furniturebenefits3_kknfbr.webp"
      ]}
      benefitsImageAlt="Premium custom sofa fitting in modern home interiors represent aesthetics benefits"
    />
  );
};
