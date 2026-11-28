import React from "react";
import type { Metadata } from "next";
import { ProcessQueueMockup } from "@/components/home/ProcessQueueMockup";

export const metadata: Metadata = {
  title: "Our Process & Workflow — How We Work",
  description: "Learn how TheMakers Studio delivers digital products across our 3-stage creative process: Discover, Create, and Review & Deliver.",
  alternates: {
    canonical: "/process",
  },
};

export default function ProcessPage() {
  return (
    <div className="pt-24 bg-[#050505] min-h-screen">
      <ProcessQueueMockup />
    </div>
  );
}
