import React from "react";
import { PricingSection } from "@/components/home/PricingSection";
import { FAQSection } from "@/components/home/FAQSection";

export const metadata = {
  title: "Pricing & Plans",
  description: "Transparent pricing for ongoing design & development subscriptions or fixed-scope custom projects.",
};

export default function PricingPage() {
  return (
    <div className="pt-24 bg-[#050505] min-h-screen">
      <PricingSection />
      <FAQSection />
    </div>
  );
}
