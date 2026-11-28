import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { worksData } from "@/content/works";
import { CodedProjectMockup } from "@/components/visuals/CodedProjectMockup";
import { TextRollButton } from "@/components/ui/TextRollButton";
import { ArrowUpRight, Sparkles, Layers, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Visual Showcase & Design Gallery",
  description: "Explore TheMakers visual showcase of Next.js web applications, e-commerce storefronts, and brand systems.",
  alternates: {
    canonical: "/showcase",
  },
};

export default function ShowcasePage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="VISUAL SHOWCASE"
          title="Digital Craft & Interface Gallery"
          subtitle="A visual index of our engineered websites, bespoke interfaces, and interactive brand platforms."
        />

        {/* Feature Highlights Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
          <div className="glass-panel p-6 rounded-2xl border border-white/10 flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8] shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-1">Tailored Visual Direction</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                Every project is crafted with bespoke typography, custom palette tokens, and fluid layout hierarchy.
              </p>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/10 flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8] shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-1">Sub-Second Modern Stack</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                Engineered with Next.js App Router, Tailwind CSS, and Framer Motion for 95+ mobile Lighthouse scores.
              </p>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/10 flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-1">Transparent Production</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                Clear scope definitions, honest delivery milestones, and complete client ownership of code and assets.
              </p>
            </div>
          </div>
        </div>

        {/* Visual Showcase Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-12">
          {worksData.map((project) => (
            <div
              key={project.id}
              className="glass-panel rounded-2xl border border-white/10 overflow-hidden hover:border-[#38BDF8]/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="p-4 sm:p-5">
                <CodedProjectMockup project={project} />
              </div>

              <div className="p-6 pt-0 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8] font-semibold">
                      {project.category}
                    </span>
                    <span className="text-xs text-white/40 font-mono">{project.year}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-[#38BDF8] transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs text-white/65 leading-relaxed mb-6">
                    {project.subtitle}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-white/50">{project.client}</span>
                  <Link
                    href={`/works/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] group-hover:underline"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Showcase CTA */}
        <div className="glass-panel p-8 sm:p-12 rounded-2xl border border-white/10 text-center max-w-3xl mx-auto my-16 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">
            Ready to build your digital presence?
          </h2>
          <p className="text-sm text-white/70 max-w-xl mx-auto leading-relaxed">
            From single-page Starter websites starting at ₹10,000 to bespoke multi-page platforms and custom web applications.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <TextRollButton label="View Pricing & Plans" href="/pricing" size="lg" />
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-semibold transition-colors"
            >
              Start a Conversation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
