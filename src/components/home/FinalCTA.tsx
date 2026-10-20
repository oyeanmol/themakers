"use client";

import React from "react";
import { TextRollButton } from "@/components/ui/TextRollButton";
import { Reveal } from "@/components/ui/Reveal";

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-24 md:py-36 bg-[#050505] relative overflow-hidden">
      {/* Layered Multi-Color Ambient Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.18)_0%,rgba(99,102,241,0.14)_40%,rgba(168,85,247,0.1)_60%,transparent_75%)] blur-[100px] rounded-full pointer-events-none -z-0" />

      {/* Micro Stipple Grain Overlay */}
      <div className="absolute inset-0 dark-card-noise pointer-events-none opacity-40 z-0" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <Reveal>
          <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight text-white leading-tight mb-6 uppercase">
            Ready to turn your idea <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] via-[#38BDF8] to-[#818CF8]">
              into a digital identity?
            </span>
          </h2>

          <p className="text-base sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
            Let&apos;s discuss your goals, review your scope, and deliver a high-performance web experience or product design system.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <TextRollButton label="Schedule a Call" href="/contact" size="lg" />
            <TextRollButton label="Browse Pricing" href="/pricing" variant="outline" size="lg" />
          </div>
        </Reveal>
      </div>
    </section>
  );
};
