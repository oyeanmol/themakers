import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service and commercial policies for TheMakers Studio.",
  alternates: {
    canonical: "/legal/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen text-white/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-white/10 pb-6">
          <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider">
            Legal & Commercial Terms
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">
            Terms of Service
          </h1>
          <p className="text-xs text-white/50 font-mono">
            Last Updated: October 21, 2026 | Operating Domain: themakersstudio.site
          </p>
        </div>

        <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 space-y-8 text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">1. Agreement to Terms</h2>
            <p>
              These Terms of Service (&ldquo;Terms&rdquo;) govern the relationship between TheMakers Studio (&ldquo;TheMakers&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) and clients or visitors (&ldquo;Client&rdquo;, &ldquo;you&rdquo;) accessing our website at <code className="text-[#38BDF8]">{siteConfig.websiteUrl}</code> or contracting our web design, engineering, and maintenance services.
            </p>
            <p>
              By submitting a project brief, approving a quotation, paying an invoice, or utilizing our deliverables, you agree to be bound by these Terms and our accompanying service agreements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">2. Scope of Services</h2>
            <p>
              TheMakers provides digital product design, web engineering, and maintenance services under two primary commercial models:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/70">
              <li>
                <strong className="text-white">One-Time Project Builds:</strong> Tightly scoped deliverables (such as Starter One-Page Websites, Business Multi-Page Websites, and Growth Custom Builds) executed against an agreed schedule and deliverable specification.
              </li>
              <li>
                <strong className="text-white">Care & Retainer Plans:</strong> Ongoing technical maintenance, uptime monitoring, security patching, and minor content update retainers billed on monthly or quarterly billing cycles.
              </li>
            </ul>
            <p>
              Any service or feature not explicitly itemized in the agreed written project proposal or invoice is considered out-of-scope and will be quoted separately as an add-on.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">3. Estimates, Invoicing & Payments</h2>
            <p>
              All prices quoted on the website are baseline rates in Indian Rupees (INR) with estimated reference conversions displayed in foreign currencies (USD, CAD, AUD, GBP, EUR) for global convenience. Official billing is processed in INR or equivalent standard checkout gateway amounts.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/70">
              <li>
                <strong className="text-white">Small Turnkey Builds (e.g. Starter ₹10,000):</strong> 100% advance deposit is required prior to project kickoff to enable rapid turnkey execution.
              </li>
              <li>
                <strong className="text-white">Standard & Custom Projects:</strong> Standard milestone structure is 50% non-refundable deposit upon project kickoff, and 50% balance upon staging preview signoff prior to final production domain deployment and repository transfer.
              </li>
              <li>
                <strong className="text-white">Taxes & Gateway Fees:</strong> Invoiced amounts are exclusive of applicable Indian GST (where legally required) or international payment processing transaction charges applied by your bank or payment provider.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">4. Revisions & Scope Management</h2>
            <p>
              Each fixed-price package includes a defined number of structured revision rounds (1 round for Starter, 2 rounds for Business, 3 rounds for Growth). A revision round consists of a consolidated, written list of feedback provided by the client within 5 business days of receiving a staging preview.
            </p>
            <p>
              Revisions include adjustments to styling, layout spacing, text hierarchy, or asset swapping within the original wireframe scope. Revisions do not include structural architectural redesigns, adding new pages, or requesting new custom functional modules after milestone signoff.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">5. Client Dependencies & Turnaround Times</h2>
            <p>
              Project timelines and delivery estimates (including our express 48-hour delivery option for eligible Starter sites) begin only after all three kickoff requirements are satisfied:
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 text-white/70">
              <li>Upfront deposit payment has cleared into our account;</li>
              <li>100% of final written text copy, high-resolution logos, and image assets are supplied by the client;</li>
              <li>Mutual written approval of the project wireframe and scope outline is documented.</li>
            </ol>
            <p className="text-xs text-amber-300/80 bg-amber-500/10 p-3 rounded-xl border border-amber-500/20">
              <strong>Delay Policy:</strong> Delays in client feedback, missing content, or paused approvals immediately pause the project delivery clock. TheMakers is not responsible for missed launch targets caused by pending client inputs.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">6. Intellectual Property & Code Transfer</h2>
            <p>
              Upon complete settlement of all agreed fees and final project signoff, all custom frontend source code repositories, tailored Figma design files, and created visual assets become 100% the intellectual property of the Client.
            </p>
            <p>
              TheMakers retains ownership of our pre-existing proprietary design components, workflow scripts, and open-source boilerplates. We reserve the right to display non-confidential project screenshots and anonymized case studies in our portfolio, showcase, and promotional materials unless a formal mutual NDA explicitly forbids portfolio publication.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">7. Third-Party Services & Hosting</h2>
            <p>
              The Client is responsible for maintaining and funding their own domain names, third-party registrar accounts, web hosting infrastructure (e.g. Vercel, Cloudflare, AWS), paid fonts, stock media licenses, and merchant gateway accounts (e.g. Stripe, Razorpay). TheMakers is not liable for service outages, rate limits, or billing disputes arising from third-party hosting providers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">8. Warranty & Limitation of Liability</h2>
            <p>
              Fixed-price website builds include a 14 to 30 day post-launch warranty (as defined in the specific package) during which TheMakers will rectify any verified functional bugs or responsive layout regressions reported in the agreed scope at zero additional charge.
            </p>
            <p>
              To the maximum extent permitted by applicable law, TheMakers Studio shall not be liable for any indirect, incidental, or consequential damages, loss of business revenue, or data interruption resulting from website downtime or third-party platform changes. In all events, our total cumulative liability is strictly limited to the actual amount paid by the Client to TheMakers for the specific service in dispute.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">9. Governing Law & Jurisdiction</h2>
            <p>
              These Terms and any project engagements shall be governed by and construed in accordance with the laws of India. Any dispute arising out of or in connection with these Terms shall first be addressed through good-faith mutual negotiations. If unresolved within 30 days, the dispute shall be subject to the exclusive jurisdiction of the competent courts in India.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-lg font-semibold text-white">10. Contact Information</h2>
            <p>
              For formal legal notices, scope inquiries, or contractual questions, please reach out to our studio leads directly:
            </p>
            <div className="text-xs font-mono space-y-1 text-white/70">
              <p>Email: <a href={siteConfig.contact.emailUrl} className="text-[#38BDF8] hover:underline">{siteConfig.contact.email}</a></p>
              <p>WhatsApp / Desk: <a href={siteConfig.contact.whatsappUrl} className="text-[#38BDF8] hover:underline">{siteConfig.contact.phoneDisplay}</a></p>
              <p>Temporary Web: <a href={siteConfig.websiteUrl} className="text-[#38BDF8] hover:underline">{siteConfig.websiteUrl}</a></p>
            </div>
          </section>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between text-xs text-white/50">
          <Link href="/legal/privacy" className="hover:text-white transition-colors">Privacy Policy &rarr;</Link>
          <Link href="/legal/refund-cancellation" className="hover:text-white transition-colors">Refund & Cancellation Policy &rarr;</Link>
          <Link href="/legal/service-agreement" className="hover:text-white transition-colors">Service Scope Agreement &rarr;</Link>
        </div>
      </div>
    </div>
  );
}
