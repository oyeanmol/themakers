export interface FAQItem {
  id: string;
  category: "General" | "Process" | "Pricing" | "Technical";
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    id: "faq-1",
    category: "General",
    question: "What is TheMakers and how do you work with clients?",
    answer: "TheMakers is a modern Creative + Technology Studio delivering accessible web development, bespoke web applications, and brand systems for founders, creators, and businesses worldwide. We offer transparent one-time website builds starting at ₹10,000, as well as recurring website care and maintenance retainers.",
  },
  {
    id: "faq-2",
    category: "Process",
    question: "What is the typical timeline for a website project?",
    answer: "Turnaround depends on the selected package and content readiness: eligible 1-page Starter Websites can be delivered in as little as 48 business hours; multi-page Business Websites typically take 7–10 business days; and bespoke Growth custom platforms take 2–3 weeks across milestone reviews.",
  },
  {
    id: "faq-3",
    category: "Technical",
    question: "Do I own 100% of the code, designs, and intellectual property?",
    answer: "Yes, absolutely. Upon final payment and project signoff, all intellectual property, Figma design files, database schemas, and source code repositories belong 100% to your company with zero proprietary vendor lock-in.",
  },
  {
    id: "faq-4",
    category: "Process",
    question: "Will you sign a Non-Disclosure Agreement (NDA) before starting?",
    answer: "Yes. We respect confidentiality and are happy to execute a standard mutual NDA prior to reviewing your project brief, wireframes, or business details.",
  },
  {
    id: "faq-5",
    category: "Pricing",
    question: "Do you offer express 48-hour website delivery?",
    answer: "Yes. For eligible one-page Starter Websites, we provide an express delivery option in as little as 48 business hours. The delivery clock starts once full advance payment, final written content, logos, and written scope signoff are in place.",
  },
  {
    id: "faq-6",
    category: "Pricing",
    question: "Can I cancel or change my website care retainer anytime?",
    answer: "Yes. Monthly care plans carry zero lock-in contracts and can be cancelled with 7 days written notice before the next monthly billing cycle. Quarterly plans provide committed bandwidth with pro-rata flexibility.",
  },
  {
    id: "faq-7",
    category: "Technical",
    question: "What technology stack do you use for web and app development?",
    answer: "We specialize in modern, high-performance technology stacks: Next.js App Router, React, TypeScript, Tailwind CSS, Node.js, PostgreSQL, and Cloudflare/Vercel edge infrastructure. All web projects target 95+ mobile performance scores.",
  },
  {
    id: "faq-8",
    category: "Process",
    question: "How do we communicate and track project progress?",
    answer: "We maintain direct communication via email, WhatsApp desk channel, and scheduled Google Meet review sessions with senior designers and developers directly—no middle account managers.",
  },
  {
    id: "faq-9",
    category: "Process",
    question: "How do revisions work if I need changes?",
    answer: "Each package includes a defined number of structured revision rounds (1 round for Starter, 2 for Business, 3 for Growth). Revisions include styling, typography, spacing, and asset adjustments within the agreed wireframe scope. Additional requests outside original scope are quoted transparently via itemized change orders.",
  },
  {
    id: "faq-10",
    category: "Pricing",
    question: "What are your payment terms for website projects?",
    answer: "Starter turnkey builds (₹10,000 / $120) require 100% advance deposit for immediate delivery scheduling. Multi-page and custom builds operate on a transparent 50/50 milestone model: 50% upfront deposit to initiate design and development, and the final 50% only upon staging preview approval prior to domain launch.",
  },
  {
    id: "faq-11",
    category: "General",
    question: "Do you offer post-launch support and warranty?",
    answer: "Yes. Business and Growth website builds include a complimentary 14 to 30 day post-launch bug warranty to ensure smooth operation. We also offer monthly care retainers for continuous speed tuning, security patches, and ongoing updates.",
  },
  {
    id: "faq-12",
    category: "Technical",
    question: "Can you help automate our business workflows using AI?",
    answer: "Yes. We build custom AI integrations using modern LLM APIs, alongside workflow automation engines (webhooks, email triage, lead routing) to eliminate repetitive operational overhead.",
  },
];
