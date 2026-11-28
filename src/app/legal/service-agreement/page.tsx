import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Website Development & Service Scope Agreement",
  description: "Detailed deliverable specifications, revision governance, and express 48-hour delivery policy for TheMakers Studio.",
  alternates: {
    canonical: "/legal/service-agreement",
  },
};

export default function ServiceAgreementPage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen text-white/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-white/10 pb-6">
          <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider">
            Operational Deliverables & SLA Standards
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">
            Website Development & Scope Agreement
          </h1>
          <p className="text-xs text-white/50 font-mono">
            Last Updated: October 21, 2026 | Operating Domain: themakersstudio.site
          </p>
        </div>

        <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 space-y-8 text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">1. Purpose of Agreement</h2>
            <p>
              This Website Development & Scope Agreement defines the exact deliverable boundaries, client responsibilities, revision governance, and delivery timelines for web development projects contracted with TheMakers Studio (&ldquo;TheMakers&rdquo;).
            </p>
            <p>
              To maintain our competitive pricing (starting at ₹10,000 for accessible one-page Starter sites) and high engineering velocity, we adhere strictly to documented scope specifications.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">2. Package Specifications & Scope Boundaries</h2>

            {/* Package A */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">A. Starter Website — Starting at ₹10,000 ($120)</h3>
                <span className="text-xs font-mono text-[#38BDF8]">Turnkey One-Page</span>
              </div>
              <p className="text-xs text-white/70">
                Ideal for individuals, personal portfolios, freelancers, and single-product promotions.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-2">
                <div>
                  <strong className="text-emerald-400 block mb-1">Included Deliverables:</strong>
                  <ul className="list-disc pl-4 space-y-1 text-white/70">
                    <li>1-page responsive layout (Hero, About, Offering/Services, Direct CTA)</li>
                    <li>Mobile-first Next.js engineering targeting 95+ performance</li>
                    <li>Direct WhatsApp and Click-to-Call CTAs</li>
                    <li>Basic title, description, favicon & on-page SEO setup</li>
                    <li>1 defined revision round after staging preview</li>
                    <li>Deployment to client domain on Vercel or Cloudflare</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-amber-400 block mb-1">Excluded (Requires Upgrade):</strong>
                  <ul className="list-disc pl-4 space-y-1 text-white/60">
                    <li>No multi-page routing or secondary pages</li>
                    <li>No custom backend databases, user logins, or portals</li>
                    <li>No e-commerce carts or payment gateway checkout</li>
                    <li>Copywriting and asset creation (Client provides final assets)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Package B */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">B. Business Development — ₹30,000 ($360)</h3>
                <span className="text-xs font-mono text-[#38BDF8]">Multi-Page Flagship</span>
              </div>
              <p className="text-xs text-white/70">
                For local businesses, professional firms, creators, and small companies.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-2">
                <div>
                  <strong className="text-emerald-400 block mb-1">Included Deliverables:</strong>
                  <ul className="list-disc pl-4 space-y-1 text-white/70">
                    <li>Up to 5 defined responsive pages (e.g. Home, About, Services, Works, Contact)</li>
                    <li>Custom visual design adhering to brand identity guidelines</li>
                    <li>Interactive inquiry form with email routing & WhatsApp ping</li>
                    <li>Open Graph social sharing preview cards & XML sitemap</li>
                    <li>2 structured revision rounds</li>
                    <li>14 days post-launch warranty for responsive bug fixes</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-amber-400 block mb-1">Excluded (Requires Upgrade):</strong>
                  <ul className="list-disc pl-4 space-y-1 text-white/60">
                    <li>No SaaS architecture, dashboard analytics, or user accounts</li>
                    <li>No multi-vendor marketplace checkout</li>
                    <li>Copywriting (Client provides copy; guidance provided)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Package C */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">C. Advance Digital Experience — ₹50,000 ($600)</h3>
                <span className="text-xs font-mono text-[#38BDF8]">Bespoke Platform</span>
              </div>
              <p className="text-xs text-white/70">
                For funded startups, scaleups, and companies needing a high-end customized digital experience.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-2">
                <div>
                  <strong className="text-emerald-400 block mb-1">Included Deliverables:</strong>
                  <ul className="list-disc pl-4 space-y-1 text-white/70">
                    <li>Up to 10 custom responsive pages and reusable component library</li>
                    <li>Bespoke visual identity guidance, typography pairing, and token system</li>
                    <li>Advanced micro-interactions, smooth scroll, and layout animations</li>
                    <li>Third-party integrations (Analytics, Mailchimp/Newsletter, CRM webhooks)</li>
                    <li>Schema.org structured data markup and sub-second load tuning</li>
                    <li>3 structured revision rounds across design and code milestones</li>
                    <li>30 days post-launch warranty and 1-on-1 video handover</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-amber-400 block mb-1">Excluded:</strong>
                  <ul className="list-disc pl-4 space-y-1 text-white/60">
                    <li>Enterprise API development quoted separately under Custom Scope</li>
                    <li>Paid 3rd party SaaS licenses or paid font licenses</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Package D */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">D. Custom / Web App / E-Commerce — Custom Quote</h3>
                <span className="text-xs font-mono text-[#38BDF8]">Discovery Milestone</span>
              </div>
              <p className="text-xs text-white/70">
                For online stores, SaaS platforms, member portals, API automation, and bespoke applications.
              </p>
              <p className="text-xs text-white/60">
                Executed under a dedicated Discovery Document itemizing database architecture, authentication flows, payment integrations (Stripe/Razorpay), testing suites, milestone payment schedules, and tailored SLAs.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">3. Express 48-Hour Delivery Policy</h2>
            <p>
              TheMakers offers an express delivery turnaround option for urgent launches. To prevent misunderstandings, the following terms govern all 48-hour delivery offers:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/70">
              <li>
                <strong className="text-white">Eligible Package:</strong> Express 48-hour delivery applies strictly to single-page <strong>Starter Websites</strong> with straightforward content structures. Multi-page builds and custom apps require standard sprint schedules.
              </li>
              <li>
                <strong className="text-white">When the 48-Hour Clock Starts:</strong> The delivery clock begins strictly after:
                <ol className="list-decimal pl-5 mt-1 space-y-1 text-white/80">
                  <li>Full 100% deposit payment has cleared;</li>
                  <li>Client has delivered all final written text copy, high-resolution logos, and product/portfolio images;</li>
                  <li>Mutual written confirmation of the layout structure has been confirmed via email or WhatsApp.</li>
                </ol>
              </li>
              <li>
                <strong className="text-white">Business Hours:</strong> The 48-hour clock measures 48 business hours (Monday through Saturday, excluding Indian national holidays).
              </li>
              <li>
                <strong className="text-white">Clock Pausing on Client Delays:</strong> Any period during which TheMakers awaits client feedback, missing assets, or DNS registrar access immediately pauses the delivery clock.
              </li>
              <li>
                <strong className="text-white">Definition of Delivery:</strong> Delivery within 48 hours is defined as delivering a fully functional, mobile-responsive <strong>staging preview URL</strong> on our edge servers ready for client review. Delays caused by third-party domain registrars or DNS propagation outside our control do not breach this commitment.
              </li>
              <li>
                <strong className="text-white">Priority Surcharge:</strong> Express 48-hour delivery is available as a priority add-on (₹1,500 / $25) or complimentary for pre-approved turnkey briefs.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">4. Revision Governance & Scope Changes</h2>
            <p>
              Revisions must be submitted as a consolidated written punch-list within 5 business days of receiving each preview milestone.
            </p>
            <p>
              Any feature request, extra page, or architectural change requested after milestone approval is documented as a <strong>Change Order</strong>. We will provide an itemized fixed-fee quote for the additional work before proceeding, keeping our original milestone transparent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">5. Client Content & Licensing</h2>
            <p>
              The Client warrants that all text copy, photography, trademarks, and artwork provided to TheMakers are either owned by the Client or properly licensed for commercial digital publication. The Client agrees to indemnify and hold harmless TheMakers Studio from any copyright infringement claims arising from client-supplied assets.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-lg font-semibold text-white">6. Inquiries & Project Onboarding</h2>
            <p>
              To initiate a scoped project build or confirm eligibility for our 48-hour express option:
            </p>
            <div className="text-xs font-mono space-y-1 text-white/70">
              <p>Email: <a href={siteConfig.contact.emailUrl} className="text-[#38BDF8] hover:underline">{siteConfig.contact.email}</a></p>
              <p>WhatsApp / Desk: <a href={siteConfig.contact.whatsappUrl} className="text-[#38BDF8] hover:underline">{siteConfig.contact.phoneDisplay}</a></p>
              <p>Onboarding Flow: <Link href="/contact" className="text-[#38BDF8] hover:underline">themakersstudio.site/contact</Link></p>
            </div>
          </section>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between text-xs text-white/50">
          <Link href="/legal/terms" className="hover:text-white transition-colors">&larr; Terms of Service</Link>
          <Link href="/legal/refund-cancellation" className="hover:text-white transition-colors">Refund & Cancellation Policy &rarr;</Link>
        </div>
      </div>
    </div>
  );
}
