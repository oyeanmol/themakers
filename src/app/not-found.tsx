import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, Briefcase, Sparkles, Mail } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-xl w-full text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20 text-xs font-mono uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
          Error 404 — Route Not Located
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">
          Lost in the <span className="text-[#38BDF8]">Canvas?</span>
        </h1>

        <p className="text-sm sm:text-base text-white/70 max-w-md mx-auto leading-relaxed">
          The requested page could not be found. It may have been moved, renamed, or is currently in development.
        </p>

        <div className="glass-panel p-6 rounded-2xl border border-white/10 text-left space-y-4">
          <div className="text-xs font-mono text-white/50 uppercase tracking-wider">
            Helpful Studio Pathways:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-medium transition-all group border border-white/5"
            >
              <Home className="w-4 h-4 text-[#38BDF8] group-hover:scale-110 transition-transform" />
              <span>Homepage Overview</span>
            </Link>
            <Link
              href="/works"
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-medium transition-all group border border-white/5"
            >
              <Briefcase className="w-4 h-4 text-[#38BDF8] group-hover:scale-110 transition-transform" />
              <span>Featured Works</span>
            </Link>
            <Link
              href="/services"
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-medium transition-all group border border-white/5"
            >
              <Sparkles className="w-4 h-4 text-[#38BDF8] group-hover:scale-110 transition-transform" />
              <span>Our Capabilities</span>
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-medium transition-all group border border-white/5"
            >
              <Mail className="w-4 h-4 text-[#38BDF8] group-hover:scale-110 transition-transform" />
              <span>Contact Team</span>
            </Link>
          </div>
        </div>

        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors shadow-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
