"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

export const CookieConsent: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("themakers_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("themakers_cookie_consent", "accepted");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 sm:bottom-6 inset-x-0 sm:inset-x-auto sm:right-6 z-50 w-full sm:max-w-md sm:w-[calc(100%-3rem)] glass-panel p-3.5 sm:p-5 rounded-none sm:rounded-2xl shadow-2xl border-t sm:border border-white/15 animate-fade-in text-xs text-white/80 backdrop-blur-2xl">
      <div className="flex items-start justify-between gap-3 mb-2 sm:mb-3">
        <div className="flex items-center gap-2 font-semibold text-white text-xs sm:text-sm">
          <Cookie className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span>Cookie & Privacy Preferences</span>
        </div>
        <button
          onClick={() => setShow(false)}
          aria-label="Close banner"
          className="text-white/50 hover:text-white transition-colors p-1 min-w-[28px] min-h-[28px] flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="mb-3 leading-relaxed text-[11px] sm:text-xs text-white/70">
        We use essential analytics to optimize site performance. Learn more in our{" "}
        <Link href="/legal/cookie-policy" className="underline text-white hover:text-[#38BDF8]">
          Cookie Policy
        </Link>.
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={acceptCookies}
          className="flex-1 sm:flex-initial px-4 py-2 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors min-h-[36px] flex items-center justify-center"
        >
          Accept All
        </button>
        <button
          onClick={() => setShow(false)}
          className="flex-1 sm:flex-initial px-4 py-2 rounded-full bg-white/5 text-white font-medium text-xs hover:bg-white/10 transition-colors border border-white/10 min-h-[36px] flex items-center justify-center"
        >
          Essential Only
        </button>
      </div>
    </div>
  );
};
