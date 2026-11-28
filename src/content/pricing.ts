export type CurrencyCode = "INR" | "USD" | "CAD" | "AUD" | "GBP" | "EUR";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
  locale: string;
  rateAgainstINR: number; // reference nominal conversion rate
}

export const SUPPORTED_CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  INR: { code: "INR", symbol: "₹", name: "Indian Rupee", locale: "en-IN", rateAgainstINR: 1 },
  USD: { code: "USD", symbol: "$", name: "US Dollar", locale: "en-US", rateAgainstINR: 0.012 },
  CAD: { code: "CAD", symbol: "C$", name: "Canadian Dollar", locale: "en-CA", rateAgainstINR: 0.016 },
  AUD: { code: "AUD", symbol: "A$", name: "Australian Dollar", locale: "en-AU", rateAgainstINR: 0.018 },
  GBP: { code: "GBP", symbol: "£", name: "British Pound", locale: "en-GB", rateAgainstINR: 0.0094 },
  EUR: { code: "EUR", symbol: "€", name: "Euro", locale: "de-DE", rateAgainstINR: 0.011 },
};

export type PricingCategory = "project" | "care";
export type CareBillingCycle = "monthly" | "quarterly";

export interface PricingPlan {
  id: string;
  name: string;
  category: PricingCategory;
  badge?: string;
  popular?: boolean;
  tagline: string;
  description: string;
  prices: Record<CurrencyCode, number>;
  isCustomQuote?: boolean;
  customQuoteText?: string;
  turnaround: string;
  revisions: string;
  expressDeliveryEligible?: boolean;
  features: string[];
  exclusions?: string[];
  ctaText: string;
}

export interface CarePricingPlan {
  id: string;
  name: string;
  category: "care";
  badge?: string;
  popular?: boolean;
  tagline: string;
  description: string;
  prices: {
    monthly: Record<CurrencyCode, number>;
    quarterly: Record<CurrencyCode, number>;
  };
  turnaround: string;
  revisions: string;
  features: string[];
  ctaText: string;
}

export const projectPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter Website",
    category: "project",
    badge: "₹10,000",
    popular: false,
    tagline: "For individuals & small businesses needing a focused online presence",
    description: "A high-performance single-page website to establish an authentic, professional digital presence quickly.",
    prices: {
      INR: 10000,
      USD: 120,
      CAD: 160,
      AUD: 180,
      GBP: 95,
      EUR: 110,
    },
    turnaround: "3–5 business days",
    revisions: "1 defined revision round",
    expressDeliveryEligible: true,
    features: [
      "Single-page responsive layout (Hero, About, Offerings, Contact)",
      "Mobile-first responsive design for touch & desktop",
      "Essential content sections crafted to convert",
      "Direct WhatsApp and inquiry integration",
      "Basic on-page metadata, favicon & SEO setup",
      "Deployment assistance to client domain & hosting",
    ],
    exclusions: [
      "No multi-page routing, blog, or CMS integration",
      "No custom backend database or user logins",
      "Domain registration & hosting charges borne by client",
    ],
    ctaText: "Get Started",
  },
  {
    id: "business",
    name: "Business Development",
    category: "project",
    badge: "₹30,000",
    popular: true,
    tagline: "For businesses that need a more complete website & credibility",
    description: "A comprehensive multi-section or multi-page digital presence engineered to showcase services, capture inbound leads, and build authority.",
    prices: {
      INR: 30000,
      USD: 360,
      CAD: 480,
      AUD: 540,
      GBP: 285,
      EUR: 330,
    },
    turnaround: "7–10 business days",
    revisions: "2 defined revision rounds",
    expressDeliveryEligible: false,
    features: [
      "Multi-section or multi-page website (up to 5 pages)",
      "Custom visual design aligned with your brand identity",
      "Fully responsive implementation across mobile, tablet & desktop",
      "Lead generation contact forms with email notifications",
      "Essential technical SEO setup, OpenGraph cards & sitemap",
      "High-speed Next.js architecture with clean code handover",
      "Deployment assistance & 14 days post-launch warranty",
    ],
    exclusions: [
      "No complex user authentication or custom SaaS dashboards",
      "No multi-vendor marketplace architecture",
      "Third-party domain and server hosting charges borne by client",
    ],
    ctaText: "Get Started",
  },
  {
    id: "advanced",
    name: "Advance Digital Experience",
    category: "project",
    badge: "₹50,000",
    popular: false,
    tagline: "For businesses requiring advanced frontend interactions & APIs",
    description: "A tailored digital experience featuring bespoke UI/UX, fluid micro-interactions, database connections, and external API integrations.",
    prices: {
      INR: 50000,
      USD: 600,
      CAD: 800,
      AUD: 900,
      GBP: 475,
      EUR: 550,
    },
    turnaround: "2–3 weeks milestone delivery",
    revisions: "3 structured revision rounds",
    expressDeliveryEligible: false,
    features: [
      "Custom UI/UX design system & reusable component architecture",
      "Advanced frontend micro-interactions, layout transitions & motion",
      "Backend integration & database modeling where applicable",
      "Third-party API & automated webhook integrations",
      "Advanced performance tuning & Schema.org structured data",
      "3 structured revision rounds across design & code milestones",
      "30 days post-launch support and warranty",
    ],
    exclusions: [
      "Complex multi-tenant SaaS architecture quoted under Custom Solutions",
      "Third-party paid API subscriptions and hosting costs borne by client",
    ],
    ctaText: "Discuss Your Project",
  },
  {
    id: "custom",
    name: "Custom Solutions",
    category: "project",
    badge: "Custom Quotation",
    popular: false,
    tagline: "For web applications, mobile apps, SaaS & automation",
    description: "End-to-end product development for web apps, mobile apps, SaaS platforms, e-commerce systems, and custom AI automation workflows.",
    prices: {
      INR: 45000,
      USD: 600,
      CAD: 800,
      AUD: 900,
      GBP: 480,
      EUR: 550,
    },
    isCustomQuote: true,
    customQuoteText: "Custom Quote",
    turnaround: "Scoping discovery call before quotation",
    revisions: "Milestone-based signoffs",
    expressDeliveryEligible: false,
    features: [
      "Comprehensive scoping discovery & written milestone specification",
      "Full-stack Next.js web applications & scalable cloud backends",
      "Cross-platform iOS & Android mobile application development",
      "Bespoke SaaS platforms, client portals & e-commerce systems",
      "AI integrations, LLM pipelines & automated business workflows",
      "Milestone-based delivery with staging previews and full QA",
      "Complete IP transfer: 100% code, repositories & design ownership",
    ],
    exclusions: [
      "Domain, third-party infrastructure & server charges quoted separately",
    ],
    ctaText: "Request a Custom Quote",
  },
];

