"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  scrollRevealChildVariants, 
  textHeadingRevealVariants, 
  textParagraphRevealVariants, 
  textLabelRevealVariants 
} from "@/lib/motion-variants";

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
        <motion.div
          variants={textLabelRevealVariants}
          className={`text-xs uppercase tracking-wider mb-3 font-semibold ${
            isLight
              ? "text-[#0369A1]"
              : "text-[#38BDF8]"
          }`}
        >
          <span>{eyebrow}</span>
        </motion.div>
      )}

      <motion.h2
        variants={textHeadingRevealVariants}
        className={`text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] mb-4 ${
          isLight ? "text-[#0F172A]" : "text-white"
        }`}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={textParagraphRevealVariants}
          className={`text-base md:text-lg leading-relaxed font-normal ${
            isLight ? "text-[#334155]" : "text-white/70"
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
};
