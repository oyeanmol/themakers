"use client";

import React from "react";
import { CurrencyCode, SUPPORTED_CURRENCIES } from "@/content/pricing";
import { Coins } from "lucide-react";

interface CurrencySelectorProps {
  currentCurrency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  theme?: "light" | "dark";
}

export const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  currentCurrency,
  onCurrencyChange,
  theme = "dark",
}) => {
  const currencies = Object.values(SUPPORTED_CURRENCIES);

  const containerClasses =
    theme === "light"
      ? "bg-neutral-100 border border-neutral-200"
      : "bg-white/5 border border-white/10";

  return (
    <div className="inline-flex items-center gap-1 sm:gap-1.5 p-0.5 sm:p-1 rounded-full text-xs max-w-full select-none">
      <div
        className={`inline-flex items-center gap-1.5 px-1.5 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-medium ${
          theme === "light" ? "text-neutral-600" : "text-white/60"
        }`}
      >
        <Coins className={`w-3.5 h-3.5 shrink-0 ${theme === "light" ? "text-neutral-700" : "text-neutral-300"}`} />
        <span className="hidden sm:inline">Currency:</span>
      </div>

      <div className={`inline-flex items-center p-0.5 rounded-full ${containerClasses}`}>
        {currencies.map((curr) => {
          const isSelected = currentCurrency === curr.code;
          return (
            <button
              key={curr.code}
              type="button"
              onClick={() => onCurrencyChange(curr.code)}
              aria-pressed={isSelected}
              className={`px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                isSelected
                  ? theme === "light"
                    ? "bg-white text-neutral-950 shadow-sm border border-neutral-200 font-bold"
                    : "bg-[#38BDF8] text-black shadow-md font-bold"
                  : theme === "light"
                  ? "text-neutral-600 hover:text-neutral-950"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <span>{curr.symbol}</span>
              <span className="ml-0.5 sm:ml-1 text-[9px] sm:text-[10px] font-mono opacity-80">{curr.code}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
