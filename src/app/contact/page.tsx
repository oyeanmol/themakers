"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/content/site";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Mail,
  Phone,
  Calendar,
  Clock,
  Sparkles,
  MessageSquare,
  ShieldCheck,
  Loader2,
} from "lucide-react";

function ContactPageContent() {
  const searchParams = useSearchParams();
  const initialIntent = searchParams.get("intent");
  const initialPlan = searchParams.get("plan");
  const initialService = searchParams.get("service");

  const [activeTab, setActiveTab] = useState<"brief" | "call">(() => 
    initialIntent === "call" ? "call" : "brief"
  );

  // Project Brief Form State
  const [formData, setFormData] = useState(() => {
    let service = "Web Development";
    let budget = "₹30,000 - ₹50,000";
    let message = "";

    if (initialPlan === "starter") {
      service = "Starter Website";
      budget = "₹10,000 - ₹25,000";
      message = "Hi TheMakers team, I would like to get started with the Starter Website package (₹10,000 / $120).";
    } else if (initialPlan === "business") {
      service = "Business Development";
      budget = "₹30,000 - ₹45,000";
      message = "Hi TheMakers team, I would like to get started with the Business Development package (₹30,000 / $360).";
    } else if (initialPlan === "advanced") {
      service = "Advance Digital Experience";
      budget = "₹50,000 - ₹80,000";
      message = "Hi TheMakers team, I would like to get started with the Advance Digital Experience package (₹50,000 / $600).";
    } else if (initialPlan === "custom") {
      service = "Web Applications & E-Commerce";
      budget = "₹50,000 - ₹1,50,000+";
      message = "Hi TheMakers team, I would like to request a discovery scoping session and custom quote.";
    } else if (initialPlan === "starter-care") {
      service = "Website Care & Retainer";
      budget = "₹5,000 - ₹7,000";
      message = "Hi TheMakers team, I am interested in the Starter Care ongoing maintenance plan (₹5,000/mo or ₹7,000/quarter).";
    } else if (initialPlan === "growth-care") {
      service = "Website Care & Retainer";
      budget = "₹10,000 - ₹15,000";
      message = "Hi TheMakers team, I am interested in the Growth Care ongoing maintenance plan (₹10,000/mo or ₹15,000/quarter).";
    } else if (initialService) {
      service = initialService;
    }

    return {
      name: "",
      email: "",
      company: "",
      service,
      budget,
      message,
    };
  });

  // Discovery Call State
  const [callData, setCallData] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "Web Application Architecture (Next.js)",
    preferredSlot: "Tomorrow Afternoon (2:00 PM – 5:00 PM IST)",
    notes: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [callBookedSlot, setCallBookedSlot] = useState("");

  // Handle Project Brief Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          type: "inquiry",
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(data.errors?.join(", ") || data.message || "Failed to submit brief.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network connection error. Your form details are preserved — please retry.");
    }
  };

  // Handle Discovery Call Booking Submission
  const handleCallSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: callData.name,
          email: callData.email,
          phone: callData.phone,
          service: callData.topic,
          budget: "Discovery Session (Free)",
          message: callData.notes
            ? `Discovery Call Request: ${callData.topic} | Notes: ${callData.notes}`
            : `Discovery Call Request: ${callData.topic}`,
          preferredSlot: callData.preferredSlot,
          type: "discovery-call",
        }),
      });

      const data = await res.json();
      if (data.success) {
        setCallBookedSlot(callData.preferredSlot);
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(data.errors?.join(", ") || data.message || "Failed to schedule intro call.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Your details are preserved — please try again.");
    }
  };

  return (
    <div className="pt-32 pb-24 bg-[#050505] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="PROJECT ONBOARDING & DISCOVERY"
          title="Let's Build Something Exceptional"
          subtitle="Whether you need a full digital platform, an interactive discovery call, or a dedicated sprint team, we respond within 24 hours."
        />

        {/* Dual Onboarding Journey Switcher */}
        <div className="flex justify-center my-8">
          <div
            role="tablist"
            aria-label="Contact options"
            className="inline-flex p-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
          >
            <button
              role="tab"
              aria-selected={activeTab === "brief"}
              onClick={() => {
                setActiveTab("brief");
                setStatus("idle");
              }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "brief"
                  ? "bg-[#38BDF8] text-black shadow-md"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Project Brief</span>
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "call"}
              onClick={() => {
                setActiveTab("call");
                setStatus("idle");
              }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "call"
                  ? "bg-[#38BDF8] text-black shadow-md"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Request 20-Min Intro Call</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 my-8 items-start">
          {/* Left Column: Direct Studio Channels & Guarantees */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-6">
              <h3 className="text-xl font-semibold text-white mb-2">Studio Direct Contact</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                Connect directly with our engineering and design leads. Zero sales representatives or middle layers.
              </p>

              <div className="flex items-start gap-4 text-sm text-white/80 pt-2">
                <div className="p-2.5 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-white/40 uppercase">Email Us</div>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-medium hover:text-[#38BDF8] transition-colors focus-visible:ring-1 focus-visible:ring-[#38BDF8] outline-none rounded"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 text-sm text-white/80">
                <div className="p-2.5 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-white/40 uppercase">Direct Desk & WhatsApp</div>
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:text-[#38BDF8] transition-colors block focus-visible:ring-1 focus-visible:ring-[#38BDF8] outline-none rounded"
                  >
                    {siteConfig.contact.phoneDisplay} <span className="text-[11px] text-emerald-400 font-mono">(WhatsApp Available)</span>
                  </a>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10">
                <div className="text-xs font-mono text-white/40 uppercase mb-2">Verified Social Channels</div>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <a
                    href={siteConfig.socials.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80 hover:text-[#38BDF8] transition-colors"
                  >
                    Instagram ({siteConfig.socials.instagram.username})
                  </a>
                  <a
                    href={siteConfig.socials.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80 hover:text-[#38BDF8] transition-colors"
                  >
                    Facebook ({siteConfig.socials.facebook.username})
                  </a>
                </div>
              </div>
            </div>

            {/* 3-Step Project Onboarding Framework Card */}
            <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#38BDF8] uppercase tracking-wider font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>TheMakers Onboarding Standard</span>
              </div>
              <ul className="space-y-3 text-xs text-white/70">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-white/10 text-white font-mono flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                    1
                  </span>
                  <span><strong>20-Minute Technical Discovery:</strong> Free scoping session with studio founders to map requirements and timeline.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-white/10 text-white font-mono flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                    2
                  </span>
                  <span><strong>Architecture & Milestone Scoping:</strong> Clear technical architecture breakdown, deliverables, and fixed investment model.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-white/10 text-white font-mono flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                    3
                  </span>
                  <span><strong>Sprint Kickoff:</strong> Dedicated engineering lead onboarding and private team channel upon kickoff approval.</span>
                </li>
              </ul>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-white/10 text-xs text-white/60 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <p>Strict Non-Disclosure & Mutual NDA protection applies automatically to all client briefs.</p>
            </div>
          </div>

          {/* Right Column: Active Interactive Panel */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-white/10">
            {status === "success" ? (
              <div className="py-12 text-center space-y-5 animate-in fade-in duration-300">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto" />
                <h3 className="text-2xl font-bold text-white">
                  {activeTab === "call" ? "Intro Call Request Received!" : "Inquiry Received!"}
                </h3>
                <p className="text-sm text-white/70 max-w-md mx-auto leading-relaxed">
                  {activeTab === "call"
                    ? `Thank you for requesting an intro call. We have logged your preferred window (${callBookedSlot}). Our studio team will review the slot and send a calendar invite and meeting link to your email within 1 business day.`
                    : "Thank you for contacting TheMakers Studio. A senior team member will review your brief and reply within 24 hours."}
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-semibold hover:bg-emerald-500/30 transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Ping on WhatsApp</span>
                  </a>

                  <button
                    onClick={() => {
                      setStatus("idle");
                      if (activeTab === "brief") {
                        setFormData({
                          name: "",
                          email: "",
                          company: "",
                          service: "Web Development",
                          budget: "₹50,000 - ₹1,50,000",
                          message: "",
                        });
                      }
                    }}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    {activeTab === "call" ? "Request Another Slot" : "Send Another Message"}
                  </button>
                </div>
              </div>
            ) : activeTab === "call" ? (
              /* TAB 1: 20-Min Discovery Call Interactive Booking */
              <form onSubmit={handleCallSubmit} className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#38BDF8]" />
                    <span>Schedule 20-Minute Intro Call</span>
                  </h3>
                  <p className="text-xs text-white/60">
                    A zero-pressure video call with studio founders to discuss technical feasibility, budget, and scope.
                  </p>
                </div>

                {status === "error" && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Step 1: Meeting Topic Selector */}
                <div>
                  <label htmlFor="call-topic" className="block text-xs font-mono uppercase text-white/60 mb-2">
                    1. Primary Discussion Topic *
                  </label>
                  <select
                    id="call-topic"
                    name="topic"
                    value={callData.topic}
                    onChange={(e) => setCallData({ ...callData, topic: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-white/10 text-white text-sm focus:border-[#38BDF8] focus:outline-none transition-colors"
                  >
                    <option value="Web Application Architecture (Next.js)">Web Application Architecture (Next.js 14)</option>
                    <option value="Mobile App Development (React Native)">Mobile App Development (React Native / Expo)</option>
                    <option value="UI/UX & Design System Modernization">UI/UX & Design System Modernization</option>
                    <option value="SaaS MVP & Product Engineering">SaaS MVP & Product Engineering</option>
                    <option value="AI Workflow & Agent Automation">AI Workflow & Agent Automation</option>
                    <option value="Design & Engineering Monthly Subscription">Design & Engineering Monthly Subscription</option>
                  </select>
                </div>

                {/* Step 2: Preferred Time Window */}
                <div>
                  <label htmlFor="call-slot" className="block text-xs font-mono uppercase text-white/60 mb-2">
                    2. Preferred Meeting Window *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      "Morning (10:00 AM – 1:00 PM IST)",
                      "Afternoon (2:00 PM – 5:00 PM IST)",
                      "Evening (6:00 PM – 9:00 PM IST)",
                    ].map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setCallData({ ...callData, preferredSlot: slot })}
                        className={`p-3 rounded-xl text-xs font-medium text-left border transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                          callData.preferredSlot === slot
                            ? "bg-[#38BDF8]/15 border-[#38BDF8] text-white shadow-sm"
                            : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
                        <span>{slot}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 3: Attendee Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="call-name" className="block text-xs font-mono uppercase text-white/60 mb-2">
                      Your Name *
                    </label>
                    <input
                      id="call-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={callData.name}
                      onChange={(e) => setCallData({ ...callData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-[#38BDF8] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="call-email" className="block text-xs font-mono uppercase text-white/60 mb-2">
                      Work Email *
                    </label>
                    <input
                      id="call-email"
                      name="email"
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={callData.email}
                      onChange={(e) => setCallData({ ...callData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-[#38BDF8] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="call-phone" className="block text-xs font-mono uppercase text-white/60 mb-2">
                    Phone / WhatsApp Number (For Google Meet Link)
                  </label>
                  <input
                    id="call-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 80003 48124 (Optional)"
                    value={callData.phone}
                    onChange={(e) => setCallData({ ...callData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-[#38BDF8] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="call-notes" className="block text-xs font-mono uppercase text-white/60 mb-2">
                    Brief Notes on What You&apos;re Building
                  </label>
                  <textarea
                    id="call-notes"
                    name="notes"
                    rows={2}
                    placeholder="Link to current site, Figma mockups, or brief concept notes..."
                    value={callData.notes}
                    onChange={(e) => setCallData({ ...callData, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-[#38BDF8] focus:outline-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full py-4 rounded-full bg-[#38BDF8] text-black font-semibold text-sm hover:bg-[#38BDF8]/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-lg"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      <span>Request 20-Min Intro Call</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* TAB 2: Full Project Brief / RFP Submission */
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                    <Send className="w-5 h-5 text-[#38BDF8]" />
                    <span>Submit Project Brief / RFP</span>
                  </h3>
                  <p className="text-xs text-white/60">
                    Provide your requirements and we will review architecture, timeline, and deliverables within 24 hours.
                  </p>
                </div>

                {status === "error" && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono uppercase text-white/60 mb-2">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-[#38BDF8] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono uppercase text-white/60 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-[#38BDF8] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-mono uppercase text-white/60 mb-2">
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      placeholder="Acme Corp (Optional)"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-[#38BDF8] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-mono uppercase text-white/60 mb-2">
                      Service Interest *
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-white/10 text-white text-sm focus:border-[#38BDF8] focus:outline-none transition-colors"
                    >
                      <option value="Starter Website">Starter Website (₹10,000 / $120)</option>
                      <option value="Business Development">Business Development (₹30,000 / $360)</option>
                      <option value="Advance Digital Experience">Advance Digital Experience (₹50,000 / $600)</option>
                      <option value="Web Applications & E-Commerce">Web Applications & E-Commerce</option>
                      <option value="UI/UX Design">UI/UX Design & Prototyping</option>
                      <option value="Mobile App Development">Mobile App Development</option>
                      <option value="AI & Workflow Automation">AI & Workflow Automation</option>
                      <option value="Brand Identity">Brand Identity System</option>
                      <option value="Website Care & Retainer">Website Care & Retainer Plan</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-budget" className="block text-xs font-mono uppercase text-white/60 mb-2">
                    Estimated Budget Range *
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-white/10 text-white text-sm focus:border-[#38BDF8] focus:outline-none transition-colors"
                  >
                    <option value="₹10,000 - ₹25,000">₹10,000 - ₹25,000 (Starter One-Page Website)</option>
                    <option value="₹30,000 - ₹45,000">₹30,000 - ₹45,000 (Business Development)</option>
                    <option value="₹50,000 - ₹80,000">₹50,000 - ₹80,000 (Advance Digital Experience)</option>
                    <option value="₹50,000 - ₹1,50,000+">₹50,000 - ₹1,50,000+ (Web App / E-Commerce)</option>
                    <option value="₹5,000 - ₹15,000">₹5,000 - ₹15,000 (Care & Retainer Plan)</option>
                    <option value="Custom Scope / Enterprise">Custom Scope / Enterprise Discovery</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono uppercase text-white/60 mb-2">
                    Project Message / Details *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us about your project goals, timelines, or links to existing designs..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-[#38BDF8] focus:outline-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full py-4 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-lg"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Project Brief</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050505] pt-32 pb-24 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-[#38BDF8] animate-spin" />
        </div>
      }
    >
      <ContactPageContent />
    </Suspense>
  );
}
