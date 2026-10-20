"use client";

import React from "react";

export const AbstractGraphic1: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`relative w-full h-full min-h-[220px] rounded-2xl overflow-hidden bg-gradient-to-br from-neutral-900 via-slate-900 to-black p-6 flex flex-col justify-between border border-white/10 ${className}`}>
      {/* Glowing Mesh Orbs */}
      <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#38BDF8]/20 blur-3xl" />
      <div className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-indigo-500/20 blur-3xl" />

      {/* Decorative Coded Geometric UI Shapes */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>
        <span className="text-[10px] font-mono text-white/40">SYSTEM_READY // 2026</span>
      </div>

      <div className="relative z-10 my-4 space-y-2">
        <div className="h-3 w-3/4 bg-white/10 rounded-full" />
        <div className="h-3 w-1/2 bg-[#38BDF8]/30 rounded-full" />
        <div className="h-3 w-5/6 bg-white/5 rounded-full" />
      </div>

      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/10 text-xs font-mono text-[#38BDF8]">
        <span>THEMAKERS.CORE</span>
        <span>⚡ 99.8% ACCELERATION</span>
      </div>
    </div>
  );
};
