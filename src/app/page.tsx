import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { HeroSection } from "@/components/home/HeroSection";
import { HeroWall } from "@/components/home/HeroWall";
import { StatementSection } from "@/components/home/StatementSection";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { SelectedWorks } from "@/components/home/SelectedWorks";
import { ProcessQueueMockup } from "@/components/home/ProcessQueueMockup";
import { ComparisonTable } from "@/components/home/ComparisonTable";
import { SkillsMarquee } from "@/components/home/SkillsMarquee";
import { TestimonialsCarousel } from "@/components/home/TestimonialsCarousel";
import { PricingSection } from "@/components/home/PricingSection";
import { FAQSection } from "@/components/home/FAQSection";
import { BlogCards } from "@/components/home/BlogCards";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Creative + Technology Studio`,
  description: siteConfig.heroDescription,
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      {/* 2. Hero Section */}
      <HeroSection />

      {/* 3. Hero Visual Wall Ticker */}
      <HeroWall />

      {/* 4. Statement Section */}
      <StatementSection />

      {/* 6. Six Numbered Services Grid */}
      <ServicesGrid />

      {/* 7. Selected Works Grid */}
      <SelectedWorks />

      {/* 8. Process Queue Mockup */}
      <ProcessQueueMockup />

      {/* 9. Comparison Table */}
      <ComparisonTable />

      {/* 10. Skills Keyword Marquee */}
      <SkillsMarquee />

      {/* 12. Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* 13. Pricing Section with Billing Toggle */}
      <PricingSection />

      {/* 14. FAQ Accordion */}
      <FAQSection />

      {/* 15. Blog Cards */}
      <BlogCards />

      {/* 16. Final Conversion CTA */}
      <FinalCTA />
    </>
  );
}
