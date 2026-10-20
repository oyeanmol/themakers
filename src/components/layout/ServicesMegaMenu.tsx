"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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
  // Listen for Escape key press to close menu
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

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: -12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.25,
        ease: [0.16, 1, 0.3, 1] as const,
        staggerChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      y: -12,
      transition: {
        duration: 0.18,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
  };

  return (
    <motion.div
      id="services-mega-menu"
      role="region"
      aria-label="Services Navigation Menu"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute top-full left-0 right-0 w-full z-50 bg-[#08090C]/95 backdrop-blur-2xl border-b border-white/10 shadow-2xl overflow-hidden"
    >
      {/* Decorative subtle background grid glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(56,189,248,0.06),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 relative z-10">
        {/* Main Content Area: 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {megaMenuData.categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              variants={itemVariants}
              className={`flex flex-col gap-4 ${
                idx < 3 ? "lg:border-r lg:border-white/10 lg:pr-6 xl:pr-8" : ""
              }`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#38BDF8]">
                  {cat.title}
                </h3>
              </div>

              {/* Category Links */}
              <div className="flex flex-col gap-3">
                {cat.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={onClose}
                      className="group p-2.5 rounded-xl hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition-all duration-200 flex items-start gap-3 focus-visible:ring-2 focus-visible:ring-[#38BDF8] outline-none"
                    >
                      <div className="p-2 rounded-lg bg-white/5 group-hover:bg-[#38BDF8]/15 text-white/70 group-hover:text-[#38BDF8] border border-white/10 transition-all duration-200 shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors flex items-center justify-between">
                          <span>{item.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#38BDF8]" />
                        </div>
                        <p className="text-xs text-white/60 line-clamp-2 mt-0.5 leading-relaxed font-normal">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          ))}

          {/* Column 4: Featured Service Cards */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            {/* Category Header */}
            <div className="flex items-center gap-2 pb-2 border-b border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#38BDF8]">
                Featured Offerings
              </h3>
            </div>

            {/* Stacked Cards */}
            <div className="flex flex-col gap-3">
              {megaMenuData.featuredCards.map((card) => {
                const CardIcon = card.icon;
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    onClick={onClose}
                    className="group relative p-4 rounded-xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] hover:from-white/[0.09] hover:to-[#38BDF8]/[0.08] border border-white/10 hover:border-[#38BDF8]/40 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg focus-visible:ring-2 focus-visible:ring-[#38BDF8] outline-none"
                  >
                    {/* Background tech accent pattern */}
                    <div className="absolute top-0 right-0 -mt-2 -mr-2 w-20 h-20 bg-radial from-[#38BDF8]/10 to-transparent rounded-full blur-xl group-hover:scale-125 transition-transform pointer-events-none" />

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-[#38BDF8] bg-[#38BDF8]/10 px-2 py-0.5 rounded-md border border-[#38BDF8]/20">
                          {card.badge}
                        </span>
                        <div className="p-1.5 rounded-md bg-white/5 text-white/80 group-hover:text-[#38BDF8] transition-colors">
                          <CardIcon className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                        {card.title}
                      </h4>
                      <p className="text-xs text-white/60 mt-1 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-white/10 flex items-center gap-1.5 text-xs font-medium text-[#38BDF8]">
                      <span>{card.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom CTA Bar */}
      <motion.div
        variants={itemVariants}
        className="w-full border-t border-white/10 bg-white/[0.02] backdrop-blur-md relative z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left Side: Explore All Services */}
          <Link
            href={megaMenuData.bottomCTA.exploreAllHref}
            onClick={onClose}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#38BDF8] text-white hover:text-black font-medium text-xs tracking-wide transition-all duration-300 border border-white/15 hover:border-[#38BDF8] group focus-visible:ring-2 focus-visible:ring-[#38BDF8] outline-none shadow-md"
          >
            <span>{megaMenuData.bottomCTA.exploreAllLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          {/* Right Side: Contact / Solution help */}
          <div className="flex flex-col sm:flex-row items-center sm:items-end md:items-center gap-1 sm:gap-3 text-center sm:text-right">
            <div>
              <span className="text-xs font-semibold text-white block sm:inline">
                {megaMenuData.bottomCTA.helpHeading}
              </span>{" "}
              <span className="text-xs text-white/60 hidden md:inline">
                {megaMenuData.bottomCTA.helpText}
              </span>
            </div>
            <Link
              href={megaMenuData.bottomCTA.contactHref}
              onClick={onClose}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#38BDF8] hover:text-white hover:underline transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded px-1 py-0.5"
            >
              <span>{megaMenuData.bottomCTA.contactLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