export const carePlans: CarePricingPlan[] = [
  {
    id: "starter-care",
    name: "Starter Care",
    category: "care",
    tagline: "Essential uptime, security patches & peace of mind",
    description: "Keep your website secure, fast, and up to date without worrying about maintenance headaches.",
    prices: {
      monthly: {
        INR: 5000,
        USD: 60,
        CAD: 80,
        AUD: 90,
        GBP: 48,
        EUR: 55,
      },
      quarterly: {
        INR: 7000,
        USD: 85,
        CAD: 115,
        AUD: 125,
        GBP: 65,
        EUR: 75,
      },
    },
    turnaround: "48-hour response for issues",
    revisions: "1 content update round/mo",
    features: [
      "24/7 automated uptime and SSL certificate monitoring",
      "Dependencies, Next.js, and security patch updates",
      "Cloudflare / Vercel deployment health monitoring",
      "1 minor text/image update round per month (up to 1 hour)",
      "Performance and analytics summary report",
      "Email support with 48-hour turnaround",
    ],
    ctaText: "Subscribe to Starter Care",
  },
  {
    id: "growth-care",
    name: "Growth Care",
    category: "care",
    badge: "Recommended Retainer",
    popular: true,
    tagline: "Continuous speed optimization & active feature tweaks",
    description: "For active businesses needing continuous improvements, speed optimization, and regular content adjustments.",
    prices: {
      monthly: {
        INR: 10000,
        USD: 120,
        CAD: 160,
        AUD: 180,
        GBP: 95,
        EUR: 110,
      },
      quarterly: {
        INR: 15000,
        USD: 180,
        CAD: 240,
        AUD: 270,
        GBP: 140,
        EUR: 165,
      },
    },
    turnaround: "24-hour response for issues",
    revisions: "Up to 5 hours dev/design work/mo",
    features: [
      "Everything in Starter Care",
      "Up to 5 hours of design or engineering updates per month",
      "Weekly automated cloud backups",
      "Continuous Core Web Vitals performance tuning",
      "Priority bug fixes with 24-hour turnaround",
      "Private WhatsApp / Slack channel for quick requests",
    ],
    ctaText: "Subscribe to Growth Care",
  },
];

// Helper to format currency accurately based on locale and currency symbol
export function formatCurrency(
  amount: number,
  currencyCode: CurrencyCode = "INR"
): string {
  const config = SUPPORTED_CURRENCIES[currencyCode] || SUPPORTED_CURRENCIES.INR;

  try {
    return new Intl.NumberFormat(config.locale, {
      style: "currency",
      currency: config.code,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${config.symbol}${amount.toLocaleString()}`;
  }
}

// Return exact price and billing period label for ongoing care plans
export function getComputedCarePrice(
  plan: CarePricingPlan,
  cycle: CareBillingCycle,
  currency: CurrencyCode = "INR"
) {
  const amount = plan.prices[cycle][currency];
  return {
    amount,
    formattedAmount: formatCurrency(amount, currency),
    periodLabel: cycle === "monthly" ? "/month" : "/quarter",
    billingCycleLabel: cycle === "monthly" ? "Billed monthly" : "Billed quarterly",
  };
}
