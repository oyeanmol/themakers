import React from "react";

export const metadata = {
  title: "Cookie Policy",
  description: "Cookie Policy for TheMakers Creative + Technology Studio.",
};

export default function CookiePolicyPage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen text-white/80">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-semibold text-white mb-6">Cookie Policy</h1>
        <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-4 text-sm leading-relaxed">
          <p>Effective Date: October 10, 2026</p>
          <h2 className="text-lg font-semibold text-white pt-2">1. Use of Cookies</h2>
          <p>We use essential functional cookies to remember your consent preferences and optimize page load performance. We do not track personal identifying information across third-party websites.</p>
        </div>
      </div>
    </div>
  );
}
