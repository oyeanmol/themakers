"use client";

import React from "react";
import { Marquee } from "@/components/ui/Marquee";

export const SkillsMarquee: React.FC = () => {
  const keywords = [
    "NEXT.JS 14",
    "REACT NATIVE",
    "TYPESCRIPT",
    "TAILWIND CSS",
    "FRAMER MOTION",
    "FIGMA UI/UX",
    "LLM API AUTOMATION",
    "STRIPE INTEGRATION",
    "HEADLESS CMS",
    "ACCESSIBILITY WCAG AA",
    "BRAND IDENTITY",
  ];

  return (
    <section aria-label="Skills & Capabilities Marquee" className="py-6 bg-[#050505] border-b border-white/10 overflow-hidden select-none">
      <Marquee speedSeconds={20} reverse>
        {keywords.map((kw, idx) => (
          <div key={idx} className="flex items-center gap-4 text-xs font-mono font-bold tracking-widest text-white/50 hover:text-[#38BDF8] transition-colors">
            <span>{kw}</span>
            <span className="text-white/20">/</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
};
