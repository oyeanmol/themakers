"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log sanitized error information for diagnostics
    console.error("Application error boundary caught:", error.message, error.digest);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-lg w-full text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-mono uppercase tracking-wider">
          <AlertTriangle className="w-3.5 h-3.5" />
          System Resilience Boundary
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Something went <span className="text-[#38BDF8]">unexpected.</span>
        </h1>

        <p className="text-sm text-white/70 max-w-md mx-auto leading-relaxed">
          An error occurred while rendering this interface. Our system caught it gracefully so you can retry the operation or return to the main portal.
        </p>

        {error.digest && (
          <div className="font-mono text-[11px] text-white/40 bg-white/5 py-1.5 px-3 rounded-lg inline-block">
            Reference ID: {error.digest}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#38BDF8] text-black font-semibold text-xs hover:bg-[#38BDF8]/90 transition-colors shadow-lg cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-semibold text-xs hover:bg-white/20 transition-colors border border-white/10"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
