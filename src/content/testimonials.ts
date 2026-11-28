export interface VerifiedTestimonial {
  id: string;
  authorName: string;
  authorRole: string;
  company: string;
  quote: string;
  verifiedDate: string;
  projectSlug?: string;
  avatarUrl?: string;
  verifiedSourceUrl?: string;
}

export interface ClientCommitment {
  id: string;
  title: string;
  description: string;
  metric?: string;
  iconName: string;
}

// Production rule: No fabricated social proof or placeholder client quotes.
// Only genuinely provided and authorized testimonials are published here.
export const verifiedTestimonials: VerifiedTestimonial[] = [];

// Professional alternative: "What You Can Expect When Working With TheMakers"
export const clientCommitments: ClientCommitment[] = [
  {
    id: "direct-collaboration",
    title: "Direct Senior Engineering",
    description: "You partner directly with the developers and designers building your platform. Zero junior account managers or game of telephone.",
    metric: "Direct Access",
    iconName: "Users",
  },
  {
    id: "fixed-scope",
    title: "Documented Scope & Pricing",
    description: "Every page count, deliverable, revision round, and timeline milestone is itemized in writing before payment. Zero surprise fees.",
    metric: "100% Transparent",
    iconName: "FileCheck2",
  },
  {
    id: "code-ownership",
    title: "Complete Code & Asset Ownership",
    description: "You own all Figma design files, GitHub code repositories, and credentials upon launch. Zero proprietary lock-in or recurring hostage fees.",
    metric: "Full IP Transfer",
    iconName: "ShieldCheck",
  },
  {
    id: "speed-standards",
    title: "Sub-Second Speed Target",
    description: "Clean Next.js App Router engineering targeting 95+ mobile performance, semantic HTML5, and automated responsive optimization.",
    metric: "95+ Lighthouse Target",
    iconName: "Zap",
  },
  {
    id: "turnaround-clarity",
    title: "Defined Delivery Milestones",
    description: "From 48-hour turnkey express delivery on eligible one-page sites to structured 2-week sprint releases on custom platforms.",
    metric: "Fast & Accountable",
    iconName: "Clock",
  },
  {
    id: "handover-support",
    title: "Handover & Post-Launch Warranty",
    description: "Production domain DNS setup, SSL configuration, full video walkthrough for content updates, and post-launch bug warranty included.",
    metric: "Warranty Included",
    iconName: "CheckCircle2",
  },
];
