import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy",
  description: "Clear refund and cancellation policies for web development projects and retainers with TheMakers Studio.",
  alternates: {
    canonical: "/legal/refund-cancellation",
  },
};

export default function RefundCancellationPage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen text-white/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-white/10 pb-6">
          <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider">
            Consumer Rights & Fair Trade
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">
            Refund & Cancellation Policy
          </h1>
          <p className="text-xs text-white/50 font-mono">
            Last Updated: October 21, 2026 | Operating Domain: themakersstudio.site
          </p>
        </div>

        <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 space-y-8 text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">1. Core Principles</h2>
            <p>
              At TheMakers Studio (&ldquo;TheMakers&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), we design and engineer bespoke software, web platforms, and digital brand identities. Because our deliverables involve custom creative and technical labor reserved exclusively for your project, our refund and cancellation policies balance client protection with dedicated developer capacity.
            </p>
            <p>
              We believe in <strong>clear milestones and mutual accountability</strong>. You should never be locked into paying for work that was not completed to the agreed technical specification.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">2. One-Time Website Builds (Starter, Business & Growth)</h2>
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-white">A. Advance Deposits</h3>
              <p>
                To secure a dedicated sprint window, clients pay an initial advance deposit prior to work commencing:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-white/70">
                <li>
                  <strong className="text-white">Starter Website (₹10,000 / $120):</strong> Full 100% advance payment is required for rapid execution. If you cancel in writing within 24 hours of payment and <em>before</em> wireframing or design setup has begun, a <strong>100% full refund</strong> will be issued. Once design drafting or engineering setup has commenced, the fee is non-refundable.
                </li>
                <li>
                  <strong className="text-white">Business Development (₹30,000 / $360) & Advance Digital Experience (₹50,000 / $600):</strong> Work begins upon receipt of a 50% project deposit. This deposit is non-refundable once initial research, wireframe structure, or visual identity exploration has started, as it directly compensates senior specialist hours already committed.
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-semibold text-white">B. Milestone Completion & Final Balance</h3>
              <p>
                The remaining 50% milestone balance is payable only after we deliver your staging preview link and complete your package&apos;s included revision rounds.
              </p>
              <p>
                If, after exhausting all agreed revision rounds, you are fundamentally dissatisfied with the delivered staging preview and choose not to launch the website, <strong>you are not required to pay the remaining 50% balance</strong>. In this circumstance, the project is terminated, no source code or intellectual property is transferred, and neither party holds further financial claims against the other.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">3. Care & Retainer Maintenance Plans</h2>
            <p>
              Our monthly and quarterly maintenance retainers ensure ongoing security patches, speed tuning, and content updates:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/70">
              <li>
                <strong className="text-white">Monthly Retainers:</strong> Can be cancelled at any time by giving written notice at least 7 days prior to your next recurring billing date. No cancellation fees apply. Services continue until the end of the current paid monthly cycle.
              </li>
              <li>
                <strong className="text-white">Quarterly Retainers:</strong> Quarterly commitments reflect dedicated reserved bandwidth. If you request early termination, unspent whole calendar months will be refunded, adjusted to recalculate elapsed months at the standard non-discounted monthly rate.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">4. Project Cancellation by Client</h2>
            <p>
              If you decide to cancel a project in progress before staging completion, you must provide written notification to <a href={siteConfig.contact.emailUrl} className="text-[#38BDF8] hover:underline">{siteConfig.contact.email}</a>.
            </p>
            <p>
              Upon receipt of cancellation:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-white/70">
              <li>All active work on the project will halt immediately;</li>
              <li>We will calculate the pro-rata value of work executed against your deposit;</li>
              <li>You will receive all completed wireframes, design drafts, and exportable assets generated up to the date of cancellation;</li>
              <li>Any unspent portion of your deposit beyond hours already worked will be returned within 10 business days.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">5. Project Cancellation by TheMakers</h2>
            <p>
              In the unlikely event that TheMakers must cancel a project due to unexpected capacity constraints or inability to satisfy an unfeasible technical requirement, we will provide written explanation and issue a <strong>100% full refund of all unfulfilled milestone payments</strong> within 7 business days.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">6. Inactive or Abandoned Projects</h2>
            <p>
              If a client becomes unresponsive for more than 30 consecutive calendar days without prior written arrangement, the project will be placed on administrative hold. Reactivating an abandoned project after 60 days may require a reactivation fee of 15% of the total project value to re-schedule developer capacity. Projects inactive for more than 180 days are considered closed with no refund entitlement.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">7. Refund Processing Timeline</h2>
            <p>
              All approved refunds are processed via the original payment method (bank transfer, UPI, or payment gateway). Depending on your banking institution, funds typically reflect in your account within 5 to 10 business days following approval confirmation.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-lg font-semibold text-white">8. Requesting a Cancellation or Refund</h2>
            <p>
              To initiate a cancellation or discuss an active project refund, please contact our studio leads directly:
            </p>
            <div className="text-xs font-mono space-y-1 text-white/70">
              <p>Email: <a href={siteConfig.contact.emailUrl} className="text-[#38BDF8] hover:underline">{siteConfig.contact.email}</a></p>
              <p>WhatsApp / Desk: <a href={siteConfig.contact.whatsappUrl} className="text-[#38BDF8] hover:underline">{siteConfig.contact.phoneDisplay}</a></p>
              <p>Subject Line: <span className="text-white">PROJECT CANCELLATION REQUEST — [Your Name / Company]</span></p>
            </div>
          </section>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between text-xs text-white/50">
          <Link href="/legal/terms" className="hover:text-white transition-colors">&larr; Terms of Service</Link>
          <Link href="/legal/service-agreement" className="hover:text-white transition-colors">Service Scope Agreement &rarr;</Link>
        </div>
      </div>
    </div>
  );
}
