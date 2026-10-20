export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  tags: string[];
  features: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "01",
    number: "01",
    slug: "web-development",
    title: "Web Development",
    shortDesc: "High-performance business websites, e-commerce platforms, and interactive web applications engineered for conversions.",
    fullDesc: "We build modern, fast, and SEO-optimized web experiences using Next.js, React, and modern headless CMS platforms. From conversion-focused landing pages to complex corporate platforms, every line of code is written for speed and accessibility.",
    tags: ["Next.js & React", "E-commerce Platforms", "Headless CMS", "Performance Optimization", "Web Animations", "Custom Web Apps"],
    features: [
      "Sub-second page load speeds & 95+ Lighthouse targets",
      "Responsive layout engineering for all viewports",
      "SEO-ready architecture with OpenGraph & Schema markup",
      "Seamless content management integration",
    ],
  },
  {
    id: "02",
    number: "02",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDesc: "Functional, responsive cross-platform mobile experiences designed to engage users on iOS and Android.",
    fullDesc: "We build intuitive, fluid mobile applications with React Native and modern mobile frameworks. We handle everything from UX architecture and native API integrations to app store deployment and performance monitoring.",
    tags: ["React Native", "iOS & Android", "Cross-Platform", "App Store Launch", "Offline Support", "Push Notifications"],
    features: [
      "Native-level performance and fluid gesture controls",
      "Unified codebase for iOS & Android delivery",
      "Secure user authentication & API syncing",
      "Full App Store and Google Play deployment support",
    ],
  },
  {
    id: "03",
    number: "03",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortDesc: "Intuitive, user-focused digital interfaces and interactive prototypes that make complex software simple.",
    fullDesc: "Great products start with deep empathy and structural clarity. We conduct user research, wireframing, interactive prototyping, and design system creation to deliver interfaces that feel natural and delight users.",
    tags: ["User Research", "Wireframing", "Figma Prototypes", "Design Systems", "Usability Testing", "UI Motion Design"],
    features: [
      "Data-informed UX wireframes and user flow mapping",
      "Pixel-perfect Figma UI design system deliverables",
      "High-fidelity interactive motion prototypes",
      "Comprehensive accessibility (WCAG AA) auditing",
    ],
  },
  {
    id: "04",
    number: "04",
    slug: "saas-development",
    title: "SaaS Development",
    shortDesc: "Custom software applications, multi-tenant architectures, and scalable cloud platforms built to grow with your user base.",
    fullDesc: "We partner with software founders to build robust SaaS platforms from ground zero. From authentication and subscription billing to database architecture and administrative dashboards, we deliver production-ready software.",
    tags: ["Multi-Tenant SaaS", "Subscription Billing", "Database Design", "API Development", "Admin Dashboards", "Cloud Infrastructure"],
    features: [
      "Scalable backend architecture & API development",
      "Stripe / Razorpay payment integration",
      "Comprehensive admin panel and analytics",
      "Role-based access control & security protocols",
    ],
  },
  {
    id: "05",
    number: "05",
    slug: "ai-workflow-automation",
    title: "AI & Workflow Automation",
    shortDesc: "Intelligent AI workflows, LLM API integrations, and custom business process automations that save hundreds of hours.",
    fullDesc: "Empower your operations with modern AI tools. We integrate OpenAI, Claude, and custom LLM workflows into your digital products, build automated data pipelines, and eliminate repetitive operational bottlenecks.",
    tags: ["LLM Integration", "OpenAI & Claude API", "Workflow Automation", "Zapier & Make", "Custom AI Bots", "Data Extraction"],
    features: [
      "Custom AI chatbot & assistant integration",
      "Automated document processing & data pipelines",
      "API integrations across internal software tools",
      "Custom prompt engineering and RAG setup",
    ],
  },
  {
    id: "06",
    number: "06",
    slug: "brand-identity",
    title: "Brand Identity",
    shortDesc: "Strategic positioning, visual identity systems, brand guidelines, and collateral that elevate your business identity.",
    fullDesc: "A brand is more than a logo—it is the emotional footprint of your business. We define brand positioning, craft memorable visual identities, create typography and color tokens, and deliver comprehensive brand books.",
    tags: ["Brand Strategy", "Logo Design", "Visual Identity Systems", "Brand Books", "Typography & Color", "Marketing Assets"],
    features: [
      "Strategic brand positioning & core messaging",
      "Primary & secondary logo mark deliverables",
      "Color palette & typography design system",
      "Digital & print marketing collateral templates",
    ],
  },
];
