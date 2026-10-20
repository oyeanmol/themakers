"use client";

import React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { blogData } from "@/content/blog";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight, Clock } from "lucide-react";

export const BlogCards: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-[#050505] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="STUDIO INSIGHTS"
            title="Latest Thinking & Technical Notes"
            subtitle="Articles on product design strategy, web performance, and AI workflow automation."
            className="mb-0 flex-1 max-w-xl"
          />
          <Link
            href="/blog"
            className="mt-4 md:mt-0 text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>Read all articles</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogData.slice(0, 3).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col justify-between group hover:border-[#38BDF8]/40 transition-all duration-300"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs font-mono text-white/50">
                  <span>{post.category}</span>
                  <div className="flex items-center gap-2">
                    {post.isPlaceholder && <PlaceholderBadge label="STUDIO INSIGHT" />}
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-white group-hover:text-[#38BDF8] transition-colors leading-snug mb-3">
                  {post.title}
                </h3>

                <p className="text-xs text-white/70 leading-relaxed line-clamp-3 mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50 font-mono">
                <span>{post.date}</span>
                <span className="text-[#38BDF8] group-hover:translate-x-1 transition-transform">Read Article →</span>
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
};