"use client";

import React from "react";
import { Reveal } from "@/components/ui/Reveal";

export const StatementSection: React.FC = () => {
  return (
    <section className="py-24 md:py-36 bg-black text-white overflow-hidden border-b border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <p className="text-3xl sm:text-5xl md:text-6xl font-medium text-white/90 leading-[1.2] tracking-tight mb-8">
            Think of us as <br className="hidden sm:inline" />
            <span className="font-semibold text-white">your senior design &amp; engineering team,</span> <br className="hidden sm:inline" />
            <span className="text-[#A3A3A3]">without the noise.</span>
          </p>
          <div className="inline-flex items-center gap-6 text-xs sm:text-sm text-neutral-400 font-mono font-medium">
            <span>FULL TRANSPARENCY</span>
            <span>•</span>
            <span>DIRECT ACCESS</span>
            <span>•</span>
            <span>FAST DELIVERY</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
