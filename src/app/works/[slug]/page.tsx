import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { worksData } from "@/content/works";
import { TextRollButton } from "@/components/ui/TextRollButton";
import { CodedProjectMockup } from "@/components/visuals/CodedProjectMockup";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return worksData.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = worksData.find((w) => w.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} Case Study`,
    description: project.description,
    alternates: {
      canonical: `/works/${slug}`,
    },
  };
}

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = worksData.find((w) => w.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/works"
          className="inline-flex items-center gap-2 text-xs font-mono text-white/50 hover:text-[#38BDF8] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Works</span>
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-white tracking-wide">
              {project.client}
            </span>
            <span className="text-white/30">•</span>
            <span className="text-[#38BDF8] font-medium">
              {project.category}
            </span>
          </div>

          {project.externalUrl && (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/70 hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <span>{project.externalUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
              <span className="text-[#38BDF8]">↗</span>
            </a>
          )}
        </div>

        <h1 className="text-4xl sm:text-6xl font-semibold text-white tracking-tight mb-4">
          {project.title}
        </h1>

        <p className="text-lg text-white/70 mb-8 font-normal">
          {project.subtitle}
        </p>

        {/* Project Meta Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl glass-panel border border-white/10 mb-12 text-xs">
          <div>
            <div className="text-white/40 font-mono uppercase mb-1">Client</div>
            <div className="text-white font-medium">{project.client}</div>
          </div>
          <div>
            <div className="text-white/40 font-mono uppercase mb-1">Year</div>
            <div className="text-white font-medium">{project.year}</div>
          </div>
          <div>
            <div className="text-white/40 font-mono uppercase mb-1">Services</div>
            <div className="text-white font-medium">{project.services.join(", ")}</div>
          </div>
          <div>
            <div className="text-white/40 font-mono uppercase mb-1">Category</div>
            <div className="text-white font-medium">{project.category}</div>
          </div>
        </div>

        {/* Coded Visual Display */}
        <div className="mb-12">
          <CodedProjectMockup project={project} />
        </div>

        {/* Formatted Markdown Content Section */}
        <div className="mb-16">
          <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-white/10">
            <MarkdownRenderer content={project.contentMd} />
          </div>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-white/10 text-center">
          <h3 className="text-2xl font-semibold text-white mb-3">Want a similar product for your business?</h3>
          <p className="text-sm text-white/70 max-w-md mx-auto mb-6">
            Let&apos;s discuss your design and engineering requirements.
          </p>
          <TextRollButton label="Start a Project" href="/contact" size="lg" />
        </div>
      </div>
    </div>
  );
}