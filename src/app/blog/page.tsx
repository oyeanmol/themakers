import React from "react";
import Link from "next/link";
import { blogData } from "@/content/blog";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { Clock } from "lucide-react";

export const metadata = {
  title: "Studio Insights & Articles",
  description: "Read articles and technical notes from TheMakers Studio on design strategy, web performance, and AI workflow automation.",
};

export default function BlogPage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="STUDIO INSIGHTS"
          title="Articles, Strategy & Tech Notes"
          subtitle="Perspectives on building high-performance web applications, design systems, and AI workflows."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
          {blogData.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col justify-between group hover:border-[#38BDF8]/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 text-xs font-mono text-white/50">
                  <span>{post.category}</span>
                  <div className="flex items-center gap-2">
                    {post.isPlaceholder && <PlaceholderBadge label="STUDIO INSIGHT" />}
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                <h2 className="text-xl font-semibold text-white group-hover:text-[#38BDF8] transition-colors leading-snug mb-3">
                  {post.title}
                </h2>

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
        </div>
      </div>
    </div>
  );
}
