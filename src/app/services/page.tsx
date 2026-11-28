import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { servicesData } from "@/content/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextRollButton } from "@/components/ui/TextRollButton";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description: "Explore our 6 core design and development service offerings: Web Development, Mobile Apps, UI/UX Design, SaaS, AI Automation, and Brand Identity.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="OUR SERVICES"
          title="Full-Spectrum Product Design & Engineering"
          subtitle="We partner with startups and scale-ups to craft digital products that stand out and scale seamlessly."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
          {servicesData.map((svc) => (
            <div
              key={svc.slug}
              className="glass-panel p-8 rounded-2xl border border-white/10 flex flex-col justify-between group hover:border-[#38BDF8]/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xl font-mono font-bold text-[#38BDF8]">{svc.number}</span>
                  <span className="text-xs font-mono text-white/60">
                    {svc.tags.length} Capabilities
                  </span>
                </div>
                <h2 className="text-2xl font-semibold text-white group-hover:text-[#38BDF8] transition-colors mb-3">
                  {svc.title}
                </h2>
                <p className="text-sm text-white/70 leading-relaxed mb-6">
                  {svc.shortDesc}
                </p>

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-8 text-xs font-mono text-white/60">
                  {svc.tags.map((tag, tIdx) => (
                    <React.Fragment key={tag}>
                      <span>{tag}</span>
                      {tIdx < svc.tags.length - 1 && <span className="text-white/20">/</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <Link
                href={`/services/${svc.slug}`}
                className="inline-flex items-center justify-between pt-4 border-t border-white/10 text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors"
              >
                <span>Explore Service Details</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center glass-panel p-12 rounded-2xl border border-white/10">
          <h2 className="text-3xl font-semibold text-white mb-4">Need a tailored solution for your project?</h2>
          <p className="text-sm text-white/70 max-w-xl mx-auto mb-6">
            We can combine design, full-stack engineering, and AI automation into a custom project scope.
          </p>
          <TextRollButton label="Schedule a Scoping Call" href="/contact" size="lg" />
        </div>
      </div>
    </div>
  );
}
