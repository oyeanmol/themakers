"use client";

import React from "react";
import { CareBillingCycle } from "@/content/pricing";

interface PricingToggleProps {
  cycle: CareBillingCycle;
  onChange: (cycle: CareBillingCycle) => void;
  theme?: "light" | "dark";
}

export const PricingToggle: React.FC<PricingToggleProps> = ({
  cycle,
  onChange,
  theme = "light",
}) => {
  const cycles: { id: CareBillingCycle; label: string }[] = [
    { id: "monthly", label: "Monthly" },
    { id: "quarterly", label: "Quarterly" },
  ];

  const isLight = theme === "light";

  return (
    <div
      role="tablist"
      aria-label="Billing frequency"
      className={`inline-flex items-center p-1 sm:p-1.5 rounded-full relative select-none max-w-full ${
        isLight
          ? "bg-[#F4F4F6] border border-neutral-200 shadow-inner"
          : "bg-white/10 border border-white/15 backdrop-blur-md"
      }`}
    >
      {cycles.map((item) => {
        const isActive = cycle === item.id;
        return (
          <button
            key={item.id}
            role="tab"
            id={`billing-tab-${item.id}`}
            aria-selected={isActive}
            type="button"
            onClick={() => onChange(item.id)}
            className={`relative px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer ${
              isActive
                ? isLight
                  ? "bg-white text-neutral-950 shadow-sm border border-neutral-200/80"
                  : "bg-white text-neutral-950 shadow-md"
                : isLight
                ? "text-neutral-600 hover:text-neutral-950"
                : "text-white/70 hover:text-white"
            }`}
          >
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
