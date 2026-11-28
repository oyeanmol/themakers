"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { worksData } from "@/content/works";
import { CodedProjectMockup } from "@/components/visuals/CodedProjectMockup";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const SelectedWorks: React.FC = () => {
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    // Respect prefers-reduced-motion: skip scale/dim animation if user prefers reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const mm = gsap.matchMedia();

    // Desktop: Sticky stacking cards with scrubbed scale & depth transition
    mm.add("(min-width: 1024px)", () => {
      const cards = cardsRef.current.filter((c): c is HTMLDivElement => Boolean(c));

      cards.forEach((card, i) => {
        const nextCard = cards[i + 1];
        if (nextCard) {
          // As the following card moves into place, scale & dim the current card smoothly
          gsap.to(card, {
            scale: 0.94 - i * 0.01,
            opacity: 0.88,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 85%",
              end: "top 180px",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }
      });
    });

    // Mobile / Tablet: Responsive progressive stacking cards with proportionate scale & offset
    mm.add("(max-width: 1023px)", () => {
      const cards = cardsRef.current.filter((c): c is HTMLDivElement => Boolean(c));

      cards.forEach((card, i) => {
        const nextCard = cards[i + 1];
        if (nextCard) {
          // Progressively scale & dim previous card as incoming card scrolls over it
          gsap.to(card, {
            scale: 0.96 - i * 0.012,
            opacity: 0.9,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 85%",
              end: "top 120px",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }
      });
    });

    // Recalculate ScrollTrigger on mount and viewport size change
    ScrollTrigger.refresh();

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section className="py-24 md:py-32 bg-[#F5F5F7] text-black" id="works">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <p className="text-xs uppercase tracking-wider font-semibold text-neutral-500 mb-3">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-black leading-tight mb-6">
            Highlighted Projects <br /> That Made a Real Impact
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-8 max-w-xl mx-auto">
            From branding to websites and modern web platforms, we help visionary teams design, build, and launch digital products fast.
          </p>
          <Link
            href="/works"
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-black text-white hover:bg-neutral-800 text-sm font-medium transition-all duration-200 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
          >
            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform duration-200">
              <ArrowRight className="w-3 h-3" />
            </div>
            <span>All Projects</span>
          </Link>
        </div>

        {/* Scroll-Driven Stacking Cards Container with responsive base & offset tokens */}
        <div 
          ref={cardsContainerRef} 
          className="relative w-full [--stack-base:68px] [--stack-offset:10px] sm:[--stack-base:76px] sm:[--stack-offset:12px] lg:[--stack-base:88px] lg:[--stack-offset:16px]"
        >
          {worksData.map((project, idx) => {
            const isEven = idx % 2 === 1;

            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                style={{
                  position: "sticky",
                  zIndex: idx + 10,
                  top: `calc(var(--stack-base, 68px) + ${idx} * var(--stack-offset, 10px))`,
                }}
                className={`work-card w-full bg-white rounded-[24px] sm:rounded-[36px] p-5 sm:p-8 lg:p-11 border border-neutral-200/90 shadow-xl transition-shadow duration-300 sticky ${
                  idx < worksData.length - 1 ? "mb-12 sm:mb-20 lg:mb-32" : "mb-0"
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
                  
                  {/* Content Block */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-center ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-3 sm:mb-4 text-xs">
                      <span className="font-semibold text-neutral-900 tracking-tight">
                        {project.client}
                      </span>
                      <span className="text-neutral-300 font-light">•</span>
                      <span className="text-neutral-500 font-medium">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-black leading-tight mb-3 sm:mb-4">
                      {project.title}
                    </h3>

                    {project.metrics && (
                      <div className="flex items-center gap-2 mb-4 sm:mb-6 text-xs font-mono font-semibold text-blue-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                        <span>{project.metrics}</span>
                      </div>
                    )}

                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6 sm:mb-8 max-w-md line-clamp-3 sm:line-clamp-none">
                      {project.description}
                    </p>

                    <div className="mb-6 sm:mb-8 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/works/${project.slug}`}
                        className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#EAEAEA] hover:bg-[#DFDFDF] text-black font-medium text-xs sm:text-sm transition-all duration-200 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
                      >
                        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-black flex items-center justify-center text-white group-hover:translate-x-1 transition-transform duration-200">
                          <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </div>
                        <span>View Case</span>
                      </Link>

                      {project.externalUrl && (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-neutral-300 text-neutral-800 hover:text-black hover:border-black/40 text-[11px] sm:text-xs font-mono font-medium transition-colors"
                        >
                          <span>{project.externalUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                          <span className="text-[#38BDF8]">↗</span>
                        </a>
                      )}
                    </div>

                    {/* Clean Typographic Services Row */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-neutral-500 pt-2 border-t border-neutral-100">
                      {(project.services || []).map((tag, tIdx) => (
                        <React.Fragment key={tIdx}>
                          <span className="font-medium hover:text-neutral-800 transition-colors">
                            {tag}
                          </span>
                          {tIdx < (project.services || []).length - 1 && (
                            <span className="text-neutral-300 select-none">/</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Visual Mockup Block */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Link href={`/works/${project.slug}`} className="block group">
                      <CodedProjectMockup project={project} />
                    </Link>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
