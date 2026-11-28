import React from "react";
import { ProcessQueueMockup } from "@/components/home/ProcessQueueMockup";

export const metadata = {
  title: "Our Process & Workflow — How We Work",
  description: "Learn how TheMakers Studio delivers digital products across our 3-stage creative process: Discover, Create, and Review & Deliver.",
};

export default function ProcessPage() {
  return (
    <div className="pt-24 bg-[#050505] min-h-screen">
      <ProcessQueueMockup />
    </div>
  );
}
