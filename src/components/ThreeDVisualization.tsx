"use client";

import React from "react";
import { ServiceTemplate } from "./ServiceTemplate";

export const ThreeDVisualization: React.FC = () => {
  return (
    <ServiceTemplate
      bgImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390959/3dhero_wm4mib.webp"
      bgImageAlt="Photorealistic 3D design and visualization modeling renders"
      heroTitle={
        <>
          3D DESIGN & <br />
          <span className="text-stroke text-white font-normal italic">VISUALIZATION</span>
        </>
      }
      heroDescription="See your dream space before it's built. Our realistic 3D designs help you visualize every detail, make confident decisions, and ensure the final result matches your expectations perfectly."
      aboutTag="[ VISUAL REALITY ]"
      aboutTitle="Bringing Ideas to Life Before Construction Begins"
      aboutDesc1="Many homeowners find it difficult to imagine how a space will look from drawings alone. With 3D visualization, you can see your future living room, bedroom, kitchen, office, or commercial space before a single piece of work begins."
      aboutDesc2="From furniture placement and lighting effects to colors, materials, and décor elements, every detail is presented realistically so you can feel confident about your design choices."
      aboutImage="https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390955/3dabout_iad9dc.webp"
      aboutImageAlt="High resolution photorealistic render modeling preview"
      philosophyTag="[ ACCURATE PREVIEW ]"
      philosophyTitle="Experience Your Space Before It's Built"
      philosophyDesc="Imagine being able to walk through your future home before construction starts. See how the colors look together, how furniture fits within the room, and whether every design decision feels right. Our 3D visualization services eliminate guesswork, helping you make changes early and ensuring the final space looks exactly how you imagined it."
      processTitle="FROM CONCEPT TO VISUALIZATION"
      processSteps={[
        {
          step: "01",
          title: "Consultation & Requirement Gathering",
          desc: "Understanding your vision, preferences, and project goals.",
        },
        {
          step: "02",
          title: "Space Planning & Layout Design",
          desc: "Creating detailed floor plans and room layouts.",
        },
        {
          step: "03",
          title: "3D Modeling",
          desc: "Developing realistic models of your interior or exterior space.",
        },
        {
          step: "04",
          title: "Material & Color Application",
          desc: "Applying finishes, textures, furniture, and lighting effects.",
        },
        {
          step: "05",
          title: "Rendering & Walkthrough Creation",
          desc: "Producing high-quality renders and immersive visual experiences.",
        },
        {
          step: "06",
          title: "Design Review & Refinement",
          desc: "Making adjustments until the design matches your expectations.",
        },
      ]}
      featuresTitle="Complete Visualization Solutions"
      features={[
        {
          items: [
            "Photorealistic 3D Renders",
            "Interior Visualization",
            "Exterior Visualization",
            "Space Planning & Layouts",
            "Material Selection Preview",
            "Color Scheme Preview",
            "Furniture & Décor Placement",
            "Lighting Simulation",
            "3D Walkthroughs & Animations",
            "Design Concept Presentations",
            "Client Review & Design Revisions",
            "Pre-Execution Design Validation"
          ]
        }
      ]}
      featuresImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390957/3dfeatures_rcfn9d.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390959/3dfeatures2_w3vuhb.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390959/3dfeatures3_yucrct.webp"
      ]}
      featuresImageAlt="Photorealistic 3D render design layout showing architectural textures"
      benefits={[
        "Visualize Before Execution",
        "Better Design Decisions",
        "Realistic Space Preview",
        "Material & Color Selection",
        "Faster Design Approvals",
        "Reduced Design Changes"
      ]}
      benefitsImage={[
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390957/3dbenefits1_zbb30g.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390956/3dbenefits3_stvb2w.webp",
        "https://res.cloudinary.com/dy1wrf2c3/image/upload/v1782390959/3dfeatures2_w3vuhb.webp"
      ]}
      benefitsImageAlt="3D visualization render comparison representation"
    />
  );
};
