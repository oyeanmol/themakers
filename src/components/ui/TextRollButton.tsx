"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface TextRollButtonProps {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}

export const TextRollButton: React.FC<TextRollButtonProps> = ({
  label,
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}) => {
  const isPrimary = variant === "primary";
  const isOutline = variant === "outline";

  const baseStyles =
    "group relative inline-flex items-center gap-2 rounded-full font-medium transition-all duration-300 overflow-hidden select-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]";
  
  const variantStyles = isPrimary
    ? "bg-white text-black hover:bg-neutral-200"
    : isOutline
    ? "bg-transparent border border-white/20 text-white hover:border-white/50 hover:bg-white/5"
    : "bg-white/10 text-white hover:bg-white/20";

  const sizeStyles =
    size === "sm"
      ? "px-4 py-2 text-xs"
      : size === "lg"
      ? "px-8 py-4 text-base"
      : "px-6 py-3 text-sm";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
    >
      {/* Double stacked text container for Text-Roll hover effect */}
      <div className="relative overflow-hidden h-[1.2em]">
        <div className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1/2">
          <span className="block h-[1.2em] flex items-center">{label}</span>
          <span className="block h-[1.2em] flex items-center">{label}</span>
        </div>
      </div>

      {/* Animated Arrow Icon */}
      <ArrowUpRight className="w-4 h-4 transition-transform duration-250 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
    </Link>
  );
};
