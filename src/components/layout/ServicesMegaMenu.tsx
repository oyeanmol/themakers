"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { megaMenuData } from "@/content/megaMenuData";

interface ServicesMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const ServicesMegaMenu: React.FC<ServicesMegaMenuProps> = ({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}) => {
  // Listen for Escape key press to close menu and return focus
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <motion.div
      id="services-mega-menu"
      role="region"
      aria-label="Services Navigation Menu"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute top-full left-0 right-0 w-full z-50 bg-[#000000] border-b border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.9)] overflow-hidden"
    >
      {/* Main 4-Column Content Area */}
      <div className="w-full max-w-[1536px] mx-auto px-6 sm:px-10 lg:px-12 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_0.84fr] gap-8 lg:gap-8 xl:gap-10 items-stretch">
          
          {/* Columns 1, 2, 3: Service Categories */}
          {megaMenuData.categories.map((col, idx) => (
            <div
              key={col.title}
              className={`flex flex-col justify-between ${
                idx < 3 ? "lg:border-r lg:border-white/10 lg:pr-8 xl:pr-10" : ""
              }`}
            >
              <div>
                {/* Clean Muted Category Eyebrow matching Reference */}
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500 font-semibold mb-5 sm:mb-6 select-none">
                  {col.title}
                </div>

                {/* Service Entries matching Reference (No cards, open spacious rows) */}
                <div className="space-y-4 sm:space-y-5">
                  {col.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={onClose}
                        className="group flex items-start gap-3.5 py-1.5 transition-colors duration-150 outline-none focus-visible:ring-1 focus-visible:ring-white rounded-md"
                      >
                        <div className="shrink-0 mt-0.5 text-neutral-400 group-hover:text-white transition-colors duration-150">
                          <Icon className="w-4 h-4 stroke-[1.75]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm sm:text-[15px] font-bold text-white group-hover:text-neutral-200 transition-colors tracking-tight">
                            {item.title}
                          </div>
                          <p className="text-xs text-neutral-400 font-normal leading-relaxed mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}

          {/* Column 4: Narrower Right-Side Promotional Panel (~21-22% width) */}
          <div className="flex flex-col justify-between gap-5 h-full pt-4 lg:pt-0">
            
            {/* Card A: Design Subscription (Dark base with cosmic purple/blue gradient) */}
            <Link
              href={megaMenuData.promotionalCards[0].href}
              onClick={onClose}
              className="rounded-[22px] p-5 sm:p-6 text-white relative overflow-hidden flex flex-col justify-between min-h-[175px] border border-purple-500/25 group hover:border-purple-500/50 transition-all duration-300 shadow-xl focus-visible:ring-2 focus-visible:ring-purple-400 outline-none"
              style={{
                background:
                  "radial-gradient(ellipse at 85% 20%, rgba(168, 85, 247, 0.45) 0%, rgba(99, 102, 241, 0.35) 40%, rgba(15, 12, 41, 0.95) 75%, #0B081E 100%)",
                boxShadow: "inset 0 0 50px rgba(168, 85, 247, 0.2)",
              }}
            >
              {/* Subtle Glowing Radial Layer */}
              <div
                className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(168,85,247,0.25)_0%,transparent_65%)] pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
                      {megaMenuData.promotionalCards[0].title}
                    </h4>
                    {megaMenuData.promotionalCards[0].badge && (
                      <span className="text-[10px] font-mono font-bold text-[#38BDF8] uppercase tracking-wider">
                        {megaMenuData.promotionalCards[0].badge}
                      </span>
                    )}
                  </div>
                  {/* Glowing 3D White/Silver Sphere */}
                  <div
                    className="w-7 h-7 rounded-full shrink-0 relative overflow-hidden"
                    style={{
                      background:
                        "radial-gradient(circle at 35% 35%, #FFFFFF 0%, #E2E8F0 45%, #64748B 85%, #334155 100%)",
                      boxShadow:
                        "inset -1px -1px 3px rgba(0,0,0,0.5), inset 1px 1px 3px rgba(255,255,255,0.9), 0 2px 8px rgba(255,255,255,0.25)",
                    }}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs text-neutral-300 font-normal leading-relaxed my-2 max-w-[220px]">
                  {megaMenuData.promotionalCards[0].description}
                </p>
              </div>

              <div className="relative z-10 mt-3 pt-2">
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-none">
                  {megaMenuData.promotionalCards[0].price}
                </div>
                <div className="text-[11px] font-medium text-sky-300 mt-1">
                  {megaMenuData.promotionalCards[0].priceQualifier}
                </div>
              </div>
            </Link>

            {/* Card B: Custom Project (Contrasting crisp white surface) */}
            <Link
              href={megaMenuData.promotionalCards[1].href}
              onClick={onClose}
              className="rounded-[22px] p-5 sm:p-6 bg-white text-neutral-950 relative overflow-hidden flex flex-col justify-between min-h-[175px] border border-neutral-200 group hover:border-neutral-400 transition-all duration-300 shadow-xl focus-visible:ring-2 focus-visible:ring-neutral-900 outline-none"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-1.5">
                  <h4 className="text-sm sm:text-base font-bold text-neutral-950 tracking-tight">
                    {megaMenuData.promotionalCards[1].title}
                  </h4>
                  {/* Metallic 3D Graphite Sphere */}
                  <div
                    className="w-7 h-7 rounded-full shrink-0 relative overflow-hidden"
                    style={{
                      background:
                        "radial-gradient(circle at 35% 35%, #FFFFFF 0%, #D4D4D8 45%, #52525B 90%, #27272A 100%)",
                      boxShadow:
                        "inset -1px -1px 3px rgba(0,0,0,0.6), inset 1px 1px 3px rgba(255,255,255,0.9), 0 2px 6px rgba(0,0,0,0.2)",
                    }}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs text-neutral-600 font-normal leading-relaxed my-2 max-w-[220px]">
                  {megaMenuData.promotionalCards[1].description}
                </p>
              </div>

              <div className="relative z-10 mt-3 pt-2">
                <div className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight leading-none">
                  {megaMenuData.promotionalCards[1].price}
                </div>
                <div className="text-[11px] font-medium text-neutral-400 mt-1">
                  {megaMenuData.promotionalCards[1].priceQualifier}
                </div>
              </div>
            </Link>

          </div>

        </div>
      </div>

      {/* Full-Width Bottom Action Bar matching Reference */}
      <div className="w-full bg-[#0D0D11] border-t border-white/10 py-4 sm:py-5">
        <div className="w-full max-w-[1536px] mx-auto px-6 sm:px-10 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          
          {/* Left Action Button: Explore All Services */}
          <Link
            href={megaMenuData.bottomCTA.exploreAllHref}
            onClick={onClose}
            className="inline-flex items-center gap-3.5 pl-2 pr-5 py-2.5 rounded-full bg-[#E5E5EA] hover:bg-white text-black font-bold text-xs sm:text-sm transition-all duration-200 shadow-sm group outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0"
          >
            <span className="w-7 h-7 rounded-md bg-black text-white flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform duration-200">
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </span>
            <span>{megaMenuData.bottomCTA.exploreAllLabel}</span>
          </Link>

          {/* Right Supporting Messaging matching Reference */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5 text-xs sm:text-sm">
            <span className="font-bold text-white">
              {megaMenuData.bottomCTA.helpHeading}
            </span>
            <span className="text-neutral-400">
              <span className="font-semibold text-white">Tell us</span> what you&apos;re building and we&apos;ll recommend the right approach.
            </span>
          </div>

        </div>
      </div>
    </motion.div>
  );
};
