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
  externalUrl?: string;
  image: string;
  visualType: "abstract-grid" | "dashboard-mock" | "app-frame" | "flow-diagram" | "brand-sheet";
  contentMd: string;
}

export const worksData: CaseStudyItem[] = [
  {
    id: "urmika-juris",
    slug: "urmika-juris",
    title: "Urmika Juris & Associates",
    client: "Urmika Juris & Associates",
    subtitle: "Strategic, ethical & dedicated legal advocacy platform across Courts in India",
    category: "Legal Platform & Brand",
    services: ["Web Development", "UI/UX Design", "Brand Identity"],
    year: "2026",
    description: "Designed and engineered the digital presence for Tis Hazari Courts legal chamber, featuring ethical legal service directories, direct advocate consultation scheduling, and instant WhatsApp advisory channels.",
    isPlaceholder: false,
    externalUrl: "https://urmikajuris.com",
    image: "/media/urmika-juris.jpg",
    visualType: "app-frame",
    contentMd: `
# Urmika Juris & Associates Legal Platform

Urmika Juris & Associates provides strategic, ethical, and dedicated legal advocacy across District Courts, High Courts, and the Supreme Court of India.

## The Challenge
Building a trustworthy, compliant digital platform for a Delhi Chamber advocacy practice that makes consultation booking, legal service discovery, and chamber helpline communication seamless for clients.

## Our Approach
- Designed an authoritative, accessible web presence with a refined navy and gold visual identity.
- Engineered 30-minute consultation scheduling workflows and direct WhatsApp chamber contact integrations.
- Built clear service taxonomy spanning litigation, corporate law, and courtroom representation.

## Results & Deliverables
- Live web platform at [urmikajuris.com](https://urmikajuris.com).
- Fast, accessible Next.js architecture with dedicated mobile navigation and chamber consultation flows.
    `,
  },
  {
    id: "the-pawfee-house",
    slug: "the-pawfee-house",
    title: "The Pawfee House",
    client: "The Pawfee House",
    subtitle: "Jaipur's 1st pet-friendly café & boutique digital brand & table booking platform",
    category: "Web Development",
    services: ["Web Development", "Brand Identity", "UI/UX Design"],
    year: "2026",
    description: "Crafted a warm, interactive web experience and brand identity for Jaipur's premiere pet-friendly café in Durgapura, featuring seamless table reservations and artisanal pet & human menu showcases.",
    isPlaceholder: false,
    externalUrl: "https://pawfeehouse.vercel.app/",
    image: "/media/pawfeehouse-showcase.jpg",
    visualType: "abstract-grid",
    contentMd: `
# The Pawfee House Digital Experience

The Pawfee House is Jaipur's premiere pet-friendly specialty coffee café and artisanal pet boutique located in Durgapura, Jaipur.

## The Challenge
Creating a seamless online table reservation and menu exploration experience that captures the welcoming, cozy, and hygienic atmosphere of Jaipur's 1st pet-friendly café.

## Our Approach
- Designed a custom visual identity system with warm earthy tones, organic typography, and playful iconography.
- Engineered a fast Next.js web application featuring live café menu exploration (both human coffee/desserts and 100% pet-safe menus) and instant table booking flows.
- Optimized mobile responsiveness for effortless browsing and reservations across all devices.

## Results & Deliverables
- Fully responsive web platform at [pawfeehouse.vercel.app](https://pawfeehouse.vercel.app/).
- Complete brand guidelines, digital asset library, and table booking workflow.
    `,
  },
  {
    id: "anmolbuilds",
    slug: "anmolbuilds",
    title: "anmolbuilds",
    client: "anmolbuilds",
    subtitle: "Creative development studio building websites, logos, and AI automations",
    category: "Creative Technology Studio",
    services: ["Web Development", "AI Automation", "Branding"],
    year: "2026",
    description: "Engineered an expressive, neo-brutalist digital flagship for anmolbuilds featuring interactive draggable stickers, bold typography, and direct project inquiry channels.",
    isPlaceholder: false,
    externalUrl: "https://anmolbuilds.vercel.app/",
    image: "/media/anmolbuilds.jpg",
    visualType: "dashboard-mock",
    contentMd: `
# anmolbuilds Creative Engineering Platform

anmolbuilds is a creative development studio engineering bespoke websites, logos, and practical AI automation systems for modern businesses.

## The Challenge
Creating a distinct, tactile digital presence that showcases engineering rigor, personality, and creative velocity without generic agency templates.

## Our Approach
- Implemented an interactive neo-brutalist aesthetic with custom draggable stickers, grid matrix canvases, and bold graphic stamps.
- Engineered performant interactive components with fluid micro-interactions and touch-friendly controls.
- Streamlined project onboarding and consultation booking journeys.

## Results & Deliverables
- Interactive digital flagship at [anmolbuilds.vercel.app](https://anmolbuilds.vercel.app/).
- Production-grade responsive Next.js platform with zero layout shifts.
    `,
  },
  {
    id: "shakti-jewellers",
    slug: "shakti-jewellers",
    title: "Shakti Jewellers",
    client: "Shakti Jewellers",
    subtitle: "Timeless Indian craftsmanship & luxury heirloom jewelry showcase",
    category: "Luxury E-Commerce & Branding",
    services: ["Web Development", "Brand Identity", "UI/UX Design"],
    year: "2026",
    description: "Designed and engineered an opulent, editorial digital storefront for Shakti Jewellers (Est. 1878, Jaipur), showcasing bridal masterpieces, diamond solitaires, and bespoke appointment bookings.",
    isPlaceholder: false,
    externalUrl: "https://shakti-jewellers.vercel.app/",
    image: "/media/shakti-jewellers.jpg",
    visualType: "brand-sheet",
    contentMd: `
# Shakti Jewellers Digital Showcase

Shakti Jewellers (Est. 1878, Jaipur) reinterprets heritage Indian royal craftsmanship for the modern generation through bridal collections, uncut polki, and bespoke jewelry.

## The Challenge
Translating the sensory richness and prestige of a heritage Jaipur jewelry boutique into an immersive, high-fashion digital experience with seamless appointment reservations.

## Our Approach
- Designed an editorial luxury layout with sophisticated typography, high-resolution jewelry focus galleries, and subtle atmospheric transitions.
- Built appointment scheduling workflows for in-boutique bridal consultations and bespoke custom commissions.
- Optimized image loading for high-fidelity heirloom showcase assets across all viewports.

## Results & Deliverables
- Flagship digital showcase at [shakti-jewellers.vercel.app](https://shakti-jewellers.vercel.app/).
- Private consultation booking system and luxury collection visual galleries.
    `,
  },
];
