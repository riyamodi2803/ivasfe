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
  // Filter out layout, padding, background, and text colors to prevent conflicts
  // and ensure all buttons look identical.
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
        group relative overflow-hidden flex items-center justify-between rounded-full h-[52px] pl-8 pr-1.5 text-[11px] tracking-[0.2em] font-bold uppercase transition-all duration-300 ease-out cursor-pointer select-none w-fit
        border bg-[#f7f4ef] border-[#5e4028]/10 text-[#5e4028] hover:bg-[#efece6] shadow-sm
        ${cleanClassName}
      `}
    >
      {/* Left Circle (slides in from left on hover) */}
      <div className="absolute left-1.5 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ease-out transform -translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 bg-[#5e4028] text-[#f7f4ef]">
        <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
      </div>

      {/* Button Text (shifts right to make room on hover) */}
      <span className="transition-all duration-300 ease-out transform translate-x-0 group-hover:translate-x-5 pr-8">
        {text}
      </span>

      {/* Right Circle (slides out to right on hover) */}
      <div className="relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ease-out transform translate-x-0 opacity-100 group-hover:translate-x-12 group-hover:opacity-0 bg-[#5e4028] text-[#f7f4ef]">
        <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
      </div>
    </button>
  );
};
