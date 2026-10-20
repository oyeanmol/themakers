"use client";

import React from "react";
import { Sparkles, CheckCircle2 } from "lucide-react";

export type ProjectTaxonomy = "commissioned" | "speculative" | "editorial" | "custom";

export interface PlaceholderBadgeProps {
  show?: boolean;
  variant?: ProjectTaxonomy;
  label?: string;
  className?: string;
}

export const PlaceholderBadge: React.FC<PlaceholderBadgeProps> = ({
  show = true,
  variant,
  label,
  className = "",
}) => {
  if (!show) return null;

  // Determine variant from label or explicit prop
  const activeVariant: ProjectTaxonomy =
    variant ||
    (label?.toLowerCase().includes("client") || label?.toLowerCase().includes("commissioned")
      ? "commissioned"
      : label?.toLowerCase().includes("speculative") || label?.toLowerCase().includes("sample")
      ? "speculative"
      : "custom");

  let displayText = label;
  let styleClasses = "";
  let Icon = Sparkles;

  if (activeVariant === "commissioned") {
    displayText = displayText && displayText !== "SAMPLE" && displayText !== "SAMPLE PROJECT" 
      ? displayText 
      : "COMMISSIONED CLIENT WORK";
    styleClasses = "bg-emerald-500/10 text-emerald-300 border-emerald-500/25";
    Icon = CheckCircle2;
  } else if (activeVariant === "speculative") {
    displayText = displayText && displayText !== "SAMPLE" && displayText !== "SAMPLE PROJECT" 
      ? displayText 
      : "STUDIO SPECULATIVE BUILD";
    styleClasses = "bg-sky-500/10 text-sky-300 border-sky-500/25";
    Icon = Sparkles;
  } else {
    displayText = displayText || "STUDIO CONCEPT";
    styleClasses = "bg-white/10 text-neutral-300 border-white/15";
    Icon = Sparkles;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono font-medium border uppercase tracking-wider select-none shrink-0 ${styleClasses} ${className}`}
    >
      <Icon className="w-2.5 h-2.5 shrink-0 opacity-80" />
      <span>{displayText}</span>
    </span>
  );
};
