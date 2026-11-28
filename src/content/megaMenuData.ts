import {
  AppWindow,
  Scan,
  Smartphone,
  Component,
  Monitor,
  Rocket,
  Terminal,
  FileCode2,
  Sparkles,
  Boxes,
  Bot,
  Megaphone,
  LucideIcon,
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

export interface PromotionalCard {
  id: string;
  title: string;
  description: string;
  badge?: string;
  price: string;
  priceQualifier: string;
  href: string;
  theme: "dark" | "light";
}

export const megaMenuData = {
  categories: [
    {
      title: "PRODUCT",
      items: [
        {
          title: "Product Design",
          description: "End-to-end digital product experiences.",
          href: "/services/ui-ux-design#product-design",
          icon: AppWindow,
        },
        {
          title: "UI/UX Design",
          description: "Flows, interfaces and interaction design.",
          href: "/services/ui-ux-design",
          icon: Scan,
        },
        {
          title: "Mobile App Development",
          description: "Mobile-first iOS and Android applications.",
          href: "/services/mobile-app-development",
          icon: Smartphone,
        },
        {
          title: "Design Systems",
          description: "Reusable components, tokens and scalable UI foundations.",
          href: "/services/ui-ux-design#design-systems",
          icon: Component,
        },
      ],
    },
    {
      title: "WEB",
      items: [
        {
          title: "Website Development",
          description: "Strategic, responsive websites for businesses and startups.",
          href: "/services/web-development",
          icon: Monitor,
        },
        {
          title: "Landing Page Development",
          description: "Focused pages designed to communicate value and convert.",
          href: "/services/web-development#landing-pages",
          icon: Rocket,
        },
        {
          title: "Full-Stack Development",
          description: "Frontend and backend engineering for digital products.",
          href: "/services/web-development#full-stack",
          icon: Terminal,
        },
        {
          title: "Figma to Development",
          description: "Turn approved designs into production-ready interfaces.",
          href: "/services/web-development#figma-to-code",
          icon: FileCode2,
        },
      ],
    },
    {
      title: "BRAND & GROWTH",
      items: [
        {
          title: "Brand Identity",
          description: "Visual identity systems for businesses and products.",
          href: "/services/brand-identity",
          icon: Sparkles,
        },
        {
          title: "SaaS Development",
          description: "Custom SaaS products and web applications.",
          href: "/services/saas-development",
          icon: Boxes,
        },
        {
          title: "AI & Workflow Automation",
          description: "Practical AI integrations and business workflow automation.",
          href: "/services/ai-workflow-automation",
          icon: Bot,
        },
        {
          title: "Growth & Launch",
          description: "Digital launch assets and product-launch support.",
          href: "/services/brand-identity#growth-launch",
          icon: Megaphone,
        },
      ],
    },
  ] as MegaMenuCategory[],

  promotionalCards: [
    {
      id: "design-subscription",
      title: "Design Subscription",
      badge: "NEW",
      description: "For mid and large scale teams that need continuous engineering & design.",
      price: "₹5,000",
      priceQualifier: "starting from",
      href: "/pricing?category=care",
      theme: "dark",
    },
    {
      id: "custom-project",
      title: "Custom Project",
      description: "For well-defined projects with a clear scope and deadline.",
      price: "₹10,000",
      priceQualifier: "starting from",
      href: "/contact?plan=custom",
      theme: "light",
    },
  ] as PromotionalCard[],

  bottomCTA: {
    exploreAllHref: "/services",
    exploreAllLabel: "Explore All Services",
    helpHeading: "Not sure what you need?",
    helpText: "Tell us what you're building and we'll recommend the right approach.",
    contactHref: "/contact?intent=call",
    contactLabel: "Book Discovery Call",
  },
};
