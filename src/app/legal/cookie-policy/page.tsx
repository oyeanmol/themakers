import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie policy and local storage practices for TheMakers Studio.",
  alternates: {
    canonical: "/legal/cookie-policy",
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen text-white/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-white/10 pb-6">
          <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider">
            Browser Storage & Privacy
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">
            Cookie Policy
          </h1>
          <p className="text-xs text-white/50 font-mono">
            Last Updated: October 21, 2026 | Operating Domain: themakersstudio.site
          </p>
        </div>

        <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 space-y-8 text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files placed on your device by websites that you visit. They are widely used to make web applications work efficiently and provide basic preference persistence.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">2. Our Minimal Cookie Practice</h2>
            <p>
              TheMakers Studio (<code className="text-[#38BDF8]">{siteConfig.websiteUrl}</code>) follows a privacy-first approach. <strong>We do not use tracking cookies, cross-site marketing beacons, or third-party behavioral advertising pixels.</strong>
            </p>
            <p>
              We only utilize strictly necessary functional cookies and local storage tokens:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/70">
              <li>
                <strong className="text-white">Cookie Consent Preference:</strong> Stores whether you have accepted or dismissed our bottom consent banner to prevent re-prompting on every navigation.
              </li>
              <li>
                <strong className="text-white">Currency Preference:</strong> Remembers your chosen display currency (INR, USD, CAD, AUD, GBP, EUR) on pricing cards.
              </li>
              <li>
                <strong className="text-white">Form State Retention:</strong> Temporary in-memory preservation of your contact form input to avoid lost data if a network disconnection occurs.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">3. Third-Party Edge Analytics</h2>
            <p>
              Our hosting platform (Vercel) collects privacy-preserving edge performance metrics (such as page response time and geographic routing region) without creating individual advertising profiles or tracking cross-domain browsing.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">4. Managing Your Cookie Preferences</h2>
            <p>
              You can instruct your browser to refuse all cookies or indicate when a cookie is being sent. However, disabling all storage may cause minor preference resets (such as default currency resetting to INR) on page refresh.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-lg font-semibold text-white">5. Contact Our Privacy Lead</h2>
            <p>
              If you have any questions regarding our storage practices, email us at:
            </p>
            <div className="text-xs font-mono space-y-1 text-white/70">
              <p>Email: <a href={siteConfig.contact.emailUrl} className="text-[#38BDF8] hover:underline">{siteConfig.contact.email}</a></p>
              <p>WhatsApp: <a href={siteConfig.contact.whatsappUrl} className="text-[#38BDF8] hover:underline">{siteConfig.contact.phoneDisplay}</a></p>
            </div>
          </section>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between text-xs text-white/50">
          <Link href="/legal/privacy" className="hover:text-white transition-colors">&larr; Privacy Policy</Link>
          <Link href="/legal/terms" className="hover:text-white transition-colors">Terms of Service &rarr;</Link>
        </div>
      </div>
    </div>
  );
}
