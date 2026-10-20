"use client";

import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { testimonialsData } from "@/content/testimonials";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { Reveal } from "@/components/ui/Reveal";

export const TestimonialsCarousel: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-[#050505] border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="CLIENT TESTIMONIALS"
          title="What Founders Say About Working With Us"
          subtitle="Feedback from clients on communication, design quality, and engineering velocity."
        />

        <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col justify-between group hover:border-white/20 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/40 flex items-center justify-center font-mono font-bold text-[#38BDF8] text-sm">
                    {item.avatarInitials}
                  </div>
                  {item.isPlaceholder && <PlaceholderBadge label="SAMPLE TESTIMONIAL" />}
                </div>
                <p className="text-sm text-white/80 leading-relaxed italic mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="font-semibold text-sm text-white">{item.name}</div>
                <div className="text-xs text-white/50">{item.role}, {item.company}</div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};