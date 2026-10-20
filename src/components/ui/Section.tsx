"use client";

import React from "react";

export type SectionTheme = "dark" | "light" | "tint" | "accent";

interface SectionProps {
  id?: string;
  theme?: SectionTheme;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({
  id,
  theme = "dark",
  children,
  className = "",
}) => {
  const themeStyles: Record<SectionTheme, string> = {
    dark: "bg-[#050505] text-white border-white/10",
    light: "bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0]",
    tint: "bg-[#0F172A] text-[#F8FAFC] border-white/10",
    accent: "bg-[#38BDF8] text-[#050505] border-black/10",
  };

  return (
    <section
      id={id}
      data-theme={theme}
      className={`relative py-20 md:py-32 border-b transition-colors duration-300 ${themeStyles[theme]} ${className}`}
    >
      {children}
    </section>
  );
};
