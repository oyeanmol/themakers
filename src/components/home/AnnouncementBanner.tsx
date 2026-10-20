"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const AnnouncementBanner: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-neutral-900 via-slate-900 to-neutral-900 py-3.5 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-semibold text-white">Now Booking Q4 2026 Projects</span>
          <span className="text-white/40 hidden sm:inline">• Limited client slots available</span>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1 text-[#38BDF8] hover:text-white font-medium transition-colors"
        >
          <span>Reserve your slot</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};
