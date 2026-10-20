"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Marquee } from "@/components/ui/Marquee";
import { ExternalLink, Terminal } from "lucide-react";

interface ShowcaseCard {
  title: string;
  category: string;
  href: string;
  badge: "COMMISSIONED" | "SPECULATIVE" | "STUDIO";
  techStack: string;
  image?: string;
  type: "image" | "pawfee" | "flowdesk";
}

export const HeroWall: React.FC = () => {
  const showcaseItems: ShowcaseCard[] = [
    {
      title: "Anek Saree Luxury Storefront",
      category: "E-Commerce & Branding",
      href: "/works/anek-saree",
      badge: "SPECULATIVE",
      techStack: "Next.js 14 // Handcrafted Textiles",
      image: "/media/owner-hero-concept.png",
      type: "image",
    },
    {
      title: "The Pawfee House Café & Boutique",
      category: "Web Dev & Brand Identity",
      href: "/works/the-pawfee-house",
      badge: "COMMISSIONED",
      techStack: "Next.js App Router // Table Bookings",
      type: "pawfee",
    },
    {
      title: "Zaeh Fine Jewellery 3D Store",
      category: "Luxury Web & 3D",
      href: "/works/zaeh-jewellery",
      badge: "SPECULATIVE",
      techStack: "WebGL // Diamond Showcase",
      image: "/media/owner-zaeh-jewellery.png",
      type: "image",
    },
    {
      title: "Flowdesk AI Automation Engine",
      category: "AI & SaaS Platform",
      href: "/services/ai-workflow-automation",
      badge: "STUDIO",
      techStack: "LLM Pipeline // Multi-Agent Architecture",
      type: "flowdesk",
    },
    {
      title: "Urbané Minimalist Retail",
      category: "Modern Apparel Store",
      href: "/works/urbane-clothing",
      badge: "SPECULATIVE",
      techStack: "Headless Commerce // Tailwind CSS",
      image: "/media/owner-urbane-clothing.png",
      type: "image",
    },
    {
      title: "TheMakers Engineering Platform",
      category: "Design System & Web Apps",
      href: "/services/web-development",
      badge: "STUDIO",
      techStack: "TypeScript // Framer Motion",
      image: "/media/hero-club-card.png",
      type: "image",
    },
  ];

  return (
    <section
      aria-label="Interactive Showcase Wall"
      className="py-8 bg-[#050505] border-y border-white/10 overflow-hidden w-full max-w-full select-none"
    >
      <Marquee speedSeconds={22}>
        {showcaseItems.map((item, idx) => (
          <Link
            key={idx}
            href={item.href}
            aria-label={`View ${item.title} case study`}
            className="w-72 sm:w-80 glass-panel p-3.5 rounded-2xl border border-white/10 shrink-0 group hover:border-[#38BDF8]/60 hover:-translate-y-1 transition-all duration-300 block focus-visible:ring-2 focus-visible:ring-[#38BDF8] outline-none"
          >
            {/* Visual Panel */}
            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-3 bg-neutral-900 border border-white/5">
              {item.type === "image" && item.image && (
                <>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 288px, 320px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </>
              )}

              {item.type === "pawfee" && (
                <div className="absolute inset-0 bg-gradient-to-br from-amber-950/60 via-stone-900 to-black p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-amber-200/80 text-xs font-mono">
                    <span>🐾 Café + Boutique</span>
                    <span className="text-[10px] bg-amber-400/20 px-2 py-0.5 rounded-full border border-amber-400/30">Jaipur</span>
                  </div>
                  <div className="text-center py-2">
                    <span className="text-3xl block mb-1">🐾 ☕</span>
                    <span className="text-xs font-medium text-amber-100">Artisanal Pet Café & Table Booking</span>
                  </div>
                  <div className="text-[10px] font-mono text-amber-300/70 text-right">
                    Organic Menu // Verified
                  </div>
                </div>
              )}

              {item.type === "flowdesk" && (
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/60 via-slate-900 to-black p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[#38BDF8] text-xs font-mono">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>FLOWDESK_AI</span>
                    </span>
                    <span className="text-[10px] bg-[#38BDF8]/20 px-2 py-0.5 rounded-full text-[#38BDF8] border border-[#38BDF8]/30">Active</span>
                  </div>
                  <div className="space-y-1.5 my-auto">
                    <div className="h-1.5 w-3/4 bg-white/20 rounded-full" />
                    <div className="h-1.5 w-1/2 bg-[#38BDF8]/60 rounded-full" />
                    <div className="h-1.5 w-5/6 bg-white/10 rounded-full" />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-2 border-t border-white/10">
                    <span className="text-[#38BDF8]">⚡ Active Pipeline</span>
                    <span>Multi-Agent</span>
                  </div>
                </div>
              )}

              {/* Top pill badge */}
              <div className="absolute top-2.5 left-2.5 z-10">
                <span
                  className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full font-semibold tracking-wider ${
                    item.badge === "COMMISSIONED"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : item.badge === "SPECULATIVE"
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                      : "bg-[#38BDF8]/20 text-[#38BDF8] border border-[#38BDF8]/40"
                  }`}
                >
                  {item.badge === "COMMISSIONED"
                    ? "Commissioned Client"
                    : item.badge === "SPECULATIVE"
                    ? "Speculative Build"
                    : "Studio Platform"}
                </span>
              </div>

              {/* Hover arrow indicator */}
              <div className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/70 group-hover:text-[#38BDF8] group-hover:scale-110 transition-all opacity-0 group-hover:opacity-100">
                <ExternalLink className="w-3 h-3" />
              </div>
            </div>

            {/* Meta details */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <h3 className="font-semibold text-white group-hover:text-[#38BDF8] transition-colors truncate pr-2">
                  {item.title}
                </h3>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-white/50 pt-1 border-t border-white/5">
                <span className="text-[#38BDF8]/80">{item.category}</span>
                <span className="text-[10px] text-white/40 truncate max-w-[140px]">{item.techStack}</span>
              </div>
            </div>
          </Link>
        ))}
      </Marquee>
    </section>
  );
};
