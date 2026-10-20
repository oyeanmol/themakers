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
  const [servicesExpanded, setServicesExpanded] = useState(false);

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
              <Link href="/works" onClick={onClose} className="hover:text-[#38BDF8] py-2.5 flex items-center min-h-[44px]">
                Works
              </Link>

              {/* Expandable Services Accordion */}
              <div className="flex flex-col border-y border-white/10 py-2 gap-2">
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
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8]/80 font-semibold">
                          Featured Solutions
                        </span>
                        {megaMenuData.featuredCards.map((card) => (
                          <Link
                            key={card.title}
                            href={card.href}
                            onClick={onClose}
                            className="p-3 rounded-lg bg-white/5 border border-white/10 flex flex-col gap-1 text-xs"
                          >
                            <span className="font-semibold text-white">{card.title}</span>
                            <span className="text-white/60 text-[11px] line-clamp-1">{card.description}</span>
                          </Link>
                        ))}
                      </div>

                      {/* Explore All Link */}
                      <Link
                        href="/services"
                        onClick={onClose}
                        className="mt-1 text-xs font-semibold text-[#38BDF8] hover:underline flex items-center gap-1.5 py-2.5 min-h-[44px]"
                      >
                        <span>Explore All Services</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="/process" onClick={onClose} className="hover:text-[#38BDF8] py-2.5 flex items-center min-h-[44px]">
                Process
              </Link>
              <Link href="/pricing" onClick={onClose} className="hover:text-[#38BDF8] py-2.5 flex items-center min-h-[44px]">
                Pricing
              </Link>
              <Link href="/about" onClick={onClose} className="hover:text-[#38BDF8] py-2.5 flex items-center min-h-[44px]">
                Company
              </Link>
              <Link href="/faq" onClick={onClose} className="hover:text-[#38BDF8] py-2.5 flex items-center min-h-[44px]">
                FAQ
              </Link>
              <Link href="/blog" onClick={onClose} className="hover:text-[#38BDF8] py-2.5 flex items-center min-h-[44px]">
                Insights
              </Link>
              <Link href="/contact" onClick={onClose} className="hover:text-[#38BDF8] py-2.5 flex items-center min-h-[44px]">
                Contact
              </Link>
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
