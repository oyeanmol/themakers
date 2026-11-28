import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { servicesData } from "@/content/services";
import { TextRollButton } from "@/components/ui/TextRollButton";
import { Check, ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return servicesData.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = servicesData.find((s) => s.slug === slug);
  if (!svc) return { title: "Service Not Found" };
  return {
    title: `${svc.title} Services`,
    description: svc.shortDesc,
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = servicesData.find((s) => s.slug === slug);

  if (!svc) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-mono text-white/50 hover:text-[#38BDF8] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>

        <h1 className="text-4xl sm:text-6xl font-semibold text-white tracking-tight mb-6">
          {svc.title}
        </h1>

        <p className="text-xl text-white/80 leading-relaxed mb-12 font-normal">
          {svc.fullDesc}
        </p>

        {/* Deliverables & Capabilities List */}
        <div className="glass-panel p-8 rounded-2xl border border-white/10 mb-12">
          <h2 className="text-lg font-semibold text-white mb-6 uppercase tracking-wider font-mono text-xs text-[#38BDF8]">
            Key Capabilities & Deliverables
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {svc.features.map((feat, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span className="text-sm text-white/80">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sub-Tags */}
        <div className="mb-12">
          <h2 className="text-xs font-mono uppercase tracking-wider text-white/50 mb-4">
            Technologies & Frameworks Included
          </h2>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-white/70">
            {svc.tags.map((tag, tIdx) => (
              <React.Fragment key={tag}>
                <span>{tag}</span>
                {tIdx < svc.tags.length - 1 && <span className="text-white/25">/</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-white/10 text-center">
          <h3 className="text-2xl font-semibold text-white mb-3">Ready to build your {svc.title.toLowerCase()} solution?</h3>
          <p className="text-sm text-white/70 max-w-md mx-auto mb-6">
            Schedule a scoping call with our senior tech team to discuss timelines and deliverables.
          </p>
          <TextRollButton label="Start a Project" href="/contact" size="lg" />
        </div>
      </div>
    </div>
  );
}
