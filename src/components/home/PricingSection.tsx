"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PricingToggle } from "@/components/ui/PricingToggle";
import { rawPricingPlans, BillingCycle, getComputedPlanPrice, formatINR } from "@/content/pricing";
import { Check, Sparkles } from "lucide-react";
import { TextRollButton } from "@/components/ui/TextRollButton";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { Reveal } from "@/components/ui/Reveal";

export const PricingSection: React.FC = () => {
  const [cycle, setCycle] = useState<BillingCycle>("monthly");

  return (
    <section className="py-24 md:py-32 bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0]" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionHeader
          eyebrow="TRANSPARENT PRICING"
          title="Predictable Pricing for Ambitious Teams"
          subtitle="Choose between flexible monthly support subscriptions or fixed custom project scopes."
          centered
          theme="light"
        />

        {/* Pricing Toggle Switch */}
        <div className="mb-16 flex justify-center">
          <PricingToggle cycle={cycle} onChange={setCycle} />
        </div>

        {/* Pricing Cards Grid */}
        <Reveal stagger className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
          {rawPricingPlans.map((plan) => {
            const computed = getComputedPlanPrice(plan.monthlyPriceINR, cycle);

            return (
              <div
                key={plan.id}
                className={`bg-white p-8 rounded-2xl border flex flex-col justify-between relative shadow-sm transition-all duration-300 ${
                  plan.popular
                    ? "border-[#38BDF8] ring-2 ring-[#38BDF8]/30 shadow-xl"
                    : "border-[#E2E8F0] hover:border-slate-400"
                }`}
              >
                {/* Popular Pill Badge */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#38BDF8] text-black text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                    <Sparkles className="w-3.5 h-3.5" />
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-[#0F172A]">{plan.name}</h3>
                    {plan.isPlaceholder && <PlaceholderBadge label="INDICATIVE RATE" />}
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  {/* Price Display */}
                  <div className="mb-6 pb-6 border-b border-slate-100">
                    {plan.isCustomQuote ? (
                      <div className="text-3xl font-bold text-[#0F172A]">
                        {plan.customQuoteText}
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-extrabold text-[#0F172A] tracking-tight">
                            {formatINR(computed.pricePerMonth)}
                          </span>
                          <span className="text-xs text-slate-500 font-mono">/ month</span>
                        </div>
                        {computed.discountText && (
                          <div className="mt-2 inline-flex items-center gap-1 text-xs font-mono text-[#0284C7] font-semibold">
                            <span>{computed.discountText}</span>
                            <span className="text-slate-400">({formatINR(computed.totalBilled)} total)</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <div className="text-xs font-mono uppercase text-slate-400 font-semibold mb-2">What&apos;s Included:</div>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#334155]">
                        <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <TextRollButton
                    label={plan.isCustomQuote ? "Request Custom Quote" : "Get Started Now"}
                    href="/contact"
                    variant={plan.popular ? "primary" : "secondary"}
                    className="w-full justify-center"
                  />
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};