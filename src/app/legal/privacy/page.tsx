import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy and data handling practices for TheMakers Studio.",
  alternates: {
    canonical: "/legal/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen text-white/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-white/10 pb-6">
          <span className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider">
            Data Protection & Transparency
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-3">
            Privacy Policy
          </h1>
          <p className="text-xs text-white/50 font-mono">
            Last Updated: October 21, 2026 | Operating Domain: themakersstudio.site
          </p>
        </div>

        <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 space-y-8 text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">1. Introduction & Studio Principles</h2>
            <p>
              TheMakers Studio (&ldquo;TheMakers&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy and is committed to protecting your personal data. This Privacy Policy details how we collect, store, and process personal details submitted through our website (<code className="text-[#38BDF8]">{siteConfig.websiteUrl}</code>), onboarding inquiry forms, and discovery call booking workflows.
            </p>
            <p>
              We operate under a simple principle: <strong>We only collect data necessary to evaluate your project, respond to your inquiries, and deliver professional design & engineering work. We never sell, lease, or monetize your information.</strong>
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">2. Information We Collect</h2>
            <p>
              When you interact with our website or submit an inquiry, we may collect the following categories of information:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/70">
              <li>
                <strong className="text-white">Contact Submission Details:</strong> Your full name, work email address, company or organization name, service interest, estimated project budget, and project brief description.
              </li>
              <li>
                <strong className="text-white">Discovery Call Details:</strong> Your name, email, optional phone/WhatsApp number, preferred meeting window, and notes regarding your technical concept.
              </li>
              <li>
                <strong className="text-white">Technical Usage Data:</strong> Standard server logs, anonymized browser user-agent, IP address (for geographic routing), and device characteristics automatically collected by our hosting provider (Vercel) to maintain uptime and mitigate security attacks.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">3. How We Use Your Information</h2>
            <p>
              The personal data you provide is processed strictly for the following legitimate business purposes:
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 text-white/70">
              <li>Reviewing your requirements to verify feasibility and generate an accurate technical scope proposal;</li>
              <li>Scheduling and conducting your requested 20-minute introductory discovery session;</li>
              <li>Communicating via email or WhatsApp regarding project updates, milestones, and invoice settlement;</li>
              <li>Maintaining system security and preventing spam or malicious form submissions.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">4. Data Sharing & Third-Party Infrastructure</h2>
            <p>
              TheMakers does not share or disclose your personal information with third parties for promotional purposes. We rely on established infrastructure providers to operate our web application securely:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-white/70">
              <li>
                <strong className="text-white">Vercel Inc.:</strong> Cloud hosting, serverless functions, and edge delivery infrastructure.
              </li>
              <li>
                <strong className="text-white">Email & Scheduling Services:</strong> Google Workspace / Gmail for direct email correspondence and Google Meet for scheduled discovery calls.
              </li>
              <li>
                <strong className="text-white">WhatsApp (Meta Platforms):</strong> Client-initiated chats and instant desk inquiries routed via official WhatsApp deep-links.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">5. Cookies & Local Storage</h2>
            <p>
              Our website uses minimal, non-invasive cookies and browser local storage strictly necessary for website functionality (such as remembering your cookie consent choice and currency display preference). We do not deploy third-party advertising cookies or cross-site tracking pixels. For full details, review our <Link href="/legal/cookie-policy" className="text-[#38BDF8] hover:underline">Cookie Policy</Link>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">6. Data Retention & Client Rights</h2>
            <p>
              We retain project inquiries and client communications for as long as necessary to maintain active service records, fulfill contractual warranties, and satisfy basic accounting obligations.
            </p>
            <p>
              Under applicable data protection frameworks (including India&apos;s Digital Personal Data Protection Act and international GDPR/CCPA guidelines where relevant), you possess the right to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-white/70">
              <li>Request a copy of the personal information we hold about you;</li>
              <li>Request correction of inaccurate or incomplete contact details;</li>
              <li>Request the complete deletion of your project enquiry or contact records from our active databases.</li>
            </ul>
            <p>
              To exercise any of these rights, simply email us at <a href={siteConfig.contact.emailUrl} className="text-[#38BDF8] hover:underline">{siteConfig.contact.email}</a>. We respond to verified data requests within 15 business days.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">7. Security Safeguards</h2>
            <p>
              All traffic between your browser and our website is encrypted using industry-standard TLS/SSL encryption (HTTPS). Form submissions are validated through type-safe schema filters to defend against code injection and data tampering.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-lg font-semibold text-white">8. Privacy Contact & Data Controller</h2>
            <p>
              If you have any questions about this Privacy Policy or wish to review your data, contact our studio privacy desk:
            </p>
            <div className="text-xs font-mono space-y-1 text-white/70">
              <p>Privacy Email: <a href={siteConfig.contact.emailUrl} className="text-[#38BDF8] hover:underline">{siteConfig.contact.email}</a></p>
              <p>Direct WhatsApp: <a href={siteConfig.contact.whatsappUrl} className="text-[#38BDF8] hover:underline">{siteConfig.contact.phoneDisplay}</a></p>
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
