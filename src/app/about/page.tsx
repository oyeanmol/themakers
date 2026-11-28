import React from "react";
import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextRollButton } from "@/components/ui/TextRollButton";
import { ShieldCheck, Zap, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "About TheMakers Studio",
  description: "Learn about TheMakers, a modern Creative + Technology Studio based in Jaipur, India helping startups turn ideas into digital identities.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="ABOUT THEMAKERS"
          title="We Combine Design Clarity With Modern Engineering"
          subtitle="A senior team of product strategists, UI/UX designers, and full-stack developers operating with full transparency."
        />

        {/* Studio Philosophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-16">
          <div className="glass-panel p-8 rounded-2xl border border-white/10">
            <div className="p-3 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8] w-max mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Sub-Second Speed Target</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              We engineer web experiences that target 95+ performance scores across desktop and mobile devices. Zero layout shifts and sub-second rendering.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl border border-white/10">
            <div className="p-3 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8] w-max mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">100% IP Ownership</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              All Figma files, code repositories, database schemas, and intellectual property belong 100% to your company.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl border border-white/10">
            <div className="p-3 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8] w-max mb-6">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Direct Senior Channel</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              You communicate directly with the senior designers and developers building your product. No middle account managers.
            </p>
          </div>
        </div>

        {/* Studio Global Delivery Card */}
        <div className="glass-panel p-8 md:p-12 rounded-2xl border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8">
            <h2 className="text-3xl font-semibold text-white mb-4">
              Built for Ambitious Brands Worldwide
            </h2>
            <p className="text-base text-white/70 leading-relaxed max-w-xl">
              Operating as a remote-first studio delivering high-speed web platforms, modern UI systems, and tailored digital experiences for founders and businesses worldwide.
            </p>
          </div>
          <div className="md:col-span-4 text-left md:text-right">
            <TextRollButton label="Get in Touch" href="/contact" size="lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
