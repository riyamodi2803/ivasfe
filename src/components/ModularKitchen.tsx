"use client";

import React from "react";
import { ServiceTemplate } from "./ServiceTemplate";

export const ModularKitchen: React.FC = () => {
  return (
    <ServiceTemplate
      bgImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391066/kitchenhero_zryhwi.webp"
      bgImageAlt="Modern modular kitchen design layout"
      heroTitle={
        <>
          MODULAR KITCHEN <br />
          <span className="text-stroke text-white font-normal italic">DESIGN</span>
        </>
      }
      heroDescription="Whether it's your morning tea, family dinners, or festive cooking, we design kitchens that make every moment feel organized, comfortable, and enjoyable."
      aboutTag="[ USER ROUTINE ]"
      aboutTitle="Designed Around Your Daily Routine"
      aboutDesc1="After a long day at work, the last thing anyone wants is a cluttered and difficult-to-manage kitchen. Imagine coming home, walking into a beautifully organized kitchen, and finding everything exactly where it should be."
      aboutDesc2="From base cabinets and wall cabinets to pantry units, countertops, appliance spaces, and smart storage solutions, every element is thoughtfully designed to make cooking faster, easier, and more enjoyable."
      aboutImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391060/kitchenabout_xthxoo.webp"
      aboutImageAlt="Expert modular kitchen layouts with smart storage"
      philosophyTag="[ THE EXPERIENCE ]"
      philosophyTitle="A Kitchen You'll Love Spending Time In"
      philosophyDesc="A great kitchen isn't just about looks—it's about how it makes you feel. Whether you're making a quick cup of tea in the morning, preparing dinner after work, or cooking for family gatherings, your kitchen should help you get things done effortlessly. With smart layouts, organized storage, and efficient workspaces, we create kitchens that reduce daily stress and make every cooking experience more comfortable and enjoyable."
      processTitle="FROM VISION TO REALITY"
      processSteps={[
        {
          step: "01",
          title: "Consultation & Requirement Analysis",
          desc: "Understanding your cooking habits, storage needs, and lifestyle.",
        },
        {
          step: "02",
          title: "Space Planning & Layout Design",
          desc: "Creating a kitchen layout that maximizes efficiency and convenience.",
        },
        {
          step: "03",
          title: "3D Design & Visualization",
          desc: "Helping you visualize your dream kitchen before execution.",
        },
        {
          step: "04",
          title: "Material & Finish Selection",
          desc: "Choosing cabinets, countertops, accessories, and finishes.",
        },
        {
          step: "05",
          title: "Manufacturing & Installation",
          desc: "Precision-built modular units installed with expert craftsmanship.",
        },
        {
          step: "06",
          title: "Final Handover",
          desc: "Delivering a stylish, organized, and fully functional kitchen.",
        },
      ]}
      featuresTitle="Smart Features for Effortless Living"
      features={[
        {
          items: [
            "Base Cabinets",
            "Wall Cabinets",
            "Drawers & Storage Units",
            "Pantry Units",
            "Cutlery & Crockery Storage",
            "Chimney Space Planning",
            "Sink Unit Design",
            "Granite & Quartz Countertops",
            "Corner Storage Solutions",
            "Built-in Microwave Space",
            "Built-in Oven Space",
            "Dishwasher Integration",
            "Soft-Close Hardware",
            "Maximum Space Utilization"
          ]
        }
      ]}
      featuresImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391063/kitchenfeatures1_vojmle.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391064/kitchenfeatures2_voov2q.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391065/kitchenfeatures3_r2t1uh.webp"
      ]}
      featuresImageAlt="Modular kitchen cabinet organizer drawers and hardware features"
      benefits={[
        "Smart Storage Solutions",
        "Efficient Kitchen Workflow",
        "Modern & Functional Design",
        "Customized Layout Planning",
        "Premium Finishes",
        "Easy Maintenance"
      ]}
      benefitsImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391061/kitchenbenefits1_tl6pht.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391062/kitchenbenefits2_h6aiuz.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782391062/kitchenbenefits3_au3m5t.webp"
      ]}
      benefitsImageAlt="Cooking experience in a beautifully finished modular kitchen"
    />
  );
};
