import React from "react";

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = "" }) => {
  return (
    <div
      role="status"
      aria-label="Loading content"
      aria-busy="true"
      className={`animate-pulse rounded-lg bg-white/5 border border-white/5 ${className}`}
    />
  );
};

export const CardSkeleton: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div
      role="status"
      aria-label="Loading card"
      aria-busy="true"
      className={`glass-panel p-6 rounded-2xl border border-white/10 space-y-4 animate-pulse ${className}`}
    >
      <div className="h-44 w-full rounded-xl bg-white/5" />
      <div className="flex items-center justify-between pt-2">
        <div className="h-4 w-1/3 rounded bg-white/10" />
        <div className="h-3 w-16 rounded bg-white/5" />
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-white/5" />
        <div className="h-3 w-4/5 rounded bg-white/5" />
      </div>
    </div>
  );
};

export const DetailSkeleton: React.FC = () => {
  return (
    <div
      role="status"
      aria-label="Loading page details"
      aria-busy="true"
      className="pt-32 pb-24 bg-[#050505] min-h-screen animate-pulse"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back Link Skeleton */}
        <div className="h-4 w-32 rounded bg-white/10" />

        {/* Badges Skeleton */}
        <div className="flex items-center gap-3">
          <div className="h-6 w-24 rounded-full bg-[#38BDF8]/20" />
          <div className="h-6 w-40 rounded-full bg-white/10" />
        </div>

        {/* Title Skeleton */}
        <div className="space-y-3">
          <div className="h-12 w-3/4 rounded-xl bg-white/15" />
          <div className="h-6 w-1/2 rounded-lg bg-white/10" />
        </div>

        {/* Mockup / Image Skeleton */}
        <div className="w-full h-80 sm:h-96 rounded-2xl bg-white/5 border border-white/10" />

        {/* Prose Paragraphs Skeleton */}
        <div className="space-y-4 pt-4">
          <div className="h-4 w-full rounded bg-white/5" />
          <div className="h-4 w-11/12 rounded bg-white/5" />
          <div className="h-4 w-4/5 rounded bg-white/5" />
          <div className="h-4 w-3/4 rounded bg-white/5" />
        </div>
      </div>
    </div>
  );
};
