"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { ServicesMegaMenu } from "./ServicesMegaMenu";
import { MobileMenu } from "./MobileMenu";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Handle page scroll behavior (hide on scroll down > 100px, show on scroll up)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 100 && currentScrollY > lastScrollY && !servicesOpen) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      if (currentScrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, servicesOpen]);

  // Click outside to close services mega menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };

    if (servicesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [servicesOpen]);

  // Mouse hover handlers with buffer delay to prevent flickering
  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 150);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 transform ${
          visible ? "translate-y-0" : "-translate-y-full"
        } ${
          scrolled || servicesOpen
            ? "glass-nav py-3.5 border-b border-white/10"
            : "bg-black/90 backdrop-blur-md py-4 border-b border-white/5"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo - White SVG logo on dark header */}
          <Link
            href="/"
            onClick={() => setServicesOpen(false)}
            className="flex items-center gap-2 group focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-md outline-none"
          >
            <div className="relative w-36 h-8">
              <Image
                src="/brand/logo-light.svg"
                alt="TheMakers Studio"
                fill
                priority
                className="object-contain object-left transition-all duration-300 group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/80">
            <Link
              href="/works"
              onClick={() => setServicesOpen(false)}
              className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded px-1"
            >
              Works
            </Link>

            {/* Services Dropdown Trigger Container */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-mega-menu"
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center gap-1.5 py-1.5 px-2 hover:text-white transition-all focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded outline-none"
              >
                <span className={servicesOpen ? "text-[#38BDF8]" : ""}>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-[#38BDF8]" : "opacity-60"
                  }`}
                />
              </button>
            </div>

            <Link
              href="/pricing"
              onClick={() => setServicesOpen(false)}
              className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded px-1 inline-flex items-center gap-1.5"
            >
              <span>Design Subscription</span>
              <span className="text-[10px] font-mono uppercase bg-[#00E5FF]/20 text-[#00E5FF] px-1.5 py-0.5 rounded font-bold">
                NEW
              </span>
            </Link>

            <Link
              href="/process"
              onClick={() => setServicesOpen(false)}
              className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded px-1"
            >
              Process
            </Link>

            <Link
              href="/about"
              onClick={() => setServicesOpen(false)}
              className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded px-1"
            >
              Company
            </Link>
          </nav>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <Link
                href="/contact"
                onClick={() => setServicesOpen(false)}
                className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#F3F3F1] hover:bg-white text-black text-sm font-semibold transition-all group shadow-sm"
              >
                <div className="w-7 h-7 rounded-full bg-black flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
                <span>Let&apos;s Talk</span>
              </Link>
            </div>

            {/* Mobile / Tablet Hamburger Toggle */}
            <button
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                setServicesOpen(false);
              }}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2.5 rounded-full border transition-all focus-visible:ring-2 focus-visible:ring-[#38BDF8] outline-none bg-white/5 border-white/10 text-white hover:bg-white/10"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Services Mega Menu Attached Full-Width Below Navbar */}
        <AnimatePresence>
          {servicesOpen && (
            <ServicesMegaMenu
              isOpen={servicesOpen}
              onClose={() => setServicesOpen(false)}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            />
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Dropdown */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
};
