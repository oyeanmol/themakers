import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogData } from "@/content/blog";
import { TextRollButton } from "@/components/ui/TextRollButton";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";
import { ArrowLeft, Clock, Calendar, User } from "lucide-react";

export async function generateStaticParams() {
  return blogData.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogData.find((b) => b.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogData.find((b) => b.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono text-white/50 hover:text-[#38BDF8] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Insights</span>
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#38BDF8]/20 text-[#38BDF8] border border-[#38BDF8]/30">
            {post.category}
          </span>
          {post.isPlaceholder && <PlaceholderBadge label="STUDIO INSIGHT" />}
        </div>

        <h1 className="text-3xl sm:text-5xl font-semibold text-white tracking-tight leading-tight mb-6">
          {post.title}
        </h1>

        {/* Article Metadata */}
        <div className="flex flex-wrap items-center gap-6 pb-8 mb-8 border-b border-white/10 text-xs text-white/50 font-mono">
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>{post.readTime}</span>
          </div>
        </div>

        {/* Formatted Article Body Content */}
        <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 mb-12">
          <MarkdownRenderer content={post.contentMd} />
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-white/10 text-center">
          <h3 className="text-2xl font-semibold text-white mb-3">Enjoyed this perspective?</h3>
          <p className="text-sm text-white/70 max-w-md mx-auto mb-6">
            Let&apos;s build something great together. Schedule a discovery call with our team.
          </p>
          <TextRollButton label="Start a Conversation" href="/contact" size="lg" />
        </div>
      </div>
    </div>
  );
}
