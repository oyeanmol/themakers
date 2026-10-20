"use client";

import React from "react";

interface MarqueeProps {
  children: React.ReactNode;
  speedSeconds?: number;
  pauseOnHover?: boolean;
  reverse?: boolean;
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  children,
  speedSeconds = 24,
  pauseOnHover = true,
  reverse = false,
  className = "",
}) => {
  return (
    <div
      className={`relative overflow-hidden w-full max-w-full select-none ${className}`}
      style={
        {
          "--marquee-speed": `${speedSeconds}s`,
        } as React.CSSProperties
      }
    >
      <div
        className={`flex w-max ${
          pauseOnHover
            ? "hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]"
            : ""
        }`}
        style={{
          animation: `marquee var(--marquee-speed) linear infinite ${
            reverse ? "reverse" : "normal"
          }`,
        }}
      >
        {/* Track 1 — Primary interactive elements */}
        <div className="flex items-center shrink-0 gap-6 sm:gap-8 pr-6 sm:pr-8">
          {children}
        </div>
        {/* Track 2 — Duplicate for seamless infinite loop (inert & hidden from accessibility tree) */}
        <div
          className="flex items-center shrink-0 gap-6 sm:gap-8 pr-6 sm:pr-8"
          aria-hidden="true"
          inert={true}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
