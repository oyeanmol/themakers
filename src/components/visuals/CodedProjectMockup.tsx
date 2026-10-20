"use client";

import React from "react";
import Image from "next/image";
import { CaseStudyItem } from "@/content/works";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

export const CodedProjectMockup: React.FC<{ project: CaseStudyItem }> = ({ project }) => {
  // Map project slug to owner media path
  let ownerMedia: string | null = null;
  if (project.slug === "anek-saree" || project.slug === "kala-studio") ownerMedia = "/media/owner-hero-concept.png";
  else if (project.slug === "zaeh-jewellery" || project.slug === "ledgerlite") ownerMedia = "/media/owner-zaeh-jewellery.png";
  else if (project.slug === "urbane-clothing" || project.slug === "nova-retail") ownerMedia = "/media/owner-urbane-clothing.png";
  else if (project.slug === "the-pawfee-house") ownerMedia = null; // Uses dedicated warm organic coded layout

  return (
    <div
      data-cursor="View Case Study"
      className="relative w-full h-full min-h-[320px] md:min-h-[420px] rounded-2xl overflow-hidden bg-neutral-950 border border-white/10 p-6 flex flex-col justify-between group hover:border-[#38BDF8]/50 transition-all duration-500 select-none shadow-2xl"
    >
      {/* Background Media Image if owner-media exists */}
      {ownerMedia ? (
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src={ownerMedia}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 50vw"
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900 to-black opacity-90" />
      )}

      {/* Top Header Overlay Bar */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 shadow-md">
          <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
          <span className="text-xs font-mono font-medium text-white">{project.client}</span>
        </div>
        <div className="flex items-center gap-2">
          {project.isPlaceholder ? (
            <PlaceholderBadge variant="speculative" label="STUDIO SPECULATIVE BUILD" />
          ) : (
            <PlaceholderBadge variant="commissioned" label="COMMISSIONED CLIENT WORK" />
          )}
        </div>
      </div>

      {/* Center Fallback Coded Diagram Visual if no image (e.g. Pawfee House & Flowdesk AI) */}
      {!ownerMedia && (
        <div className="relative z-10 my-auto py-8 flex items-center justify-center">
          {project.slug === "the-pawfee-house" ? (
            <div className="p-5 rounded-2xl bg-black/70 backdrop-blur-md border border-white/10 text-center max-w-xs">
              <span className="text-2xl mb-2 block">🐾 ☕</span>
              <div className="text-sm font-semibold text-white mb-1">Artisanal Pet Café &amp; Boutique</div>
              <p className="text-xs text-white/60 font-mono">Bespoke Table Booking &amp; Online Storefront</p>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3 p-4 rounded-2xl bg-black/70 backdrop-blur-md border border-white/10">
              <div className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/10 text-xs font-mono text-white shadow-sm">
                Customer Webhook
              </div>
              <span className="text-[#38BDF8] font-mono text-sm font-bold">→</span>
              <div className="px-3.5 py-2 rounded-xl bg-[#38BDF8]/20 border border-[#38BDF8]/40 text-xs font-mono text-[#38BDF8] font-semibold shadow-sm">
                LLM Router Engine
              </div>
              <span className="text-[#38BDF8] font-mono text-sm font-bold">→</span>
              <div className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/10 text-xs font-mono text-white shadow-sm">
                Automated Response
              </div>
            </div>
          )}
        </div>
      )}

      {/* Bottom Footer Overlay Bar */}
      <div className="relative z-10 flex items-center justify-between text-xs font-mono text-white/70">
        <span className="font-semibold text-white">{project.title}</span>
        <span>{project.year}</span>
      </div>
    </div>
  );
};
