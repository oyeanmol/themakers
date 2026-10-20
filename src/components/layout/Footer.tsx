"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { TextRollButton } from "@/components/ui/TextRollButton";

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#050505] border-t border-white/10 pt-20 pb-12 overflow-hidden text-white/70">
      {/* Subtle Decorative Top Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-28 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Footer Call to Action */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-start">
          <div className="lg:col-span-6">
            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-tight leading-tight mb-4">
              Have an idea? <br />
              <span className="text-[#38BDF8]">Let&apos;s turn it into an identity.</span>
            </h2>
            <p className="text-base text-white/70 max-w-lg mb-8">
              Whether you need a full digital brand, custom SaaS platform, or mobile app, we&apos;re ready to partner with you.
            </p>
            <TextRollButton label="Start a Project" href="/contact" size="lg" />
          </div>

          {/* Navigation Links Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Column 1: Navigation */}
            <div>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-white mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/works" className="hover:text-[#38BDF8] transition-colors">Works</Link></li>
                <li><Link href="/services" className="hover:text-[#38BDF8] transition-colors">Services</Link></li>
                <li><Link href="/process" className="hover:text-[#38BDF8] transition-colors">Process</Link></li>
                <li><Link href="/pricing" className="hover:text-[#38BDF8] transition-colors">Pricing</Link></li>
                <li><Link href="/about" className="hover:text-[#38BDF8] transition-colors">Company</Link></li>
                <li><Link href="/faq" className="hover:text-[#38BDF8] transition-colors">FAQ</Link></li>
              </ul>
            </div>

            {/* Column 2: Services */}
            <div>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-white mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/services/web-development" className="hover:text-[#38BDF8] transition-colors">Web Dev</Link></li>
                <li><Link href="/services/mobile-app-development" className="hover:text-[#38BDF8] transition-colors">Mobile Apps</Link></li>
                <li><Link href="/services/ui-ux-design" className="hover:text-[#38BDF8] transition-colors">UI/UX Design</Link></li>
                <li><Link href="/services/saas-development" className="hover:text-[#38BDF8] transition-colors">SaaS Platforms</Link></li>
                <li><Link href="/services/ai-workflow-automation" className="hover:text-[#38BDF8] transition-colors">AI Automation</Link></li>
                <li><Link href="/services/brand-identity" className="hover:text-[#38BDF8] transition-colors">Brand Identity</Link></li>
              </ul>
            </div>

            {/* Column 3: Contact & Studio Location */}
            <div>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-white mb-4">
                Studio Location
              </h3>
              <address className="not-italic text-sm space-y-2 leading-relaxed">
                <p className="text-white font-medium">{siteConfig.location.city}, {siteConfig.location.country}</p>
                <p className="text-white/60">{siteConfig.contact.email}</p>
                <p className="text-white/60">{siteConfig.contact.phone}</p>
              </address>
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-4">
                <a href={siteConfig.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#38BDF8] text-xs py-2 inline-flex items-center min-h-[44px]">X (Twitter)</a>
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#38BDF8] text-xs py-2 inline-flex items-center min-h-[44px]">LinkedIn</a>
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#38BDF8] text-xs py-2 inline-flex items-center min-h-[44px]">GitHub</a>
              </div>
            </div>
          </div>
        </div>

        {/* Audience Tags Marquee / Row */}
        <div className="py-8 border-b border-white/10 flex flex-wrap items-center gap-3 text-xs">
          <span className="font-mono text-white/60 uppercase">Who We Help:</span>
          {siteConfig.audienceTags.map((tag) => (
            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80">
              {tag}
            </span>
          ))}
        </div>

        {/* GIANT FOOTER WORDMARK (Strictly NOT an H1) */}
        <div className="pt-12 pb-8 text-center select-none overflow-hidden">
          <div className="text-[clamp(50px,14vw,200px)] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white/30 to-white/5 font-sans">
            TheMakers
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© 2026 {siteConfig.name} Studio. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/legal/terms" className="hover:text-white transition-colors py-2 inline-flex items-center min-h-[44px]">Terms of Service</Link>
            <Link href="/legal/privacy" className="hover:text-white transition-colors py-2 inline-flex items-center min-h-[44px]">Privacy Policy</Link>
            <Link href="/legal/cookie-policy" className="hover:text-white transition-colors py-2 inline-flex items-center min-h-[44px]">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
