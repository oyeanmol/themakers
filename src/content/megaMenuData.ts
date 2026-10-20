import { 
  Code2, 
  ShoppingBag, 
  Layout, 
  Smartphone, 
  Palette, 
  Layers, 
  Component, 
  Monitor, 
  Bot, 
  Workflow, 
  Sparkles, 
  Compass,
  LucideIcon 
} from "lucide-react";

export interface MegaMenuItem {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export interface MegaMenuCategory {
  title: string;
  items: MegaMenuItem[];
}

export interface FeaturedServiceCard {
  title: string;
  description: string;
  badge: string;
  href: string;
  ctaText: string;
  icon: LucideIcon;
}

export const megaMenuData = {
  categories: [
    {
      title: "Web & Applications",
      items: [
        {
          title: "Web Development",
          description: "High-performance websites, headless CMS & e-commerce.",
          href: "/services/web-development",
          icon: Code2,
        },
        {
          title: "E-commerce Development",
          description: "Custom storefronts, payment gateways & conversion flows.",
          href: "/services/web-development#ecommerce",
          icon: ShoppingBag,
        },
        {
          title: "Web Applications",
          description: "Complex React & Next.js web applications built for speed.",
          href: "/services/web-development#web-apps",
          icon: Layout,
        },
        {
          title: "Mobile App Development",
          description: "Native iOS & Android cross-platform mobile apps.",
          href: "/services/mobile-app-development",
          icon: Smartphone,
        },
      ],
    },
    {
      title: "Product & Experience",
      items: [
        {
          title: "UI/UX Design",
          description: "Intuitive user interfaces, wireframes & high-fidelity prototypes.",
          href: "/services/ui-ux-design",
          icon: Palette,
        },
        {
          title: "SaaS Development",
          description: "Multi-tenant cloud apps, subscription billing & scalable APIs.",
          href: "/services/saas-development",
          icon: Layers,
        },
        {
          title: "Product Design",
          description: "End-to-end design systems, accessibility & user research.",
          href: "/services/ui-ux-design#product-design",
          icon: Component,
        },
        {
          title: "Responsive Interfaces",
          description: "Fluid micro-animations & responsive layout engineering.",
          href: "/services/ui-ux-design#responsive",
          icon: Monitor,
        },
      ],
    },
    {
      title: "Technology & Growth",
      items: [
        {
          title: "AI & Workflow Automation",
          description: "LLM API integrations, custom AI bots & data pipelines.",
          href: "/services/ai-workflow-automation",
          icon: Bot,
        },
        {
          title: "API Integrations",
          description: "Custom REST/GraphQL integrations & automated tools.",
          href: "/services/ai-workflow-automation#api-integrations",
          icon: Workflow,
        },
        {
          title: "Brand Identity",
          description: "Strategic positioning, visual identities & design tokens.",
          href: "/services/brand-identity",
          icon: Sparkles,
        },
        {
          title: "Digital Product Strategy",
          description: "Technical architecture, market entry & growth roadmaps.",
          href: "/services/brand-identity#strategy",
          icon: Compass,
        },
      ],
    },
  ] as MegaMenuCategory[],

  featuredCards: [
    {
      title: "AI & Workflow Automation",
      description: "Build smarter workflows and connect the tools your business depends on.",
      badge: "Featured Solution",
      href: "/services/ai-workflow-automation",
      ctaText: "Explore AI Solutions",
      icon: Bot,
    },
    {
      title: "Custom Digital Products",
      description: "Turn your idea into a scalable website, application, or SaaS platform.",
      badge: "Popular Choice",
      href: "/services/saas-development",
      ctaText: "Build Your Product",
      icon: Layers,
    },
  ] as FeaturedServiceCard[],

  bottomCTA: {
    exploreAllLabel: "Explore All Services",
    exploreAllHref: "/services",
    helpHeading: "Not sure what you need?",
    helpText: "Tell us what you're building and we'll help you find the right solution.",
    contactLabel: "Talk to an Expert",
    contactHref: "/contact",
  },
};
