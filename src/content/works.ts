export interface CaseStudyItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  subtitle: string;
  category: string;
  services: string[];
  year: string;
  description: string;
  isPlaceholder: boolean;
  metrics?: string;
  visualType: "abstract-grid" | "dashboard-mock" | "app-frame" | "flow-diagram" | "brand-sheet";
  contentMd: string;
}

export const worksData: CaseStudyItem[] = [
  {
    id: "the-pawfee-house",
    slug: "the-pawfee-house",
    title: "The Pawfee House",
    client: "The Pawfee House",
    subtitle: "Pet boutique & organic café digital brand & e-commerce experience",
    category: "Web Development",
    services: ["Web Development", "Brand Identity", "UI/UX Design"],
    year: "2026",
    description: "Crafted a warm, interactive e-commerce platform and brand identity for Jaipur's premiere pet-friendly organic café and artisanal boutique.",
    isPlaceholder: false,
    visualType: "abstract-grid",
    contentMd: `
# The Pawfee House Digital Experience

The Pawfee House is Jaipur's premiere pet-friendly organic café and artisanal pet boutique.

## The Challenge
Creating a seamless online ordering & table reservation experience that reflects the playful, welcoming, high-end atmosphere of the physical café.

## Our Approach
- Designed a custom visual identity system with organic color palettes and custom line-art iconography.
- Engineered a Next.js 14 web application featuring digital menu browsing, online café table bookings, and artisanal pet product checkout.
- Optimized mobile performance for fast loading on 4G networks across India.

## Results & Deliverables
- Full responsive e-commerce web platform.
- Complete brand guidelines & digital asset library.
    `,
  },
  {
    id: "anek-saree",
    slug: "anek-saree",
    title: "Anek Saree E-Commerce",
    client: "Anek Saree",
    subtitle: "Timeless handcrafted Indian saree storefront & luxury digital catalog",
    category: "E-Commerce & Branding",
    services: ["Web Development", "Brand Identity", "UI/UX Design"],
    year: "2026",
    description: "Designed and engineered an elegant digital flagship celebrating artisanal Indian textile heritage with fluid product filtering and immersive visual storytelling.",
    isPlaceholder: true,
    visualType: "brand-sheet",
    contentMd: `
# Anek Saree Luxury Digital Storefront

Anek Saree celebrates handwoven textile traditions from master weavers across India.

## The Challenge
Bridging offline high-touch saree consultations with an online international storefront that preserves fabric texture details and weave authenticity.

## Our Approach
- Developed an ultra-fast product gallery with multi-angle fabric zoom and weave origin tags.
- Built a streamlined checkout flow with multi-currency support for global customers.
- Created elegant editorial brand typography and campaign layouts.

## Results & Deliverables
- Global Next.js e-commerce storefront.
- High-conversion product detail UI with 98/100 Lighthouse score.
    `,
  },
  {
    id: "zaeh-jewellery",
    slug: "zaeh-jewellery",
    title: "Zaeh Jewellery Showcase",
    client: "Zaeh Jewellery",
    subtitle: "Heirloom jewelry showcase & bespoke digital shopping experience",
    category: "UI/UX Design",
    services: ["UI/UX Design", "Web Development", "Brand Identity"],
    year: "2026",
    description: "Architected a minimalist editorial storefront highlighting handcrafted heirloom jewelry with rich interactive 3D gallery views and bespoke appointment booking.",
    isPlaceholder: true,
    visualType: "dashboard-mock",
    contentMd: `
# Zaeh Jewellery Digital Flagship

Zaeh Jewellery crafts modern heirloom jewelry inspired by royal heritage motifs.

## The Challenge
Designing a digital environment that conveys exclusivity, security, and craftsmanship for high-ticket fine jewelry buyers.

## Our Approach
- Designed a dark, sophisticated editorial aesthetic with metallic gold typography accents.
- Created interactive virtual appointment booking & private consultation flows.
- Built smooth page transitions and responsive product carousels.

## Results & Deliverables
- Custom UI/UX design system & interactive Figma prototype.
- Production Web App with instant customer inquiry routing.
    `,
  },
  {
    id: "urbane-clothing",
    slug: "urbane-clothing",
    title: "Urbané Clothing Storefront",
    client: "Urbané Clothing",
    subtitle: "Modern apparel digital storefront & high-conversion mobile UX",
    category: "SaaS & E-Commerce",
    services: ["Web Development", "Mobile App Development", "UI/UX Design"],
    year: "2026",
    description: "Engineered a lightning-fast digital apparel store with instant cart checkout, responsive lookbook layouts, and fluid micro-interactions.",
    isPlaceholder: true,
    visualType: "app-frame",
    contentMd: `
# Urbané Clothing Modern Storefront

Urbané Clothing delivers effortless contemporary apparel for urban professionals.

## The Challenge
Optimizing mobile conversion rates and reducing cart abandonment during flash collection launches.

## Our Approach
- Built a headless Next.js frontend integrated with instant Shopify store API webhooks.
- Designed a mobile-first gesture interface with slide-out cart drawers and quick size selectors.
- Implemented automated stock availability alerts.

## Results & Deliverables
- Mobile-first e-commerce web app.
- 40% improvement in mobile checkout speed.
    `,
  },
  {
    id: "flowdesk-ai",
    slug: "flowdesk-ai",
    title: "Flowdesk AI Automation",
    client: "Flowdesk AI",
    subtitle: "AI-powered customer query triage & API workflow automation",
    category: "AI & Workflow Automation",
    services: ["AI & Workflow Automation", "SaaS Development"],
    year: "2026",
    description: "Architected LLM-driven processing pipelines to automate customer inquiry categorization, context-aware ticket drafting, and API webhooks.",
    isPlaceholder: true,
    visualType: "flow-diagram",
    contentMd: `
# Flowdesk AI Support Automation

Flowdesk automates repetitive customer support inquiry routing and draft response generation for technical support teams.

## The Challenge
Support agents spent hours manually tagging, prioritizing, and copying repetitive macro responses.

## Our Approach
- Architected an LLM processing pipeline using OpenAI GPT-4o API for intent analysis and sentiment tagging.
- Built custom webhook integrations connecting Email, Slack, and Zendesk ticket queues.
- Designed a human-in-the-loop review interface for agents to approve AI-suggested responses.

## Results & Deliverables
- Automated ticket routing backend service.
- Secure API key management and monitoring dashboard.
    `,
  },
];
