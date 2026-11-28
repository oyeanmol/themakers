import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.websiteUrl),
  title: {
    default: `${siteConfig.name} — Creative + Technology Studio`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.heroDescription,
  keywords: [
    "Creative Studio",
    "Technology Studio",
    "Web Development",
    "Mobile App Development",
    "UI UX Design",
    "SaaS Development",
    "AI Workflow Automation",
    "Next.js Development Agency",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.websiteUrl,
    title: `${siteConfig.name} — Creative + Technology Studio`,
    description: siteConfig.heroDescription,
    siteName: siteConfig.name,
    images: [
      {
        url: "/brand/themakers-square.jpg",
        width: 1024,
        height: 1024,
        alt: `${siteConfig.name} — Creative + Technology Studio`,
      },
    ],
  },
  icons: {
    icon: [
      { url: "/brand/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/brand/themakers-square.jpg", sizes: "180x180", type: "image/jpeg" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark font-sans">
      <head>
        {/* JSON-LD Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: siteConfig.name,
              url: siteConfig.websiteUrl,
              logo: `${siteConfig.websiteUrl}/brand/logo-light.png`,
              description: siteConfig.heroDescription,
              email: siteConfig.contact.email,
              telephone: siteConfig.contact.phone,
              sameAs: [
                siteConfig.socials.instagram.url,
                siteConfig.socials.facebook.url,
              ],
              contactPoint: {
                "@type": "ContactPoint",
                email: siteConfig.contact.email,
                telephone: siteConfig.contact.phone,
                contactType: "customer service",
                availableLanguage: ["English", "Hindi"],
              },
            }),
          }}
        />
      </head>
      <body className="bg-[#050505] text-white selection:bg-[#38BDF8] selection:text-black">
        <SmoothScroll>
          <Navbar />
          <main id="main-content" className="max-w-full">{children}</main>
          <Footer />
          <CookieConsent />
        </SmoothScroll>
      </body>
    </html>
  );
}
