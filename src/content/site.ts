export interface SiteSocialLink {
  username: string;
  url: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  heroHeadline: string;
  heroDescription: string;
  websiteUrl: string;
  contact: {
    email: string;
    emailUrl: string;
    phone: string;
    phoneDisplay: string;
    telUrl: string;
    whatsapp: string;
    whatsappUrl: string;
  };
  socials: {
    instagram: SiteSocialLink;
    facebook: SiteSocialLink;
  };
  branding: {
    logoLight: string;
    logoDark: string;
    favicon: string;
    ogImage: string;
  };
  audienceTags: string[];
}

export const siteConfig: SiteConfig = {
  name: "TheMakers",
  tagline: "Creative + Technology Studio",
  heroHeadline: "Design & engineering partner for ambitious AI, SaaS, and web platforms.",
  heroDescription: "TheMakers is a founder-led creative & technology studio providing accessible web development, UX/UI design, Next.js platforms, mobile apps, and brand identity systems for businesses worldwide.",
  websiteUrl: "https://themakersstudio.site",
  contact: {
    email: "work.themakers@gmail.com",
    emailUrl: "mailto:work.themakers@gmail.com",
    phone: "+91 80003 48124",
    phoneDisplay: "+91 80003 48124",
    telUrl: "tel:+918000348124",
    whatsapp: "+91 80003 48124",
    whatsappUrl: "https://wa.me/918000348124",
  },
  socials: {
    instagram: {
      username: "@themakers.ltd",
      url: "https://www.instagram.com/themakers.ltd/",
    },
    facebook: {
      username: "@themakers.dev",
      url: "https://www.facebook.com/themakers.dev/",
    },
  },
  branding: {
    logoLight: "/brand/logo-light.png",
    logoDark: "/brand/logo-dark.png",
    favicon: "/brand/icon.png",
    ogImage: "/brand/og-image.png",
  },
  audienceTags: ["Individuals", "Creators", "Freelancers", "Local Businesses", "Startups", "E-commerce", "SaaS", "Enterprises"],
};

