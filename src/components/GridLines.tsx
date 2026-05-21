"use client";

import React from "react";

interface GridLinesProps {
  theme?: "dark" | "light";
}

export const GridLines: React.FC<GridLinesProps> = ({ theme = "light" }) => {
  const lineColor = theme === "dark" ? "bg-white/[0.07]" : "bg-black/[0.05]";

  return (
    <div className="absolute inset-y-0 left-[4.5%] right-[4.5%] z-0 pointer-events-none flex justify-between">
      {/* Keep only left and right side border grid lines */}
      <div className={`w-[1px] h-full ${lineColor}`} />
      <div className={`w-[1px] h-full ${lineColor}`} />
    </div>
  );
};
