export interface SiteConfig {
  name: string;
  tagline: string;
  heroHeadline: string;
  heroDescription: string;
  location: {
    city: string;
    country: string;
  };
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
  };
  socials: {
    twitter: string;
    linkedin: string;
    github: string;
    dribbble: string;
    instagram: string;
  };
  audienceTags: string[];
}

export const siteConfig: SiteConfig = {
  name: "TheMakers",
  tagline: "Creative + Technology Studio",
  heroHeadline: "Design partner for early-stage AI, SaaS, and digital brands.",
  heroDescription: "TheMakers is a founder-led design & technology studio providing product design, UX/UI design, Next.js web platforms, mobile apps, and brand identity systems for startups worldwide.",
  location: {
    city: "Jaipur",
    country: "India",
  },
  contact: {
    email: "hi@themakers.studio",
    phone: "+91 98765 43210",
    whatsapp: "+91 98765 43210",
    address: "Jaipur, Rajasthan, India",
  },
  socials: {
    twitter: "https://x.com/themakers_studio",
    linkedin: "https://linkedin.com/company/themakers-studio",
    github: "https://github.com/themakers-studio",
    dribbble: "https://dribbble.com/themakers-studio",
    instagram: "https://instagram.com/themakers_studio",
  },
  audienceTags: ["Startups", "Businesses", "Entrepreneurs", "Creators", "E-commerce", "SaaS", "AI"],
};
