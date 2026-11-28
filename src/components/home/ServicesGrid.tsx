"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { servicesData } from "@/content/services";

export const ServicesGrid: React.FC = () => {
  const [openService, setOpenService] = useState<string>("");

  return (
    <section className="py-24 md:py-32 bg-white text-black" id="services">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-0 border-t border-black/10">
          {servicesData.map((svc) => {
            const isOpen = openService === svc.number;
            return (
              <div
                key={svc.number}
                className="border-b border-black/10 transition-colors duration-200"
              >
                <button
                  onClick={() => setOpenService(isOpen ? "" : svc.number)}
                  className="w-full py-8 sm:py-10 flex items-center justify-between text-left gap-6 group focus-visible:outline-none"
                >
                  <div className="flex items-center gap-8 sm:gap-16">
                    <span className="text-sm sm:text-base font-mono text-[#525252]">
                      {svc.number}
                    </span>
                    <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black group-hover:text-neutral-700 transition-colors">
                      {svc.title}
                    </h3>
                  </div>

                  <div className="p-2 text-black/60 group-hover:text-black shrink-0 transition-transform">
                    {isOpen ? (
                      <Minus className="w-6 h-6 sm:w-8 sm:h-8 font-light" />
                    ) : (
                      <Plus className="w-6 h-6 sm:w-8 sm:h-8 font-light" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pt-2 grid grid-cols-1 md:grid-cols-12 gap-8 items-start pl-12 sm:pl-24">
                        <div className="md:col-span-8">
                          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed mb-6 font-normal">
                            {svc.fullDesc}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-neutral-600">
                            {svc.tags.map((tag, tIdx) => (
                              <React.Fragment key={tag}>
                                <span>{tag}</span>
                                {tIdx < svc.tags.length - 1 && <span className="text-neutral-300">/</span>}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>

                        <div className="md:col-span-4 bg-neutral-50 p-6 rounded-2xl border border-black/5">
                          <h4 className="text-xs font-mono uppercase font-semibold text-neutral-400 mb-4 tracking-wider">
                            Deliverables
                          </h4>
                          <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700 mb-6">
                            {svc.features.map((feat, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-black font-bold">•</span>
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                          <Link
                            href={`/services/${svc.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-black hover:underline"
                          >
                            <span>Learn more about {svc.title}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
