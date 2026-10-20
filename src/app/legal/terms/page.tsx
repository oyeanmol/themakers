import React from "react";

export const metadata = {
  title: "Terms of Service",
  description: "Terms of Service for TheMakers Creative + Technology Studio.",
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen text-white/80">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-semibold text-white mb-6">Terms of Service</h1>
        <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-4 text-sm leading-relaxed">
          <p>Effective Date: October 10, 2026</p>
          <h2 className="text-lg font-semibold text-white pt-2">1. Scope of Agreement</h2>
          <p>By engaging TheMakers Studio (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) for digital design, web development, mobile software, or brand strategy services, you agree to these Terms of Service.</p>

          <h2 className="text-lg font-semibold text-white pt-2">2. Intellectual Property & Ownership</h2>
          <p>Upon receipt of full payment for agreed milestones or monthly subscription cycles, all design deliverables, Figma files, custom source code repositories, and graphics become the sole property of the client.</p>

          <h2 className="text-lg font-semibold text-white pt-2">3. Subscription Cancellation & Pause Policies</h2>
          <p>Monthly support subscriptions can be paused or cancelled at any time with zero termination penalties. Paused subscriptions maintain un-used task balances for up to 180 days.</p>
        </div>
      </div>
    </div>
  );
}
