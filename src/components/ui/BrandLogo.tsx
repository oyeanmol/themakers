"use client";

import React from "react";
import Image from "next/image";
import { siteConfig } from "@/content/site";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = "light",
  className = "",
  width = 148,
  height,
  priority = false,
}) => {
  const computedHeight = height || Math.round(width / 5.936);
  const logoSrc =
    variant === "dark"
      ? siteConfig.branding.logoDark
      : siteConfig.branding.logoLight;

  return (
    <div
      className={`relative inline-flex items-center select-none ${className}`}
      style={{ width: `${width}px`, height: `${computedHeight}px` }}
    >
      <Image
        src={logoSrc}
        alt={`${siteConfig.name} Studio Logo`}
        fill
        sizes={`${width}px`}
        priority={priority}
        className="object-contain object-left"
      />
    </div>
  );
};
