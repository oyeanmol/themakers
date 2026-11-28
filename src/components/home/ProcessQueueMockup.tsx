"use client";

import React from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Check, 
  Clock, 
  Loader2, 
  CircleDashed, 
  CheckCircle2, 
  Sparkles 
} from "lucide-react";

export const ProcessQueueMockup: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-[#050505] text-white border-b border-white/10 scroll-mt-24 relative overflow-hidden" id="process">
      {/* Background ambient lighting */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.05)_0%,transparent_70%)] pointer-events-none -z-0"
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Minimal Section Identifier */}
        <div className="text-xs uppercase tracking-wider font-semibold text-[#38BDF8] mb-3 text-left">
          How We Work
        </div>

        {/* Section Header: Upper-Left Bold Heading + Upper-Right Supporting Text */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 md:pb-16 border-b border-white/10">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Great work shouldn&apos;t need
              <br />
              <span className="text-neutral-400 font-normal">a complicated process.</span>
            </h2>
          </div>
          <div className="text-sm sm:text-base text-neutral-400 max-w-sm lg:text-right font-normal leading-relaxed">
            A clear creative process. Thoughtful execution. Better digital experiences.
          </div>
        </div>

        {/* 3 Large Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch mt-12 md:mt-16">
          
          {/* CARD 01 — DISCOVER */}
          <div className="bg-white text-neutral-950 rounded-[32px] p-7 sm:p-9 flex flex-col justify-between border border-neutral-200/80 shadow-2xl min-h-[580px] transition-all duration-300 hover:shadow-neutral-200/50">
            <div>
              {/* Card Number */}
              <div className="text-xs font-mono font-bold tracking-widest text-neutral-400 uppercase mb-3">
                01
              </div>
              
              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight mb-2">
                Discover
              </h3>
              
              {/* Description */}
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-8">
                Tell us what you&apos;re building, what you need, and what success looks like.
              </p>

              {/* Inset Discovery / Intake Box */}
              <div className="bg-[#F6F7F9] rounded-2xl p-5 sm:p-6 border border-neutral-200/70 relative overflow-hidden">
                {/* Soft Floating Pastel Orb in Top-Right (matching reference aesthetic) */}
                <div 
                  className="absolute -top-3 -right-3 w-16 h-16 rounded-full bg-gradient-to-tr from-pink-300/40 via-purple-300/30 to-sky-200/50 blur-lg pointer-events-none" 
                  aria-hidden="true" 
                />

                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-neutral-950 tracking-tight">
                    Project Intake Brief
                  </span>
                  <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-pink-400 to-purple-400 opacity-80 shadow-xs" />
                </div>
                
                <p className="text-[11px] text-neutral-500 mb-5 leading-relaxed">
                  Collaborative scoping and milestone planning before engineering starts.
                </p>

                {/* Scope Intake Elements */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5 text-xs text-neutral-700 font-medium bg-white px-3 py-2 rounded-xl border border-neutral-200/80 shadow-2xs">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Project brief &amp; business goals</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-neutral-700 font-medium bg-white px-3 py-2 rounded-xl border border-neutral-200/80 shadow-2xs">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Core requirements &amp; tech stack</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-neutral-700 font-medium bg-white px-3 py-2 rounded-xl border border-neutral-200/80 shadow-2xs">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Target deliverables &amp; milestones</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-neutral-700 font-medium bg-white px-3 py-2 rounded-xl border border-neutral-200/80 shadow-2xs">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Reference materials &amp; brand assets</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Button inside Card 1 (matching reference card layout) */}
            <div className="pt-6">
              <Link
                href="/contact?intent=brief"
                className="w-full py-3.5 px-5 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all duration-200 shadow-sm cursor-pointer group"
              >
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3 h-3" />
                </div>
                <span>Share Your Brief</span>
              </Link>
            </div>
          </div>

          {/* CARD 02 — CREATE */}
          <div className="bg-white text-neutral-950 rounded-[32px] p-7 sm:p-9 flex flex-col justify-between border border-neutral-200/80 shadow-2xl min-h-[580px] transition-all duration-300 hover:shadow-neutral-200/50">
            <div>
              {/* Card Number */}
              <div className="text-xs font-mono font-bold tracking-widest text-neutral-400 uppercase mb-3">
                02
              </div>
              
              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight mb-2">
                Create
              </h3>
              
              {/* Description */}
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
                We turn your requirements into thoughtful designs, creative assets, and functional digital experiences.
              </p>

              {/* Task / Production Queue (Clean editorial status rows matching reference) */}
              <div className="space-y-2.5">
                {/* Row 1: In Review */}
                <div className="bg-[#F8F9FA] rounded-xl px-4 py-3 border border-neutral-200/60 flex items-center justify-between gap-3 shadow-2xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-amber-600 shrink-0">
                      <Clock className="w-3.5 h-3.5" />
                      <span>In Review</span>
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-neutral-900 truncate">
                      Landing Page
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 shrink-0 hidden sm:inline">Stage 02</span>
                </div>

                {/* Row 2: In Progress */}
                <div className="bg-[#F8F9FA] rounded-xl px-4 py-3 border border-neutral-200/60 flex items-center justify-between gap-3 shadow-2xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-sky-600 shrink-0">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>In Progress</span>
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-neutral-900 truncate">
                      Dashboard Redesign
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 shrink-0 hidden sm:inline">Figma Master</span>
                </div>

                {/* Row 3: Queued */}
                <div className="bg-[#F8F9FA] rounded-xl px-4 py-3 border border-neutral-200/60 flex items-center justify-between gap-3 shadow-2xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-neutral-500 shrink-0">
                      <CircleDashed className="w-3.5 h-3.5 text-neutral-400" />
                      <span>Queued</span>
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-neutral-800 truncate">
                      Investor Deck
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 shrink-0 hidden sm:inline">Keynote</span>
                </div>

                {/* Row 4: Queued */}
                <div className="bg-[#F8F9FA] rounded-xl px-4 py-3 border border-neutral-200/60 flex items-center justify-between gap-3 shadow-2xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-neutral-500 shrink-0">
                      <CircleDashed className="w-3.5 h-3.5 text-neutral-400" />
                      <span>Queued</span>
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-neutral-800 truncate">
                      Launch Campaign
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 shrink-0 hidden sm:inline">Marketing</span>
                </div>

                {/* Row 5: Completed (Faded opacity) */}
                <div className="bg-[#F8F9FA]/80 rounded-xl px-4 py-2.5 border border-neutral-200/50 flex items-center justify-between gap-3 opacity-70">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-600 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Completed</span>
                    </span>
                    <span className="text-xs sm:text-sm font-normal text-neutral-700 truncate">
                      Auth Page Revamp
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 shrink-0 hidden sm:inline">Approved</span>
                </div>

                {/* Row 6: Completed (Further faded opacity) */}
                <div className="bg-[#F8F9FA]/60 rounded-xl px-4 py-2.5 border border-neutral-200/40 flex items-center justify-between gap-3 opacity-40">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-600 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Completed</span>
                    </span>
                    <span className="text-xs sm:text-sm font-normal text-neutral-700 truncate">
                      Social Media Cover
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 shrink-0 hidden sm:inline">Approved</span>
                </div>
              </div>
            </div>

            {/* Bottom Status Indicator */}
            <div className="pt-6 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500 font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                <span>Active Production Cycle</span>
              </span>
              <span className="font-semibold text-neutral-800">Sprint Delivery</span>
            </div>
          </div>

          {/* CARD 03 — REVIEW & DELIVER (VIVID GRADIENT REFERENCE CARD) */}
          <div 
            className="rounded-[32px] p-7 sm:p-9 flex flex-col justify-between text-white relative overflow-hidden shadow-2xl min-h-[580px] transition-all duration-300"
            style={{
              background: "radial-gradient(ellipse at 85% 15%, rgba(192, 132, 252, 0.75) 0%, rgba(129, 140, 248, 0.65) 25%, rgba(56, 189, 248, 0.5) 45%, rgba(30, 27, 75, 0.95) 75%, #0B081E 100%)",
              boxShadow: "inset 0 0 100px rgba(168, 85, 247, 0.28), 0 20px 50px rgba(0, 0, 0, 0.7)",
              border: "1px solid rgba(192, 132, 252, 0.35)",
            }}
          >
            {/* Fine Atmospheric Grain / Texture Glow Overlay */}
            <div 
              className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(168,85,247,0.35)_0%,transparent_60%)] pointer-events-none"
              aria-hidden="true" 
            />

            <div className="relative z-10">
              {/* Card Number */}
              <div className="text-xs font-mono font-bold tracking-widest text-purple-200/90 uppercase mb-3">
                03
              </div>
              
              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
                Review &amp; Deliver
              </h3>
              
              {/* Description */}
              <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed mb-8 max-w-sm">
                Share your feedback, review the work, and receive the final deliverables.
              </p>

              {/* Delivery Highlights */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
                  <Sparkles className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold text-white block mb-0.5">
                      Structured Revision Cycles
                    </span>
                    <span className="text-[11px] text-purple-100/80 leading-relaxed block">
                      Clear staging reviews to test, refine typography, polish interactions, and sign off.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold text-white block mb-0.5">
                      100% Intellectual Property Transfer
                    </span>
                    <span className="text-[11px] text-purple-100/80 leading-relaxed block">
                      Full GitHub repository, Figma design tokens, and domain launch with zero vendor lock-in.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Prominent Bottom Frosted Glass CTA Button (Recreating reference button) */}
            <div className="relative z-10 pt-8">
              <Link
                href="/contact"
                className="w-full py-4 px-6 rounded-full border border-white/35 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all duration-200 shadow-xl cursor-pointer group hover:scale-[1.01] active:scale-[0.99]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
