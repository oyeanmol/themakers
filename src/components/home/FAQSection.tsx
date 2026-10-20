"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AccordionItem } from "@/components/ui/Accordion";
import { faqData } from "@/content/faq";
import { Reveal } from "@/components/ui/Reveal";

export const FAQSection: React.FC = () => {
  // Allow multi-open accordion or single active open item
  const [openItems, setOpenItems] = useState<string[]>(["faq-1", "faq-3"]);

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-24 md:py-32 bg-[#050505] border-b border-white/10" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          title="Everything You Need to Know"
          subtitle="Clear answers regarding our processes, technology stack, source code ownership, and payment terms."
          centered
        />

        <Reveal className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 divide-y divide-white/10">
          {faqData.map((item) => (
            <AccordionItem
              key={item.id}
              id={item.id}
              title={item.question}
              content={item.answer}
              isOpen={openItems.includes(item.id)}
              onToggle={() => toggleItem(item.id)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
};
