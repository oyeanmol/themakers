"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { worksData } from "@/content/works";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export const Footer: React.FC = () => {
  // Approved categories for "We Design For"
  const designForCategories = [
    "ARTIFICIAL INTELLIGENCE",
    "WEB3 & BLOCKCHAIN",
    "FINTECH",
    "SAAS",
    "B2B",
    "ECOMMERCE",
    "IT",
    "TECH",
  ];

  return (
    <footer className="relative bg-[#050505] text-white pt-20 pb-0 overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* TOP REGION: Brand + Start a Project + Navigation & Services Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16">
          
          {/* Column 1 (Left): Brand + Bio + Start a Project CTA */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md" aria-label="TheMakers Home">
              <BrandLogo width={168} priority />
            </Link>

            <p className="text-xs sm:text-sm text-neutral-400 max-w-sm leading-relaxed">
              TheMakers is a founder-led creative &amp; technology studio helping startups build digital products, websites, brands and design systems through accessible packages and custom partnerships.
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3.5 py-3 px-5 rounded-full bg-white text-neutral-950 font-bold text-xs sm:text-sm hover:bg-neutral-100 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 ease-out shadow-md hover:shadow-lg group outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] focus-visible:ring-white motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
              >
                <span className="w-6 h-6 rounded-full bg-neutral-950 text-white flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:translate-x-1 transition-transform duration-200 ease-out motion-reduce:group-hover:scale-100 motion-reduce:group-hover:translate-x-0">
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
                <span>Start a Project</span>
              </Link>
            </div>
          </div>

          {/* Column 2: Studio Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              TheMakers Studio
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-white transition-colors">
                  Process
                </Link>
              </li>
              <li>
                <Link href="/works" className="hover:text-white transition-colors">
                  Works (Case)
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Link href="/showcase" className="hover:text-white transition-colors">
                  Showcase
                </Link>
                <span className="text-[10px] font-mono font-bold text-[#38BDF8] uppercase tracking-wider">
                  NEW
                </span>
              </li>
              <li>
                <Link href="/#testimonials" className="hover:text-white transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/deck" className="hover:text-white transition-colors">
                  Studio Deck
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Primary Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-400">
              <li>
                <Link href="/services/web-development" className="hover:text-white transition-colors">
                  Website Design & Dev
                </Link>
              </li>
              <li>
                <Link href="/services/mobile-app-development" className="hover:text-white transition-colors">
                  Mobile App Design & Dev
                </Link>
              </li>
              <li>
                <Link href="/services/ui-ux-design" className="hover:text-white transition-colors">
                  UI/UX & Design Systems
                </Link>
              </li>
              <li>
                <Link href="/services/saas-development" className="hover:text-white transition-colors">
                  SaaS MVP Platforms
                </Link>
              </li>
              <li>
                <Link href="/services/ai-workflow-automation" className="hover:text-white transition-colors">
                  AI Workflow Automation
                </Link>
              </li>
              <li>
                <Link href="/services/brand-identity" className="hover:text-white transition-colors">
                  Brand Identity Design
                </Link>
              </li>
              <li>
                <Link href="/services/ui-ux-design" className="hover:text-white transition-colors">
                  UX Audit & Optimization
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Offerings & Subscriptions */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                Retainers & Packages
              </h3>
              <span className="text-[10px] font-mono font-bold text-[#38BDF8] uppercase tracking-wider">
                NEW
              </span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-400">
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Design Care Subscription
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Starter Website (from ₹10,000)
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Business Development (₹30,000)
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Advance Digital Experience (₹50,000)
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-white transition-colors">
                  Rapid 48-Hour Turnkey
                </Link>
              </li>
              <li>
                <Link href="/contact?intent=call" className="hover:text-white transition-colors">
                  Technical Scoping Call
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* MIDDLE REGION: We Design For + Popular Case Studies + Resources */}
        <div className="border-t border-neutral-800/80 pt-12 pb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            
            {/* Middle Column 1: We Design For Pills */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                We Design For
              </h3>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 pt-1 text-xs font-mono text-neutral-400">
                {designForCategories.map((category, idx) => (
                  <React.Fragment key={category}>
                    <span className="hover:text-white transition-colors">{category}</span>
                    {idx < designForCategories.length - 1 && <span className="text-white/20">/</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Middle Column 2: Popular Case Studies from actual worksData */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                Popular Case Studies
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm">
                {worksData.slice(0, 5).map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/works/${item.slug}`}
                      className="text-neutral-300 hover:text-white transition-colors block leading-snug group"
                    >
                      <span className="font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                        {item.title}
                      </span>
                      <span className="text-neutral-500 font-normal ml-1.5">
                        — {item.subtitle}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Middle Column 3: Resources */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                Resources
              </h3>
              <div className="space-y-4 text-xs sm:text-sm text-neutral-400">
                <div>
                  <Link href="/blog" className="font-semibold text-white hover:text-[#38BDF8] transition-colors block">
                    TheMakers Blog
                  </Link>
                  <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                    Technical deep-dives on sub-second Next.js architecture, AI workflows and design systems.
                  </p>
                </div>
                <div>
                  <Link href="/legal/service-agreement" className="font-semibold text-white hover:text-[#38BDF8] transition-colors block">
                    Client Delivery SLA
                  </Link>
                  <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                    Clear milestone guidelines, revision round parameters and 100% IP code transfer.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* BOTTOM REGION: Social Outlined Pills Row */}
        <div className="border-t border-neutral-800/80 pt-8 pb-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <a
              href={siteConfig.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white/60 hover:bg-white/[0.08] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] text-[10px] sm:text-[11px] font-mono tracking-wider transition-all duration-200 ease-out inline-flex items-center min-h-[32px] outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              INSTAGRAM
            </a>
            <a
              href={siteConfig.socials.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white/60 hover:bg-white/[0.08] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] text-[10px] sm:text-[11px] font-mono tracking-wider transition-all duration-200 ease-out inline-flex items-center min-h-[32px] outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              FACEBOOK
            </a>
            <a
              href={siteConfig.contact.emailUrl}
              className="px-3.5 py-1 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white/60 hover:bg-white/[0.08] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] text-[10px] sm:text-[11px] font-mono tracking-wider transition-all duration-200 ease-out inline-flex items-center min-h-[32px] outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              EMAIL
            </a>
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white/60 hover:bg-white/[0.08] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] text-[10px] sm:text-[11px] font-mono tracking-wider transition-all duration-200 ease-out inline-flex items-center min-h-[32px] outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              WHATSAPP
            </a>
          </div>
        </div>

        {/* Copyright & Real Policy Links */}
        <div className="pt-4 pb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-neutral-400">
          <div>
            <p>© 2026 {siteConfig.name} Studio | All rights reserved.</p>
            <p className="text-[11px] text-neutral-500 mt-1 font-mono">
              Direct Desk: {siteConfig.contact.phoneDisplay} | {siteConfig.contact.email}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-mono">
            <Link href="/legal/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/legal/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/legal/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <Link href="/legal/refund-cancellation" className="hover:text-white transition-colors">
              Refund & Cancellation
            </Link>
          </div>
        </div>

      </div>

      {/* GIANT OVERSIZED WORDMARK AT BOTTOM CROPPED BY VIEWPORT (strictly non-H1, overflow-hidden) */}
      <div className="w-full text-center select-none overflow-hidden pointer-events-none mt-2 sm:mt-4">
        <div className="text-[clamp(64px,18vw,280px)] font-black text-transparent bg-clip-text bg-gradient-to-b from-white/20 via-white/5 to-transparent leading-none tracking-tighter text-center -mb-6 sm:-mb-12 md:-mb-20 font-sans">
          TheMakers
        </div>
      </div>
    </footer>
  );
};
