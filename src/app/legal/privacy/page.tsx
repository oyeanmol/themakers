import React from "react";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for TheMakers Creative + Technology Studio.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen text-white/80">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-semibold text-white mb-6">Privacy Policy</h1>
        <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-4 text-sm leading-relaxed">
          <p>Effective Date: October 10, 2026</p>
          <h2 className="text-lg font-semibold text-white pt-2">1. Data Collection</h2>
          <p>We collect information submitted via our contact inquiry form (Name, Email, Company, Service Interest, and Project Details) solely to evaluate project scopes and respond to inquiries.</p>

          <h2 className="text-lg font-semibold text-white pt-2">2. Confidentiality & Non-Disclosure</h2>
          <p>We do not share, sell, or rent client information to third-party advertisers. All client project briefs are treated under strict confidentiality.</p>
        </div>
      </div>
    </div>
  );
}
