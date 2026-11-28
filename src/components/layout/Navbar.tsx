"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ServicesMegaMenu } from "./ServicesMegaMenu";
import { WorkDropdown } from "./WorkDropdown";
import { CompanyDropdown } from "./CompanyDropdown";
import { MobileMenu } from "./MobileMenu";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const workDropdownRef = useRef<HTMLDivElement>(null);
  const companyDropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const workHoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const companyHoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Handle page scroll behavior (hide on scroll down > 100px, show on scroll up)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 100 && currentScrollY > lastScrollY && !servicesOpen && !workOpen && !companyOpen) {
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
  }, [lastScrollY, servicesOpen, workOpen, companyOpen]);

  // Click outside to close menus
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
        setWorkOpen(false);
        setCompanyOpen(false);
      }
    };

    if (servicesOpen || workOpen || companyOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [servicesOpen, workOpen, companyOpen]);

  // Mouse hover handlers for Services menu with buffer delay
  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setWorkOpen(false);
    setCompanyOpen(false);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 150);
  };

  // Mouse hover handlers for Work menu with buffer delay
  const handleWorkMouseEnter = () => {
    if (workHoverTimeoutRef.current) {
      clearTimeout(workHoverTimeoutRef.current);
      workHoverTimeoutRef.current = null;
    }
    setServicesOpen(false);
    setCompanyOpen(false);
    setWorkOpen(true);
  };

  const handleWorkMouseLeave = () => {
    workHoverTimeoutRef.current = setTimeout(() => {
      setWorkOpen(false);
    }, 150);
  };

  // Mouse hover handlers for Company menu with buffer delay
  const handleCompanyMouseEnter = () => {
    if (companyHoverTimeoutRef.current) {
      clearTimeout(companyHoverTimeoutRef.current);
      companyHoverTimeoutRef.current = null;
    }
    setServicesOpen(false);
    setWorkOpen(false);
    setCompanyOpen(true);
  };

  const handleCompanyMouseLeave = () => {
    companyHoverTimeoutRef.current = setTimeout(() => {
      setCompanyOpen(false);
    }, 150);
  };

  const closeAllMenus = () => {
    setServicesOpen(false);
    setWorkOpen(false);
    setCompanyOpen(false);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 transform ${
          visible ? "translate-y-0" : "-translate-y-full"
        } ${
          scrolled || servicesOpen || workOpen
            ? "glass-nav py-3.5 border-b border-white/10"
            : "bg-black/90 backdrop-blur-md py-4 border-b border-white/5"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo - Centralized BrandLogo */}
          <Link
            href="/"
            onClick={closeAllMenus}
            className="flex items-center gap-2 group focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-md outline-none"
            aria-label="TheMakers Studio Home"
          >
            <BrandLogo width={144} height={32} priority className="transition-transform duration-300 group-hover:scale-105" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/80">
            {/* Work Dropdown Trigger Container */}
            <div
              ref={workDropdownRef}
              className="relative"
              onMouseEnter={handleWorkMouseEnter}
              onMouseLeave={handleWorkMouseLeave}
            >
              <button
                type="button"
                aria-expanded={workOpen}
                aria-haspopup="menu"
                aria-controls="work-navbar-dropdown"
                onClick={() => {
                  setWorkOpen(!workOpen);
                  setServicesOpen(false);
                }}
                className={`flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg transition-all focus-visible:ring-2 focus-visible:ring-[#38BDF8] outline-none cursor-pointer ${
                  workOpen ? "text-[#38BDF8] bg-white/5" : "hover:text-white"
                }`}
              >
                <span>Work</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    workOpen ? "rotate-180 text-[#38BDF8]" : "opacity-60"
                  }`}
                />
              </button>

              <AnimatePresence>
                {workOpen && (
                  <WorkDropdown
                    isOpen={workOpen}
                    onClose={() => setWorkOpen(false)}
                    onMouseEnter={handleWorkMouseEnter}
                    onMouseLeave={handleWorkMouseLeave}
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Services Dropdown Trigger Container */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                aria-controls="services-mega-menu"
                onClick={() => {
                  setServicesOpen(!servicesOpen);
                  setWorkOpen(false);
                }}
                className={`flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg transition-all focus-visible:ring-2 focus-visible:ring-[#38BDF8] outline-none cursor-pointer ${
                  servicesOpen ? "text-[#38BDF8] bg-white/5" : "hover:text-white"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-[#38BDF8]" : "opacity-60"
                  }`}
                />
              </button>
            </div>

            <Link
              href="/pricing"
              onClick={closeAllMenus}
              className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded px-1"
            >
              Pricing
            </Link>

            <Link
              href="/process"
              onClick={closeAllMenus}
              className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded px-1"
            >
              How We Work
            </Link>

            {/* Company Dropdown Trigger Container */}
            <div
              ref={companyDropdownRef}
              className="relative"
              onMouseEnter={handleCompanyMouseEnter}
              onMouseLeave={handleCompanyMouseLeave}
            >
              <button
                type="button"
                aria-expanded={companyOpen}
                aria-haspopup="menu"
                aria-controls="company-navbar-dropdown"
                onClick={() => {
                  setCompanyOpen(!companyOpen);
                  setServicesOpen(false);
                  setWorkOpen(false);
                }}
                className={`flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg transition-all focus-visible:ring-2 focus-visible:ring-[#38BDF8] outline-none cursor-pointer ${
                  companyOpen ? "text-[#38BDF8] bg-white/5" : "hover:text-white"
                }`}
              >
                <span>Company</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    companyOpen ? "rotate-180 text-[#38BDF8]" : "opacity-60"
                  }`}
                />
              </button>

              <AnimatePresence>
                {companyOpen && (
                  <CompanyDropdown
                    isOpen={companyOpen}
                    onClose={() => setCompanyOpen(false)}
                    onMouseEnter={handleCompanyMouseEnter}
                    onMouseLeave={handleCompanyMouseLeave}
                  />
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <Link
                href="/contact"
                onClick={closeAllMenus}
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
                closeAllMenus();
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
