"use client";

import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { clientCommitments, verifiedTestimonials } from "@/content/testimonials";
import { Reveal } from "@/components/ui/Reveal";
import {
  Users,
  FileCheck2,
  ShieldCheck,
  Zap,
  Clock,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
} from "lucide-react";

export const TestimonialsCarousel: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    Users,
    FileCheck2,
    ShieldCheck,
    Zap,
    Clock,
    CheckCircle2,
  };

  return (
    <section className="py-24 md:py-32 bg-[#050505] border-b border-white/10 overflow-hidden text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="OUR CLIENT PROMISE"
          title="What You Can Expect When Working With TheMakers"
          subtitle="We prioritize radical transparency, documented scopes, and uncompromised engineering velocity over marketing fluff."
        />

        {/* If verified customer reviews exist, render them here */}
        {verifiedTestimonials.length > 0 && (
          <div className="my-12">
            <h3 className="text-sm font-mono uppercase tracking-wider text-[#38BDF8] mb-6">
              Verified Client Feedback
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {verifiedTestimonials.map((item) => (
                <div
                  key={item.id}
                  className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col justify-between"
                >
                  <p className="text-sm text-white/80 leading-relaxed italic mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-sm text-white">{item.authorName}</div>
                      <div className="text-xs text-white/50">{item.authorRole}, {item.company}</div>
                    </div>
                    <span className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Verified Client
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Client Standards & Process Commitments Grid */}
        <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-12">
          {clientCommitments.map((item) => {
            const IconComp = iconMap[item.iconName] || CheckCircle2;

            return (
              <div
                key={item.id}
                className="glass-panel p-7 rounded-2xl border border-white/10 hover:border-[#38BDF8]/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20 group-hover:bg-[#38BDF8] group-hover:text-black transition-colors">
                      <IconComp className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    {item.metric && (
                      <span className="text-xs font-mono font-medium text-[#38BDF8]">
                        {item.metric}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#38BDF8] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center text-[11px] text-[#38BDF8] font-semibold gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Standard on every package</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </Reveal>

        {/* Discussion Callout Box */}
        <div className="mt-16 p-8 rounded-2xl bg-white/[0.02] border border-white/10 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base font-semibold text-white flex items-center justify-center sm:justify-start gap-2">
              <MessageSquare className="w-4 h-4 text-[#38BDF8]" />
              <span>Have a project idea? Let&apos;s review requirements together.</span>
            </h4>
            <p className="text-xs text-white/60">
              Get an honest appraisal of whether your project fits our 48-hour Starter tier, Business multi-page scope, or Custom discovery.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-black text-xs font-semibold transition-all whitespace-nowrap shadow-sm shrink-0"
          >
            Start a Project Brief
          </Link>
        </div>
      </div>
    </section>
  );
};
