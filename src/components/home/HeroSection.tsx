"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { pageIntroVariants, scrollRevealChildVariants } from "@/lib/motion-variants";
import { ShaderGradientCard } from "@/components/visuals/ShaderGradientCard";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-24 pb-8 md:pt-28 md:pb-12 bg-black text-white overflow-hidden flex items-center">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* 2-Column Hero Grid matching Beew Studio Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Left Hero Card (8 cols) — Subtle Charcoal Gradient & Noise Depth */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={pageIntroVariants}
            className="lg:col-span-8 hero-white-card-gradient border border-black/5 rounded-[28px] p-6 sm:p-10 lg:p-12 shadow-2xl flex flex-col justify-between relative overflow-hidden text-black min-h-[580px]"
          >
            {/* Extremely Subtle Edge Vignette Layers */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/[0.035] via-transparent to-transparent pointer-events-none rounded-[28px] z-0" />
            <div className="absolute inset-0 bg-gradient-to-l from-black/[0.025] via-transparent to-transparent pointer-events-none rounded-[28px] z-0" />

            {/* Micro Stipple / Grain Noise Texture */}
            <div className="absolute inset-0 hero-white-card-noise pointer-events-none rounded-[28px] z-0" />

            <div className="relative z-10">
              {/* Eyebrow: Plain text, uppercase, crisp tracking */}
              <motion.p
                variants={scrollRevealChildVariants}
                className="text-[11px] sm:text-[12px] font-sans uppercase tracking-[0.12em] font-semibold text-[#474747] mb-6 sm:mb-8"
              >
                FOUNDER-LED CREATIVE &amp; TECHNOLOGY PARTNER
              </motion.p>

              {/* Main Headline: 2-line layout matching Beew reference */}
              <motion.h1
                variants={scrollRevealChildVariants}
                className="text-3xl sm:text-5xl lg:text-[46px] xl:text-[50px] font-bold tracking-tight text-black leading-[1.14] mb-8 sm:mb-10 max-w-4xl"
              >
                Design &amp; engineering partner <br className="hidden lg:inline" />
                <span className="font-normal text-[#474747]">for </span>
                ambitious AI, SaaS, <span className="font-normal text-[#474747]">and web platforms.</span>
              </motion.h1>

              {/* Action Buttons: Gray Pill + White Pill */}
              <motion.div variants={scrollRevealChildVariants} className="flex flex-wrap items-center gap-3 mb-10 sm:mb-16">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 pl-2 pr-5 py-2 rounded-full bg-[#EAEAEA] hover:bg-[#E0E0E0] text-black font-medium text-sm transition-all duration-200 shadow-xs"
                >
                  <div className="w-7 h-7 rounded-full bg-black flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                  <span>Contact now</span>
                </Link>

                <Link
                  href="/works"
                  className="inline-flex items-center px-6 py-2.5 rounded-full bg-white text-black border border-black/15 hover:bg-neutral-50 font-medium text-sm transition-all duration-200"
                >
                  <span>Works</span>
                </Link>
              </motion.div>
            </div>

            {/* Bottom Card Footer: Paragraph + Brand Logo Strip + Dribbble Badge */}
            <motion.div variants={scrollRevealChildVariants} className="relative z-10 pt-6 border-t border-black/5 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="max-w-md">
                <p className="text-xs sm:text-[13px] text-[#404040] leading-relaxed mb-6 font-normal">
                  TheMakers is a founder-led creative and technology studio. We engineer high-performance web platforms, React Native mobile apps, SaaS products, and brand identity systems for scaling businesses worldwide.
                </p>

                <div className="flex items-center gap-6 sm:gap-8 opacity-75 grayscale hover:grayscale-0 transition-all">
                  <span className="text-xs font-mono font-bold tracking-widest text-black">PYTH</span>
                  <span className="text-xs font-mono font-bold tracking-wider text-black">screenloop</span>
                  <span className="text-xs font-mono font-bold tracking-wider text-black">housr</span>
                </div>
              </div>

              {/* Authentic Dribbble Select Badge with Vector SVG */}
              <div className="hidden sm:flex flex-col items-center justify-center bg-white border border-black/15 rounded-t-xl rounded-b-md shadow-md overflow-hidden text-center self-end shrink-0 w-[72px]">
                <div className="pt-2 pb-1 px-2 flex flex-col items-center">
                  <div className="w-5 h-5 rounded-full border border-black/30 flex items-center justify-center text-black">
                    <svg className="w-3 h-3 text-black" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm9.849 10.428a10.02 10.02 0 0 0-4.053-.872c-.171-.383-.357-.763-.559-1.137 2.158-1.047 3.824-2.529 4.612-4.103a9.96 9.96 0 0 1 0 6.112zM12 2.04c2.443 0 4.685.86 6.446 2.298-.82 1.493-2.395 2.87-4.437 3.864-1.396-2.522-2.923-4.757-3.23-5.2A10.04 10.04 0 0 1 12 2.04zM8.337 3.992c.294.417 1.765 2.576 3.148 5.068-3.414 1.054-6.84 1.258-7.79 1.282A9.972 9.972 0 0 1 8.337 3.992zM2.04 12c0-.24.015-.478.043-.711.968-.024 4.887-.245 8.59-1.42.277.533.535 1.073.771 1.616-4.57 1.34-8.813 4.848-9.28 5.253A9.923 9.923 0 0 1 2.04 12zm3.176 6.096c.64-.53 4.49-3.712 8.878-5.011 1.107 2.91 1.572 5.865 1.688 6.666A9.957 9.957 0 0 1 12 21.96a9.93 9.93 0 0 1-6.784-3.864zm12.38 1.838c-.126-.814-.598-3.553-1.636-6.31 1.848-.38 3.75-.41 4.707-.384a9.948 9.948 0 0 1-3.071 6.694z" />
                    </svg>
                  </div>
                </div>
                <div className="w-full bg-[#18181B] py-0.5 text-center">
                  <span className="font-serif italic font-bold text-[11px] text-white tracking-tight">
                    Dribbble
                  </span>
                </div>
                <div className="w-full bg-white py-0.5 text-center">
                  <span className="text-[8px] font-mono tracking-widest uppercase font-bold text-black/80">
                    SELECT
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Stacked Promotional & Metric Cards (4 cols) */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={pageIntroVariants}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            {/* Top Card: TheMakers Studio Velocity with Animated WebGL Shader Background */}
            <motion.div
              variants={scrollRevealChildVariants}
              className="relative group rounded-[28px]"
            >
              {/* Soft Colored Ambient Glow on Hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/35 via-blue-600/30 to-cyan-400/40 rounded-[30px] blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none" />

              <ShaderGradientCard id="hero-design-club-card" className="shadow-xl border border-white/10 min-h-[350px]">
                <div className="p-7 sm:p-8 text-white relative flex flex-col justify-between h-full min-h-[350px]">
                  <div className="relative z-10">
                    <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[#00E5FF]">
                      STUDIO ACCESS
                    </span>
                    <h2 className="text-2xl sm:text-[28px] font-bold text-white tracking-tight mt-3 mb-2 leading-snug">
                      Design &amp; Dev <br className="hidden sm:inline" />Velocity
                    </h2>
                    <p className="text-sm text-white/85 leading-relaxed">
                      Dedicated <strong className="font-semibold text-white">design and engineering sprints</strong> for modern startups.
                    </p>
                  </div>

                  <div className="relative z-10 mt-8">
                    <Link
                      href="/pricing"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-semibold transition-all group/btn backdrop-blur-md shadow-sm"
                    >
                      <span>Explore Studio Access</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </ShaderGradientCard>
            </motion.div>

            {/* Bottom Card: Speculative Concept Showcase Card */}
            <motion.div
              variants={scrollRevealChildVariants}
              className="relative group rounded-[28px]"
            >
              {/* Subtle ambient border bloom */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-600/20 to-rose-600/20 rounded-[30px] blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none" />

              <Link href="/works/anek-saree" className="block group/case">
                <div className="rounded-[28px] overflow-hidden bg-[#18181B] border border-white/10 flex flex-col justify-between shadow-lg hover:border-white/25 transition-all">
                  <div className="relative w-full h-44 overflow-hidden">
                    <Image
                      src="/media/owner-hero-concept.png"
                      alt="Anek Saree E-Commerce Platform"
                      fill
                      className="object-cover object-center group-hover/case:scale-105 transition-transform duration-500"
                      priority
                    />
                    {/* Subtle dark gradient overlay on bottom of image for seamless transition */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent pointer-events-none opacity-80" />
                  </div>

                  <div className="p-4 sm:p-5 bg-[#18181B] text-white relative z-10 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] font-semibold block mb-0.5">
                        STUDIO SPECULATIVE BUILD
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-white mb-0.5">Anek Saree Storefront</h4>
                      <p className="text-xs text-neutral-400">Timeless handcrafted Indian saree storefront &amp; luxury digital catalog.</p>
                    </div>
                    <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0 group-hover/case:translate-x-0.5 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
