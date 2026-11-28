"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { TextRollButton } from "@/components/ui/TextRollButton";
import { megaMenuData } from "@/content/megaMenuData";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const [workExpanded, setWorkExpanded] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const [companyExpanded, setCompanyExpanded] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
          className="fixed inset-x-0 top-[72px] z-40 bg-[#050505]/95 backdrop-blur-2xl border-b border-white/10 lg:hidden p-6 max-h-[calc(100vh-80px)] overflow-y-auto"
        >
          <div className="flex flex-col gap-6">
            <nav className="flex flex-col gap-1 text-base font-medium text-white/90">
              {/* Expandable Work Accordion */}
              <div className="flex flex-col border-b border-white/10 py-1.5 gap-1.5">
                <button
                  onClick={() => setWorkExpanded(!workExpanded)}
                  aria-expanded={workExpanded}
                  className="flex items-center justify-between text-base font-medium text-white hover:text-[#38BDF8] transition-colors py-2.5 min-h-[44px] w-full text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
                    <span>Work</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-white/50 transition-transform duration-200 ${
                      workExpanded ? "rotate-180 text-[#38BDF8]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {workExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pl-4 flex flex-col gap-2 pt-1 pb-2 border-l border-white/10"
                    >
                      <Link
                        href="/works"
                        onClick={onClose}
                        className="flex flex-col py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
                      >
                        <span className="text-sm font-semibold">Case Studies</span>
                        <span className="text-xs text-white/60">Selected in-depth design & engineering projects</span>
                      </Link>
                      <Link
                        href="/showcase"
                        onClick={onClose}
                        className="flex flex-col py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
                      >
                        <span className="text-sm font-semibold">Showcase</span>
                        <span className="text-xs text-white/60">Live visual portfolio & interactive components</span>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Expandable Services Accordion */}
              <div className="flex flex-col border-b border-white/10 py-1.5 gap-1.5">
                <button
                  onClick={() => setServicesExpanded(!servicesExpanded)}
                  aria-expanded={servicesExpanded}
                  className="flex items-center justify-between text-base font-medium text-white hover:text-[#38BDF8] transition-colors py-2.5 min-h-[44px] w-full text-left"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
                    <span>Services</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-white/50 transition-transform duration-200 ${
                      servicesExpanded ? "rotate-180 text-[#38BDF8]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {servicesExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden pl-2 flex flex-col gap-4 pt-2 pb-1"
                    >
                      {megaMenuData.categories.map((category) => (
                        <div key={category.title} className="flex flex-col gap-2">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8]/80 font-semibold">
                            {category.title}
                          </span>
                          <div className="flex flex-col gap-1 pl-2 border-l border-white/10">
                            {category.items.map((item) => {
                              const ItemIcon = item.icon;
                              return (
                                <Link
                                  key={item.title}
                                  href={item.href}
                                  onClick={onClose}
                                  className="flex items-center gap-2.5 py-2 text-xs text-white/80 hover:text-[#38BDF8] transition-colors min-h-[36px]"
                                >
                                  <ItemIcon className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                                  <span>{item.title}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}

                      {/* Featured Cards Mobile Summary */}
                      <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 font-semibold">
                          Featured Offers
                        </span>
                        {megaMenuData.promotionalCards.map((card) => (
                          <Link
                            key={card.title}
                            href={card.href}
                            onClick={onClose}
                            className={`p-3.5 rounded-xl border flex flex-col gap-1 text-xs transition-colors ${
                              card.theme === "light"
                                ? "bg-white text-neutral-950 border-neutral-200"
                                : "bg-white/5 text-white border-white/10 hover:bg-white/10"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold">{card.title}</span>
                              <span className="font-extrabold">{card.price}</span>
                            </div>
                            <span className={`text-[11px] ${card.theme === "light" ? "text-neutral-600" : "text-white/60"} line-clamp-1`}>
                              {card.description}
                            </span>
                          </Link>
                        ))}
                      </div>

                      {/* Explore All Services CTA */}
                      <Link
                        href={megaMenuData.bottomCTA.exploreAllHref}
                        onClick={onClose}
                        className="mt-2 text-xs font-semibold px-4 py-3 rounded-full bg-[#E5E5EA] text-black flex items-center justify-between min-h-[44px] hover:bg-white transition-colors"
                      >
                        <span>{megaMenuData.bottomCTA.exploreAllLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="/pricing" onClick={onClose} className="hover:text-[#38BDF8] py-2.5 flex items-center min-h-[44px]">
                Pricing
              </Link>
              <Link href="/process" onClick={onClose} className="hover:text-[#38BDF8] py-2.5 flex items-center min-h-[44px]">
                How We Work
              </Link>

              {/* Expandable Company Accordion */}
              <div className="flex flex-col border-b border-white/10 py-1.5 gap-1.5">
                <button
                  onClick={() => setCompanyExpanded(!companyExpanded)}
                  aria-expanded={companyExpanded}
                  className="flex items-center justify-between text-base font-medium text-white hover:text-[#38BDF8] transition-colors py-2.5 min-h-[44px] w-full text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
                    <span>Company</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-white/50 transition-transform duration-200 ${
                      companyExpanded ? "rotate-180 text-[#38BDF8]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {companyExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pl-4 flex flex-col gap-2 pt-1 pb-2 border-l border-white/10"
                    >
                      <Link
                        href="/about"
                        onClick={onClose}
                        className="flex flex-col py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
                      >
                        <span className="text-sm font-semibold">About</span>
                        <span className="text-xs text-white/60">Studio philosophy, principles &amp; creative approach</span>
                      </Link>
                      <Link
                        href="/faq"
                        onClick={onClose}
                        className="flex flex-col py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
                      >
                        <span className="text-sm font-semibold">FAQ</span>
                        <span className="text-xs text-white/60">Contracts, IP transfer, turnaround &amp; scoping</span>
                      </Link>
                      <Link
                        href="/blog"
                        onClick={onClose}
                        className="flex flex-col py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
                      >
                        <span className="text-sm font-semibold">Blog</span>
                        <span className="text-xs text-white/60">Technical articles &amp; design system deep dives</span>
                      </Link>
                      <Link
                        href="/deck"
                        onClick={onClose}
                        className="flex flex-col py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
                      >
                        <span className="text-sm font-semibold">Studio Deck</span>
                        <span className="text-xs text-white/60">Capabilities, delivery standards &amp; operating model</span>
                      </Link>
                      <Link
                        href="/contact"
                        onClick={onClose}
                        className="flex flex-col py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
                      >
                        <span className="text-sm font-semibold">Contact</span>
                        <span className="text-xs text-white/60">Direct inquiry desk &amp; discovery call booking</span>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            <div className="pt-4 border-t border-white/10">
              <TextRollButton label="Let's Talk" href="/contact" onClick={onClose} className="w-full justify-center" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
