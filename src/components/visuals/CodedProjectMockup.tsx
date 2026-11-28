"use client";

import React from "react";
import Image from "next/image";
import { CaseStudyItem } from "@/content/works";

export const CodedProjectMockup: React.FC<{ project: CaseStudyItem }> = ({ project }) => {
  // Use verified project image from project object or fallback to specific asset
  const ownerMedia: string = project.image || "/media/pawfeehouse-showcase.jpg";

  return (
    <div
      data-cursor="View Case Study"
      className="relative w-full h-full min-h-[220px] sm:min-h-[300px] md:min-h-[420px] rounded-2xl overflow-hidden bg-neutral-950 border border-white/10 p-5 sm:p-6 flex flex-col justify-between group hover:border-[#38BDF8]/50 transition-all duration-500 select-none shadow-2xl"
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
        <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-xs text-white font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
          <span>{project.client}</span>
        </div>
        <div className="text-[11px] text-white/70 font-mono tracking-wide">
          {project.category}
        </div>
      </div>

      {/* Center Fallback Coded Visual if image is missing */}
      {!ownerMedia && (
        <div className="relative z-10 my-auto py-8 flex items-center justify-center">
          <div className="p-5 rounded-2xl bg-black/70 backdrop-blur-md border border-white/10 text-center max-w-xs">
            <span className="text-2xl mb-2 block">✨</span>
            <div className="text-sm font-semibold text-white mb-1">{project.title}</div>
            <p className="text-xs text-white/60 font-mono">{project.subtitle}</p>
          </div>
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
