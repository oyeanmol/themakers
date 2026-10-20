"use client";

import React from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#050505] text-white min-h-screen flex items-center justify-center p-6 font-sans antialiased">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-12 h-12 rounded-full bg-red-500/20 text-red-400 mx-auto flex items-center justify-center font-mono font-bold text-lg">
            !
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white">
            Critical System Notice
          </h1>

          <p className="text-sm text-neutral-400 leading-relaxed">
            The studio application encountered a root layout error. You can attempt an immediate recovery below.
          </p>

          {error.digest && (
            <p className="font-mono text-xs text-neutral-500">ID: {error.digest}</p>
          )}

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={() => reset()}
              className="px-6 py-2.5 rounded-full bg-[#38BDF8] text-black font-semibold text-xs hover:bg-[#38BDF8]/90 transition-colors"
            >
              Recover Session
            </button>
            <Link
              href="/"
              className="px-6 py-2.5 rounded-full bg-white/10 text-white font-semibold text-xs hover:bg-white/20 transition-colors"
            >
              Reload Studio
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
