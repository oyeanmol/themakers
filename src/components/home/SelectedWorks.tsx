"use client";

import React from "react";
import Link from "next/link";
import { worksData } from "@/content/works";
import { CodedProjectMockup } from "@/components/visuals/CodedProjectMockup";
import { ArrowRight } from "lucide-react";

export const SelectedWorks: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-[#F5F5F7] text-black" id="works">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-mono uppercase tracking-[0.2em] font-semibold text-neutral-500 mb-4">
            WORKS
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-black leading-tight mb-6">
            Highlighted Projects <br /> That Made a Real Impact
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-8 max-w-xl mx-auto">
            From branding to websites and modern web platforms, we help visionary teams design, build, and launch digital products fast.
          </p>
          <Link
            href="/works"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-black text-white hover:bg-neutral-800 text-sm font-medium transition-all duration-200"
          >
            <div className="w-5 h-5 rounded-md bg-white/20 flex items-center justify-center text-white">
              <ArrowRight className="w-3 h-3" />
            </div>
            <span>All Projects</span>
          </Link>
        </div>

        {/* Alternating Project Showcases */}
        <div className="space-y-24 sm:space-y-32">
          {worksData.map((project, idx) => {
            const isEven = idx % 2 === 1;

            return (
              <div
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Content Block */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-mono font-bold tracking-wider uppercase text-black">
                      {project.client}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase bg-black/5 border border-black/10 text-neutral-600">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-black leading-tight mb-4">
                    {project.title}
                  </h3>

                  {project.metrics && (
                    <div className="inline-block mb-6">
                      <span className="px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                        {project.metrics}
                      </span>
                    </div>
                  )}

                  <p className="text-sm text-neutral-600 leading-relaxed mb-8 max-w-md">
                    {project.description}
                  </p>

                  <div className="mb-8">
                    <Link
                      href={`/works/${project.slug}`}
                      className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#EAEAEA] hover:bg-[#DFDFDF] text-black font-medium text-sm transition-all duration-200 shadow-sm"
                    >
                      <div className="w-6 h-6 rounded-md bg-black flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                      <span>View Case</span>
                    </Link>
                  </div>

                  {/* Tag Pills */}
                  <div className="flex flex-wrap gap-2">
                    {(project.services || []).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-white border border-black/10 text-neutral-700 shadow-2xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Visual Mockup Block */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Link href={`/works/${project.slug}`} className="block">
                    <CodedProjectMockup project={project} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
