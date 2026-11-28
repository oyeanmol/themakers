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
              {/* Editorial Section Identifier */}
              <motion.p
                variants={scrollRevealChildVariants}
                className="text-xs uppercase tracking-wider font-semibold text-[#474747] mb-6 sm:mb-8"
              >
                Founder-Led Creative &amp; Technology Studio
              </motion.p>

              {/* Main Headline */}
              <motion.h1
                variants={scrollRevealChildVariants}
                className="text-3xl sm:text-5xl lg:text-[46px] xl:text-[50px] font-bold tracking-tight text-black leading-[1.14] mb-8 sm:mb-10 max-w-4xl"
              >
                Design &amp; engineering partner <br className="hidden lg:inline" />
                <span className="font-normal text-[#474747]">for </span>
                ambitious AI, SaaS, web, and mobile platforms.
              </motion.h1>

              {/* Action Buttons: Gray Pill + White Pill */}
              <motion.div variants={scrollRevealChildVariants} className="flex flex-wrap items-center gap-3 mb-10 sm:mb-16">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 pl-2 pr-5 py-2 rounded-full bg-[#EAEAEA] hover:bg-[#E0E0E0] text-black font-medium text-sm transition-colors duration-200 shadow-xs"
                >
                  <div className="w-7 h-7 rounded-full bg-black flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                  <span>Contact now</span>
                </Link>

                <Link
                  href="/works"
                  className="inline-flex items-center px-6 py-2.5 rounded-full bg-white text-black border border-black/15 hover:bg-neutral-50 font-medium text-sm transition-colors duration-200"
                >
                  <span>Works</span>
                </Link>
              </motion.div>
            </div>

            {/* Bottom Card Footer: Paragraph */}
            <motion.div variants={scrollRevealChildVariants} className="relative z-10 pt-6 border-t border-black/5">
              <p className="text-xs sm:text-[13px] text-[#404040] leading-relaxed font-normal max-w-xl">
                We design and engineer high-performance websites, scalable web applications, SaaS products, mobile applications, and AI-powered solutions for businesses worldwide.
              </p>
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
                      TRANSPARENT PRICING
                    </span>
                    <h2 className="text-2xl sm:text-[28px] font-bold text-white tracking-tight mt-3 mb-2 leading-snug">
                      Web Development <br className="hidden sm:inline" />From ₹10,000
                    </h2>
                    <p className="text-sm text-white/85 leading-relaxed">
                      Eligible 1-page websites delivered in <strong className="font-semibold text-white">as little as 48 hours</strong>, or custom multi-page business builds.
                    </p>
                  </div>

                  <div className="relative z-10 mt-8">
                    <Link
                      href="/pricing"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-semibold transition-all group/btn backdrop-blur-md shadow-sm"
                    >
                      <span>Explore Pricing & Plans</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </ShaderGradientCard>
            </motion.div>

            {/* Bottom Card: Featured Project Showcase Card (Urmika Juris) */}
            <motion.div
              variants={scrollRevealChildVariants}
              className="relative group rounded-[28px]"
            >
              {/* Subtle ambient border bloom */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-600/20 to-rose-600/20 rounded-[30px] blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none" />

              <Link href="/works/urmika-juris" className="block group/case">
                <div className="rounded-[28px] overflow-hidden bg-[#18181B] border border-white/10 flex flex-col justify-between shadow-lg hover:border-white/25 transition-all">
                  <div className="relative w-full h-44 overflow-hidden">
                    <Image
                      src="/media/urmika-juris.jpg"
                      alt="Urmika Juris & Associates Legal Platform"
                      fill
                      className="object-cover object-top group-hover/case:scale-105 transition-transform duration-500"
                      priority
                    />
                    {/* Subtle dark gradient overlay on bottom of image for seamless transition */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent pointer-events-none opacity-80" />
                  </div>

                  <div className="p-4 sm:p-5 bg-[#18181B] text-white relative z-10 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] font-semibold block mb-0.5">
                        FEATURED PROJECT
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-white mb-0.5">Urmika Juris &amp; Associates</h4>
                      <p className="text-xs text-neutral-400">Strategic, ethical &amp; dedicated legal advocacy platform across Courts in India.</p>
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
