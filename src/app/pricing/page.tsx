import React from "react";
import type { Metadata } from "next";
import { PricingSection } from "@/components/home/PricingSection";
import { FAQSection } from "@/components/home/FAQSection";

export const metadata: Metadata = {
  title: "Pricing & Plans — Web Development Starting at ₹10,000",
  description: "Transparent pricing for accessible one-page Starter websites starting at ₹10,000, multi-page business builds, and ongoing care retainers.",
  alternates: {
    canonical: "/pricing",
  },
};

export default function PricingPage() {
  return (
    <div className="pt-20 bg-white min-h-screen">
      <PricingSection />
      <FAQSection />
    </div>
  );
}
