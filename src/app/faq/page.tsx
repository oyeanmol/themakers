import React from "react";
import type { Metadata } from "next";
import { FAQSection } from "@/components/home/FAQSection";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Find clear answers to common questions about timelines, technology stack, source code ownership, payment terms, and NDA policies.",
  alternates: {
    canonical: "/faq",
  },
};

export default function FAQPage() {
  return (
    <div className="pt-24 bg-[#050505] min-h-screen">
      <FAQSection />
    </div>
  );
}
