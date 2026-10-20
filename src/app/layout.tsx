import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { siteConfig } from "@/content/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://themakers.studio"),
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
    "Brand Identity Studio Jaipur",
    "Next.js Development Agency",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://themakers.studio",
    title: `${siteConfig.name} — Creative + Technology Studio`,
    description: siteConfig.heroDescription,
    siteName: siteConfig.name,
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Creative + Technology Studio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Creative + Technology Studio`,
    description: siteConfig.heroDescription,
    creator: "@themakers_studio",
    images: ["/brand/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <head>
        {/* JSON-LD Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: siteConfig.name,
              url: "https://themakers.studio",
              logo: "https://themakers.studio/brand/logo-light.svg",
              description: siteConfig.heroDescription,
              address: {
                "@type": "PostalAddress",
                addressLocality: siteConfig.location.city,
                addressCountry: siteConfig.location.country,
              },
              contactPoint: {
                "@type": "ContactPoint",
                email: siteConfig.contact.email,
                contactType: "customer service",
              },
            }),
          }}
        />
      </head>
      <body className="bg-[#050505] text-white selection:bg-[#38BDF8] selection:text-black">
        <SmoothScroll>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <CookieConsent />
        </SmoothScroll>
      </body>
    </html>
  );
}
