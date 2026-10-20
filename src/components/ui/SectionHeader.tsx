"use client";

import React from "react";
import { motion } from "framer-motion";
import { scrollRevealChildVariants } from "@/lib/motion-variants";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  theme?: "dark" | "light";
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  centered = false,
  theme = "dark",
  className = "",
}) => {
  const isLight = theme === "light";

  return (
    <motion.div
      variants={scrollRevealChildVariants}
      className={`mb-12 md:mb-16 ${
        centered ? "text-center max-w-3xl mx-auto" : "max-w-2xl"
      } ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-4 font-semibold ${
            isLight
              ? "bg-[#0284C7]/10 text-[#0369A1] border border-[#0284C7]/25"
              : "bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isLight ? "bg-[#0284C7]" : "bg-[#38BDF8]"
            }`}
          />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2
        className={`text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] mb-4 ${
          isLight ? "text-[#0F172A]" : "text-white"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`text-base md:text-lg leading-relaxed font-normal ${
            isLight ? "text-[#334155]" : "text-white/70"
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
