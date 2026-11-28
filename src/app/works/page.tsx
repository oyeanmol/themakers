import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { worksData } from "@/content/works";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CodedProjectMockup } from "@/components/visuals/CodedProjectMockup";

export const metadata: Metadata = {
  title: "Selected Works & Case Studies",
  description: "Browse featured projects built by TheMakers Studio across Web Development, Mobile Apps, SaaS Platforms, AI Automation, and Brand Identity.",
  alternates: {
    canonical: "/works",
  },
};

export default function WorksPage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="PORTFOLIO & CASE STUDIES"
          title="Selected Works & Digital Architecture"
          subtitle="Explore our design and engineering work across web applications, mobile companion apps, and brand systems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-12">
          {worksData.map((project) => (
            <Link key={project.id} href={`/works/${project.slug}`} className="group block">
              <CodedProjectMockup project={project} />
              <div className="mt-4">
                <p className="text-xs text-white/60 font-normal line-clamp-2">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
