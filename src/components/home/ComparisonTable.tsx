"use client";

import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { comparisonData } from "@/content/comparison";
import { Reveal } from "@/components/ui/Reveal";

export const ComparisonTable: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-[#050505] border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <SectionHeader
          eyebrow="TRANSPARENT EVALUATION"
          title="Why Work With TheMakers?"
          subtitle="An honest comparison of execution models. Pick what best suits your team size and timeline."
          centered
        />

        <Reveal className="w-full max-w-full">
          <div className="w-full max-w-full overflow-x-auto pb-4" style={{ maxWidth: "100%", overflowX: "auto" }}>
            <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-white/10 text-xs font-mono uppercase text-white/50">
                <th className="py-4 px-4 font-normal">Feature / Dimension</th>
                <th className="py-4 px-4 font-semibold text-[#38BDF8] bg-[#38BDF8]/5 rounded-t-xl">
                  TheMakers Studio
                </th>
                <th className="py-4 px-4 font-normal">Freelancer</th>
                <th className="py-4 px-4 font-normal">Traditional Agency</th>
                <th className="py-4 px-4 font-normal">In-House Hire</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-sm">
              {comparisonData.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-medium text-white">{row.feature}</td>
                  <td className="py-4 px-4 font-semibold text-white bg-[#38BDF8]/5 border-x border-[#38BDF8]/20">
                    <span className="text-[#38BDF8]">✓ </span>
                    {row.theMakers}
                  </td>
                  <td className="py-4 px-4 text-white/60">{row.freelancer}</td>
                  <td className="py-4 px-4 text-white/60">{row.traditionalAgency}</td>
                  <td className="py-4 px-4 text-white/60">{row.inHouseHire}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      </div>
    </section>
  );
};
