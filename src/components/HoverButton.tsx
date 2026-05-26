"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface HoverButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
}

export const HoverButton: React.FC<HoverButtonProps> = ({
  text,
  onClick,
  className = "",
}) => {
  // Clean custom layout classes if passed
  const cleanClassName = className
    .split(" ")
    .filter(
      (c) =>
        !c.startsWith("bg-") &&
        !c.startsWith("text-") &&
        !c.startsWith("border-") &&
        !c.startsWith("rounded-") &&
        !c.startsWith("p-") &&
        !c.startsWith("px-") &&
        !c.startsWith("py-") &&
        !c.startsWith("pl-") &&
        !c.startsWith("pr-") &&
        !c.startsWith("pt-") &&
        !c.startsWith("pb-") &&
        !c.startsWith("hover:text-") &&
        !c.startsWith("hover:bg-")
    )
    .join(" ");

  return (
    <button
      onClick={onClick}
      className={`
        group relative overflow-hidden flex items-center justify-between rounded-full h-[52px] pl-8 pr-2.5 text-[11px] tracking-[0.25em] font-bold uppercase transition-all duration-500 ease-[0.25,1,0.5,1] cursor-pointer select-none w-fit
        border bg-[#f7f4ef] border-[#5e4028]/20 text-[#5e4028] shadow-sm hover:border-[#5e4028]/60
        ${cleanClassName}
      `}
    >
      {/* Expanding background fill element */}
      <span className="absolute inset-0 w-full h-full bg-[#5e4028] rounded-full scale-0 group-hover:scale-105 transition-transform duration-500 ease-[0.25,1,0.5,1] origin-center -z-0" />

      {/* Button Text (z-index ensures it sits above the expanding background) */}
      <span className="relative z-10 transition-colors duration-500 ease-[0.25,1,0.5,1] group-hover:text-[#f7f4ef] pr-8 select-none text-start">
        {text}
      </span>

      {/* Right Circle with arrow */}
      <div className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center bg-[#5e4028] text-[#f7f4ef] group-hover:bg-[#f7f4ef] group-hover:text-[#5e4028] transition-all duration-500 ease-[0.25,1,0.5,1] overflow-hidden shrink-0">
        {/* Sliding Arrow effect */}
        <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-500 ease-[0.25,1,0.5,1] group-hover:translate-x-6 group-hover:-translate-y-6 absolute" />
        <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-500 ease-[0.25,1,0.5,1] -translate-x-6 translate-y-6 group-hover:translate-x-0 group-hover:translate-y-0 absolute" />
      </div>
    </button>
  );
};
