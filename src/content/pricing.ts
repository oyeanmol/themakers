export type BillingCycle = "monthly" | "quarterly" | "yearly";

export interface PricingPlanBase {
  id: string;
  name: string;
  badge?: string;
  description: string;
  monthlyPriceINR: number; // Base single source of truth in INR
  isCustomQuote?: boolean;
  customQuoteText?: string;
  features: string[];
  popular?: boolean;
  isPlaceholder: boolean;
}

export const rawPricingPlans: PricingPlanBase[] = [
  {
    id: "essential",
    name: "Essential Support",
    badge: "Flexible Monthly",
    description: "Ideal for startups and growing businesses requiring steady UI/UX, web updates, and continuous product design.",
    monthlyPriceINR: 35000,
    popular: false,
    isPlaceholder: true,
    features: [
      "1 active design / dev task at a time",
      "Unlimited revisions & iterations",
      "Dedicated Slack / WhatsApp private channel",
      "All Figma source files & code repositories included",
      "Average 48-72 hour task turnaround",
      "Pause or cancel anytime with 1-click",
    ],
  },
  {
    id: "priority",
    name: "Priority Partner",
    badge: "Most Popular",
    description: "For ambitious teams that need rapid product development, complex UX workflows, and priority turnaround.",
    monthlyPriceINR: 65000,
    popular: true,
    isPlaceholder: true,
    features: [
      "2 active concurrent design / dev tasks",
      "Priority 24-48 hour turnaround time",
      "Product architecture & UX strategy consulting",
      "Weekly strategy sync & video call review",
      "Dedicated senior team lead contact",
      "Unlimited revisions & full source code transfer",
    ],
  },
  {
    id: "custom",
    name: "Custom Project",
    badge: "Fixed Scope",
    description: "Fixed-scope websites, mobile apps, SaaS platforms, AI integrations, or brand identities with fixed deadlines.",
    monthlyPriceINR: 25000,
    isCustomQuote: true,
    customQuoteText: "Starting from ₹25,000",
    popular: false,
    isPlaceholder: true,
    features: [
      "Custom scoping document & milestones timeline",
      "Dedicated project design & engineering team",
      "Fixed deadline & fixed price guarantee",
      "Complete deployment & launch support",
      "30 days post-launch bug warranty & maintenance",
      "NDAs & full intellectual property assignment",
    ],
  },
];

// Helper function to format INR currency using Indian digit grouping (e.g. ₹35,000)
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Compute prices dynamically from base monthly price single source of truth
export function getComputedPlanPrice(basePrice: number, cycle: BillingCycle) {
  if (cycle === "monthly") {
    return {
      pricePerMonth: basePrice,
      totalBilled: basePrice,
      discountText: "",
    };
  } else if (cycle === "quarterly") {
    // 10% discount on quarterly commitment
    const discountedMonthly = Math.round(basePrice * 0.9);
    return {
      pricePerMonth: discountedMonthly,
      totalBilled: discountedMonthly * 3,
      discountText: "Save 10% on quarterly billing",
    };
  } else {
    // 20% discount on yearly commitment (equivalent to 2 months free)
    const discountedMonthly = Math.round(basePrice * 0.8);
    return {
      pricePerMonth: discountedMonthly,
      totalBilled: discountedMonthly * 12,
      discountText: "2 Months Free (Save 20%)",
    };
  }
}
