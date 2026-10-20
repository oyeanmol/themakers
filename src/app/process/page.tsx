import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextRollButton } from "@/components/ui/TextRollButton";
import { ProcessQueueMockup } from "@/components/home/ProcessQueueMockup";
import { Search, Palette, Code, Rocket, LifeBuoy } from "lucide-react";

export const metadata = {
  title: "Our Process & Engagement Model",
  description: "Learn how TheMakers Studio partners with startups and businesses across our 5-phase engagement model: Discover, Design, Build, Launch, and Support.",
};

export default function ProcessPage() {
  const phases = [
    {
      step: "01",
      icon: Search,
      title: "Discover & Scope",
      desc: "We analyze your business goals, user needs, and tech requirements to build a clear roadmap and milestone schedule.",
    },
    {
      step: "02",
      icon: Palette,
      title: "Design & Prototype",
      desc: "We craft wireframes, interactive Figma prototypes, and modular UI design systems with rapid feedback cycles.",
    },
    {
      step: "03",
      icon: Code,
      title: "Build & Test",
      desc: "We engineer your application using Next.js 14, React Native, or custom backend APIs targeting sub-second performance.",
    },
    {
      step: "04",
      icon: Rocket,
      title: "Launch & Deploy",
      desc: "We execute domain DNS configuration, Vercel/Cloudflare edge deployment, SEO indexing, and analytics setup.",
    },
    {
      step: "05",
      icon: LifeBuoy,
      title: "Support & Scale",
      desc: "30-day post-launch warranty plus flexible monthly support plans for ongoing feature development and updates.",
    },
  ];

  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="OUR ENGAGEMENT MODEL"
          title="The 5-Phase Product Engineering Process"
          subtitle="How we take ideas from discovery to deployment with total transparency and zero bloated overhead."
        />

        {/* 5 Phases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 my-16">
          {phases.map((p) => {
            const IconComp = p.icon;
            return (
              <div key={p.step} className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-[#38BDF8]">{p.step}</span>
                    <div className="p-2 rounded-lg bg-[#38BDF8]/10 text-[#38BDF8]">
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{p.title}</h3>
                  <p className="text-xs text-white/70 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Animated Task Queue Mockup */}
        <ProcessQueueMockup />

        <div className="mt-16 text-center glass-panel p-12 rounded-2xl border border-white/10">
          <h2 className="text-3xl font-semibold text-white mb-4">Ready to start phase one?</h2>
          <p className="text-sm text-white/70 max-w-xl mx-auto mb-6">
            Schedule a scoping call to discuss your project requirements and receive a detailed roadmap proposal.
          </p>
          <TextRollButton label="Schedule Discovery Call" href="/contact" size="lg" />
        </div>
      </div>
    </div>
  );
}
