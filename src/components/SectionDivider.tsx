"use client";

import React from "react";

export const SectionDivider: React.FC = () => {
  return (
    <div className="relative w-full h-px bg-[#5e4028]/10 z-10 pointer-events-none">
      {/* Left grid line intersection tick */}
      <div className="absolute left-[4.5%] top-1/2 -translate-y-1/2 w-[2px] h-3 bg-[#5e4028]" />
      
      {/* Right grid line intersection tick */}
      <div className="absolute right-[4.5%] top-1/2 -translate-y-1/2 w-[2px] h-3 bg-[#5e4028]" />
    </div>
  );
};
