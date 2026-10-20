"use client";

import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ShieldCheck, Zap, HeartHandshake, Cpu } from "lucide-react";

export const BentoGrid: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-[#FAFAFA] text-[#0A0A0A] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="CORE STRENGTHS"
          title="Built for High Performance & Quality"
          subtitle="How we structure code, design systems, and client communication to deliver excellence."
          theme="light"
        />

        <Reveal stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Span 2 - Code Performance */}
          <div className="md:col-span-2 bg-white p-8 rounded-2xl border border-[#E2E8F0] shadow-sm flex flex-col justify-between group hover:border-[#38BDF8] hover:shadow-md transition-all duration-300">
            <div className="flex items-start justify-between mb-6">
              <div className="p-3 rounded-xl bg-[#38BDF8]/10 text-[#0284C7] border border-[#38BDF8]/30">
                <Zap className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-700 border border-emerald-500/30">
                Sub-second Execution
              </span>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#0F172A] mb-2">95+ Lighthouse Performance Standards</h3>
              <p className="text-sm text-[#475569] leading-relaxed max-w-xl">
                We engineer digital experiences targeting 90+ performance scores across desktop and mobile. Zero cumulative layout shift (CLS &lt; 0.05) and clean semantic DOM trees.
              </p>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-6 font-mono text-xs text-[#64748B]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>CLS &lt; 0.05</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#0284C7]" />
                <span>Next.js 14 Edge</span>
              </div>
            </div>
          </div>

          {/* Card 2: 100% IP Ownership */}
          <div className="bg-white p-8 rounded-2xl border border-[#E2E8F0] shadow-sm flex flex-col justify-between group hover:border-[#38BDF8] hover:shadow-md transition-all duration-300">
            <div className="p-3 rounded-xl bg-slate-100 text-[#0F172A] border border-slate-200 w-max mb-6">
              <ShieldCheck className="w-6 h-6 text-[#0284C7]" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#0F172A] mb-2">100% IP & Code Ownership</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                All Figma files, source repositories, database schemas, and intellectual property belong 100% to your company upon milestone completion.
              </p>
            </div>
          </div>

          {/* Card 3: Senior Team Direct Channel */}
          <div className="bg-white p-8 rounded-2xl border border-[#E2E8F0] shadow-sm flex flex-col justify-between group hover:border-[#38BDF8] hover:shadow-md transition-all duration-300">
            <div className="p-3 rounded-xl bg-slate-100 text-[#0F172A] border border-slate-200 w-max mb-6">
              <HeartHandshake className="w-6 h-6 text-[#0284C7]" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#0F172A] mb-2">Direct Founder & Senior Access</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                No account managers or middle layers. You communicate directly with the senior designers and developers building your product.
              </p>
            </div>
          </div>

          {/* Card 4: Span 2 - Modern Stack */}
          <div className="md:col-span-2 bg-white p-8 rounded-2xl border border-[#E2E8F0] shadow-sm flex flex-col justify-between group hover:border-[#38BDF8] hover:shadow-md transition-all duration-300">
            <div className="flex items-start justify-between mb-6">
              <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200">
                <Cpu className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-100 text-slate-700 border border-slate-200">
                Modern Stack Architecture
              </span>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#0F172A] mb-2">Built With Next.js 14, React & Tailwind</h3>
              <p className="text-sm text-[#475569] leading-relaxed max-w-xl">
                We avoid proprietary visual builders or bloated theme frameworks. Every project is engineered cleanly with modern web standards, TypeScript safety, and extensible component APIs.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
