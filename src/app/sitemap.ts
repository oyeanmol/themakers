import { MetadataRoute } from "next";
import { servicesData } from "@/content/services";
import { worksData } from "@/content/works";
import { blogData } from "@/content/blog";
import { siteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.websiteUrl;

  const staticRoutes = [
    "",
    "/services",
    "/works",
    "/showcase",
    "/process",
    "/pricing",
    "/about",
    "/deck",
    "/faq",
    "/blog",
    "/contact",
    "/legal/terms",
    "/legal/privacy",
    "/legal/refund-cancellation",
    "/legal/service-agreement",
    "/legal/cookie-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = servicesData.map((svc) => ({
    url: `${baseUrl}/services/${svc.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const workRoutes = worksData.map((w) => ({
    url: `${baseUrl}/works/${w.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = blogData.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...workRoutes, ...blogRoutes];
}
