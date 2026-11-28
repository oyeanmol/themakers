"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CurrencySelector } from "@/components/ui/CurrencySelector";
import { PricingToggle } from "@/components/ui/PricingToggle";
import {
  projectPlans,
  carePlans,
  PricingCategory,
  CareBillingCycle,
  CurrencyCode,
  formatCurrency,
  getComputedCarePrice,
} from "@/content/pricing";
import { ArrowRight, ShieldCheck, Check, X } from "lucide-react";

export const PricingSection: React.FC = () => {
  const [category, setCategory] = useState<PricingCategory>("project");
  const [careCycle, setCareCycle] = useState<CareBillingCycle>("monthly");
  const [currency, setCurrency] = useState<CurrencyCode>("INR");
  const [selectedPlanId, setSelectedPlanId] = useState<string>("business");

  return (
    <section className="py-24 md:py-32 bg-[#FFFFFF] text-[#0A0A0A] border-b border-neutral-200 scroll-mt-24" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Identifier */}
        <div className="text-xs uppercase tracking-wider font-semibold text-neutral-400 mb-3 text-left">
          Pricing &amp; Packages
        </div>

        {/* Section Header: Left Bold Heading + Right Explanatory Subtext */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-neutral-100">
          <div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-950 leading-[1.12]">
              Transparent packages.
              <br />
              <span className="text-neutral-500 font-normal">Rigorous execution.</span>
            </h2>
          </div>
          <div className="text-sm sm:text-base text-neutral-500 max-w-sm lg:text-right font-normal leading-relaxed">
            From focused one-page launches to complete custom web platforms. Choose a project scope or ongoing care retainer.
          </div>
        </div>

        {/* Controls Bar: Offering Switcher + Billing Cycle Pill Selector + Currency */}
        <div className="my-10 flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Main Offering Switcher (Projects vs Care Retainers) */}
          <div
            role="tablist"
            aria-label="Pricing Offering Category"
            className="inline-flex p-1 rounded-full bg-[#F4F4F6] border border-neutral-200/90 shadow-inner"
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === "project"}
              onClick={() => {
                setCategory("project");
                setSelectedPlanId("business");
              }}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                category === "project"
                  ? "bg-white text-neutral-950 shadow-sm border border-neutral-200/80"
                  : "text-neutral-600 hover:text-neutral-950"
              }`}
            >
              <span>Development Packages (One-Time)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={category === "care"}
              onClick={() => {
                setCategory("care");
                setSelectedPlanId("growth-care");
              }}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                category === "care"
                  ? "bg-white text-neutral-950 shadow-sm border border-neutral-200/80"
                  : "text-neutral-600 hover:text-neutral-950"
              }`}
            >
              <span>Ongoing Care Subscriptions</span>
            </button>
          </div>

          {/* Right Controls: Pill Selector for Care Frequency OR Currency Selector */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {category === "care" && (
              <PricingToggle cycle={careCycle} onChange={setCareCycle} theme="light" />
            )}

            <CurrencySelector
              currentCurrency={currency}
              onCurrencyChange={setCurrency}
              theme="light"
            />
          </div>
        </div>

        {/* Packages Grid: 4 columns for One-Time Projects, 2 columns for Ongoing Care */}
        {category === "project" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {projectPlans.map((plan, index) => {
              const isSelected = selectedPlanId === plan.id;
              const isDarkCard = index === 3; // 4th card (Custom Solutions) is signature dark card
              const price = plan.prices[currency];

              const contactHref = `/contact?plan=${plan.id}&currency=${currency}&billing=one-time`;

              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative cursor-pointer ${
                    isDarkCard
                      ? "bg-[#09090B] text-white border border-neutral-800 shadow-xl"
                      : isSelected
                      ? "bg-[#F8F9FA] text-neutral-950 border-2 border-neutral-900 shadow-lg -translate-y-1"
                      : "bg-[#F8F9FA] text-neutral-950 border border-neutral-200/80 hover:border-neutral-400 shadow-sm"
                  }`}
                >
                  <div>
                    {/* Top Tag & Number */}
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-[11px] font-mono uppercase font-semibold tracking-wider ${
                        isDarkCard
                          ? "text-[#38BDF8]"
                          : plan.popular
                          ? "text-neutral-900 font-bold"
                          : "text-neutral-600"
                      }`}>
                        {plan.badge}
                      </span>
                      <span className={`text-xs font-mono font-bold ${isDarkCard ? "text-neutral-500" : "text-neutral-400"}`}>
                        0{index + 1}
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <h3 className={`text-xl font-bold tracking-tight mb-2 ${isDarkCard ? "text-white" : "text-neutral-950"}`}>
                      {plan.name}
                    </h3>

                    <p className={`text-xs leading-relaxed mb-6 min-h-[38px] ${isDarkCard ? "text-neutral-400" : "text-neutral-600"}`}>
                      {plan.tagline}
                    </p>

                    {/* Price Display */}
                    <div className="mb-6">
                      {plan.isCustomQuote ? (
                        <div className={`text-3xl font-extrabold tracking-tight ${isDarkCard ? "text-white" : "text-neutral-950"}`}>
                          Custom Quote
                        </div>
                      ) : (
                        <div className="flex items-baseline gap-1.5">
                          <span className={`text-xs font-mono font-medium ${isDarkCard ? "text-neutral-400" : "text-neutral-500"}`}>
                            {index === 0 ? "From" : "Base"}
                          </span>
                          <span className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDarkCard ? "text-white" : "text-neutral-950"}`}>
                            {formatCurrency(price, currency)}
                          </span>
                        </div>
                      )}
                      <div className={`text-[11px] font-mono mt-1 ${isDarkCard ? "text-neutral-400" : "text-neutral-500"}`}>
                        {plan.isCustomQuote ? "Scope-based milestone pricing" : "One-time development"}
                      </div>
                    </div>

                    {/* CTA Button */}
                    <div className="mb-6">
                      <Link
                        href={contactHref}
                        className={`w-full py-3 px-4 rounded-full font-semibold text-xs flex items-center justify-center gap-2 transition-all duration-200 shadow-sm outline-none focus-visible:ring-2 ${
                          isDarkCard
                            ? "bg-white text-black hover:bg-neutral-200"
                            : plan.popular
                            ? "bg-neutral-950 text-white hover:bg-neutral-800"
                            : "bg-white text-neutral-950 border border-neutral-300 hover:bg-neutral-100"
                        }`}
                      >
                        <span>{plan.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    {/* Deliverables Checklist */}
                    <div className="space-y-2 pt-4 border-t border-neutral-200/80 dark:border-white/10">
                      <span className={`text-[10px] font-mono uppercase tracking-wider font-bold block mb-1 ${
                        isDarkCard ? "text-neutral-400" : "text-neutral-500"
                      }`}>
                        Inclusions
                      </span>
                      {plan.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs leading-snug">
                          <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isDarkCard ? "text-[#38BDF8]" : "text-emerald-600"}`} />
                          <span className={isDarkCard ? "text-neutral-300" : "text-neutral-700"}>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Exclusions */}
                    {plan.exclusions && plan.exclusions.length > 0 && (
                      <div className="space-y-1.5 pt-4 mt-4 border-t border-neutral-200/80 dark:border-white/10">
                        <span className={`text-[10px] font-mono uppercase tracking-wider font-bold block mb-1 ${
                          isDarkCard ? "text-neutral-400" : "text-neutral-500"
                        }`}>
                          Exclusions &amp; Notes
                        </span>
                        {plan.exclusions.map((ex, exIdx) => (
                          <div key={exIdx} className="flex items-start gap-2 text-[11px] leading-snug">
                            <X className={`w-3 h-3 shrink-0 mt-0.5 ${isDarkCard ? "text-neutral-500" : "text-neutral-400"}`} />
                            <span className={isDarkCard ? "text-neutral-400" : "text-neutral-500"}>{ex}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Turnaround Footer */}
                  <div className={`mt-6 pt-4 border-t text-[11px] font-mono flex items-center justify-between ${
                    isDarkCard ? "border-white/10 text-neutral-400" : "border-neutral-200/80 text-neutral-500"
                  }`}>
                    <span>Timeline:</span>
                    <span className="font-semibold text-right">{plan.turnaround}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Care Subscriptions Grid (2 balanced columns: Starter Care & Growth Care) */
          <div className="grid grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto gap-6 lg:gap-8 items-stretch">
            {carePlans.map((plan, index) => {
              const isSelected = selectedPlanId === plan.id;
              const isDarkCard = index === 1; // Growth Care is signature dark card
              const computed = getComputedCarePrice(plan, careCycle, currency);

              const contactHref = `/contact?plan=${plan.id}&currency=${currency}&billing=${careCycle}`;

              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 relative cursor-pointer ${
                    isDarkCard
                      ? "bg-[#09090B] text-white border border-neutral-800 shadow-xl"
                      : isSelected
                      ? "bg-[#F8F9FA] text-neutral-950 border-2 border-neutral-900 shadow-lg -translate-y-1"
                      : "bg-[#F8F9FA] text-neutral-950 border border-neutral-200/80 hover:border-neutral-400 shadow-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className={`text-xl sm:text-2xl font-bold tracking-tight ${isDarkCard ? "text-white" : "text-neutral-950"}`}>
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className={`text-[11px] font-mono font-semibold uppercase tracking-wider ${
                          isDarkCard
                            ? "text-[#38BDF8]"
                            : "text-neutral-900"
                        }`}>
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <p className={`text-xs sm:text-sm font-normal mb-6 min-h-[42px] leading-relaxed ${isDarkCard ? "text-neutral-400" : "text-neutral-600"}`}>
                      {plan.tagline}
                    </p>

                    <div className="mb-6">
                      <div className="flex items-baseline gap-2">
                        <span className={`text-4xl sm:text-[44px] font-extrabold tracking-tight leading-none ${isDarkCard ? "text-white" : "text-neutral-950"}`}>
                          {computed.formattedAmount}
                        </span>
                        <span className={`text-sm sm:text-base font-semibold ${isDarkCard ? "text-neutral-400" : "text-neutral-600"}`}>
                          {computed.periodLabel}
                        </span>
                      </div>
                      <div className={`text-xs mt-2 font-medium ${isDarkCard ? "text-neutral-400" : "text-neutral-500"}`}>
                        {computed.billingCycleLabel}
                      </div>
                    </div>

                    <div className="mb-8">
                      <Link
                        href={contactHref}
                        className={`w-full py-3.5 px-5 rounded-full font-semibold text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all duration-200 shadow-sm ${
                          isDarkCard
                            ? "bg-white text-neutral-950 hover:bg-neutral-100"
                            : "bg-neutral-950 text-white hover:bg-neutral-800"
                        }`}
                      >
                        <span>{plan.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="space-y-2.5 pt-6 border-t border-neutral-200/80 dark:border-white/10">
                      {plan.features.map((feat, fIdx) => (
                        <div key={fIdx} className={`text-xs sm:text-sm leading-relaxed ${isDarkCard ? "text-neutral-300" : "text-neutral-700"}`}>
                          • {feat}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`mt-8 pt-4 border-t text-[11px] font-mono ${isDarkCard ? "border-white/10 text-neutral-400" : "border-neutral-200/80 text-neutral-500"}`}>
                    <div className="flex items-center justify-between">
                      <span>Turnaround:</span>
                      <span className="font-semibold">{plan.turnaround}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Commercial Integrity & Currency Transparency Note */}
        <div className="mt-12 text-center text-xs text-neutral-500 max-w-2xl mx-auto flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-neutral-400 shrink-0" />
          <span>INR (₹) is our primary base invoicing currency. All displayed foreign currency figures (USD, CAD, AUD, GBP, EUR) are indicative reference conversions based on standard nominal conversion factors. Official proposals are finalized based on agreed project scope.</span>
        </div>
      </div>
    </section>
  );
};
