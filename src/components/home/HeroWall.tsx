"use client";

import React from "react";
import Image from "next/image";
import { Marquee } from "@/components/ui/Marquee";
import { worksData } from "@/content/works";

export const HeroWall: React.FC = () => {
  return (
    <section
      aria-label="Interactive Showcase Wall"
      className="py-8 bg-[#050505] border-y border-white/10 overflow-hidden w-full max-w-full select-none"
    >
      <Marquee speedSeconds={25}>
        {worksData.map((item, idx) => (
          <a
            key={idx}
            href={item.externalUrl || `/works/${item.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${item.title} project`}
            className="w-72 sm:w-80 rounded-2xl overflow-hidden shrink-0 group border border-white/10 hover:border-[#38BDF8]/60 hover:-translate-y-1 transition-[border-color,transform] duration-300 block focus-visible:ring-2 focus-visible:ring-[#38BDF8] outline-none bg-neutral-900 shadow-md"
          >
            {/* Visual Panel: Image Only */}
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-900">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 288px, 320px"
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </a>
        ))}
      </Marquee>
    </section>
  );
};
