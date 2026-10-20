"use client";

import React from "react";
import { motion } from "framer-motion";
import { BillingCycle } from "@/content/pricing";

interface PricingToggleProps {
  cycle: BillingCycle;
  onChange: (cycle: BillingCycle) => void;
}

export const PricingToggle: React.FC<PricingToggleProps> = ({ cycle, onChange }) => {
  const cycles: { id: BillingCycle; label: string; badge?: string }[] = [
    { id: "monthly", label: "Monthly" },
    { id: "quarterly", label: "Quarterly", badge: "-10%" },
    { id: "yearly", label: "Yearly", badge: "2 Months Free" },
  ];

  return (
    <div className="inline-flex items-center p-1 sm:p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md relative select-none max-w-full">
      {cycles.map((item) => {
        const isActive = cycle === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`relative z-10 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full text-[11px] sm:text-xs md:text-sm font-medium transition-colors flex items-center gap-1.5 sm:gap-2 focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
              isActive ? "text-black font-semibold" : "text-white/70 hover:text-white"
            }`}
          >
            {/* Active Pill Layout Animation */}
            {isActive && (
              <motion.div
                layoutId="pricingCyclePill"
                className="absolute inset-0 bg-white rounded-full shadow-lg z-[-1]"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}
            <span>{item.label}</span>
            {item.badge && (
              <span
                className={`px-1.5 py-0.5 sm:px-2 rounded-full text-[9px] sm:text-[10px] font-bold ${
                  isActive
                    ? "bg-black/10 text-black"
                    : "bg-[#38BDF8]/20 text-[#38BDF8]"
                }`}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
