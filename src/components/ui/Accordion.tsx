"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { accordionContentVariants, accordionIconVariants } from "@/lib/motion-variants";

interface AccordionItemProps {
  id: string;
  title: string;
  content: string;
  isOpen: boolean;
  onToggle: () => void;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  id,
  title,
  content,
  isOpen,
  onToggle,
}) => {
  return (
    <div className="border-b border-white/10 last:border-b-0 py-5 transition-colors">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-content-${id}`}
        id={`faq-header-${id}`}
        className="w-full flex items-center justify-between text-left gap-4 py-2 group focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-lg"
      >
        <span className="text-lg md:text-xl font-medium text-white group-hover:text-[#38BDF8] transition-colors">
          {title}
        </span>
        <motion.div
          animate={isOpen ? "open" : "closed"}
          variants={accordionIconVariants}
          className="p-1.5 rounded-full bg-white/5 border border-white/10 shrink-0 group-hover:border-white/30"
        >
          <ChevronDown className="w-5 h-5 text-white/80" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-content-${id}`}
            role="region"
            aria-labelledby={`faq-header-${id}`}
            initial="closed"
            animate="open"
            exit="closed"
            variants={accordionContentVariants}
            className="overflow-hidden"
          >
            <p className="pt-3 pb-2 text-base text-white/70 leading-relaxed font-normal">
              {content}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
