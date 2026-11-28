import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Studio Deck — Capabilities & Operating Model",
  description: "Download and explore TheMakers Studio Deck: Our creative vision, engineering architecture, and engagement models for ambitious digital brands.",
  alternates: {
    canonical: "/deck",
  },
};

export default function StudioDeckPage() {
  const deckSlides = [
    {
      number: "01",
      tag: "FOUNDATION",
      title: "Who We Are",
      description: "TheMakers is a founder-led creative and technology studio uniting editorial design aesthetic with modern software engineering.",
      points: [
        "Founder-led agile team with zero middle-management overhead",
        "Direct collaboration with the senior builders shaping your product",
        "Deep cross-disciplinary expertise across design and production code",
      ],
    },
    {
      number: "02",
      tag: "CAPABILITIES",
      title: "Creative & Engineering Pillars",
      description: "We don't separate creative concept from technical execution. We build the full digital solution.",
      points: [
        "Web Platforms: Sub-second Next.js web applications and e-commerce storefronts",
        "Mobile Development: Cross-platform iOS and Android apps with fluid gestures",
        "Brand Identity: Editorial visual systems, typography tokens, and design libraries",
        "AI Automation: LLM-powered pipelines, API integrations, and webhook orchestration",
      ],
    },
    {
      number: "03",
      tag: "OPERATING MODEL",
      title: "How We Deliver",
      description: "Structured around clarity, speed, and genuine client empowerment from discovery to launch.",
      points: [
        "3-Phase Execution: Discover & Scope → Design & Build → Review & Launch",
        "Transparent milestone signoffs with clearly defined revision rounds",
        "100% intellectual property transfer: You own all Figma files, source code, and assets",
      ],
    },
    {
      number: "04",
      tag: "PRICING & ENGAGEMENT",
      title: "Transparent Investment Models",
      description: "Fixed-scope project builds starting from ₹10,000 to custom enterprise platforms and dedicated care retainers.",
      points: [
        "Starter Website: Focused single-page launches from ₹10,000",
        "Business Development: Multi-page high-conversion presence (₹30,000)",
        "Advance Digital Experience: Bespoke UI/UX, animations & APIs (₹50,000)",
        "Custom Solutions: Full-stack applications & AI integrations via custom scoping",
      ],
    },
  ];

  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Region */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.2em] font-semibold text-[#38BDF8] mb-4">
            STUDIO DECK
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
            TheMakers Studio Deck &amp; Capabilities
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-8 max-w-xl mx-auto">
            A comprehensive overview of our creative philosophy, technical stack, delivery operating model, and engagement packages.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact?intent=deck"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs sm:text-sm hover:bg-neutral-200 transition-all shadow-md group"
            >
              <span>Schedule Intro Call</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <a
              href={`mailto:${siteConfig.contact.email}?subject=Request Studio Deck PDF`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm transition-all"
            >
              <Download className="w-4 h-4 text-[#38BDF8]" />
              <span>Request Deck via Email</span>
            </a>
          </div>
        </div>

        {/* Deck Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {deckSlides.map((slide) => (
            <div
              key={slide.number}
              className="bg-[#0D0D12] rounded-3xl p-8 sm:p-10 border border-white/10 flex flex-col justify-between hover:border-[#38BDF8]/40 transition-all duration-300 shadow-xl group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#38BDF8] uppercase">
                    {slide.tag}
                  </span>
                  <span className="text-2xl font-mono font-extrabold text-neutral-700 group-hover:text-neutral-500 transition-colors">
                    {slide.number}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-4">
                  {slide.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-6 font-normal">
                  {slide.description}
                </p>

                <ul className="space-y-3 pt-6 border-t border-white/5">
                  {slide.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-neutral-900 to-black p-8 sm:p-12 border border-white/10 text-center max-w-4xl mx-auto flex flex-col items-center">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-2">PARTNERSHIP INQUIRIES</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4">
            Ready to Build Your Next Digital Product?
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-lg mb-8 leading-relaxed">
            Whether you need a focused one-page launch, a complete brand and web platform, or custom AI workflow automation, we are ready to collaborate.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 py-3.5 px-7 rounded-full bg-white text-black font-bold text-sm hover:bg-neutral-200 transition-all shadow-lg"
          >
            <span>Let&apos;s Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
