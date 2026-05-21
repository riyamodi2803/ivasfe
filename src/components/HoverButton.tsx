"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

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
  return (
    <button
      onClick={onClick}
      className={`group flex items-center text-xs tracking-[0.2em] uppercase font-bold transition-all duration-300 cursor-pointer w-fit relative select-none ${className}`}
    >
      <span className="flex items-center relative py-2 pr-6">
        {/* Left Arrow - hidden in normal state, slides in and fades in on hover */}
        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 absolute left-0" />
        
        {/* Text and Right Arrow container - translates right on hover */}
        <span className="flex items-center gap-2 transition-all duration-300 group-hover:translate-x-6">
          <span>{text}</span>
          {/* Right Arrow - visible in normal state, translates right and fades out on hover */}
          <ArrowRight className="w-4 h-4 opacity-100 group-hover:opacity-0 group-hover:translate-x-4 transition-all duration-300" />
        </span>
      </span>
    </button>
  );
};
