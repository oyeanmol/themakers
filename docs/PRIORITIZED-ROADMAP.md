# THEMAKERS STUDIO — PRIORITIZED IMPLEMENTATION ROADMAP
**Document ID:** `DOC-ROADMAP-001`  
**Milestone:** Phase 3 Closed & Phase 4 Scope Alignment  
**Authors:** Senior UI/UX Designer, Lead Full-Stack Engineer & Quality Lead  
**Status:** Authoritative Implementation Blueprint (Pending Owner Confirmation on Pre-Flight Items)  
**Date:** October 17, 2026

---

## 1. Roadmap Architecture & Phase Progression

```
PHASE 1: CRITICAL REMEDIATION ..................................... [100% COMPLETE & VERIFIED]
├── UI-01: Markdown Rendering on Works & Blog .................... [VERIFIED]
├── A11Y-01: Contact Form Programmatic Labeling .................. [VERIFIED]
├── RESP-01: 375px Compact Mobile Horizontal Overflow ............ [VERIFIED]
├── A11Y-02: WCAG 2.2 AA Contrast Compliance ..................... [VERIFIED]
├── UX-07: Mobile Cookie Banner Compression to 150px ............. [VERIFIED]
└── RESP-02: 44px Minimum Mobile Touch Targets ................... [VERIFIED]

PHASE 2: BUSINESS STRATEGY & BRAND FOUNDATION ..................... [100% COMPLETE]
├── Commercial Strategy & Market Positioning (docs/business-strategy.md)
├── Brand Design System & Token Architecture (docs/brand-guidelines.md)
├── 7 Authoritative Strategic Decision Records (docs/DECISIONS.md)
└── Implementation Backlog Prioritization (qa/ui-ux-audit/prioritized-backlog.md)

PHASE 3: POSITIONING & BRAND IMPLEMENTATION ....................... [100% COMPLETE & VERIFIED]*
├── WP-01: Hero Section Copy & Positioning Alignment ............. [VERIFIED]
├── WP-02: Hero Right-Column Velocity & Showcase Repositioning ... [VERIFIED]
├── WP-03: Portfolio Taxonomy Governance & Badge Modernization ... [VERIFIED]
├── WP-04: Section Rhythm Harmonization & Dark Statement Inversion [VERIFIED]
└── WP-05: Vector Asset Polish (Official Dribbble SVG) ........... [VERIFIED]
* Note: Business classifications (Commissioned vs Speculative) are implemented with transparent safeguards
  and explicitly cataloged on the Owner Approval Checklist pending final confirmation.

PHASE 4: CONVERSION ARCHITECTURE & TECHNICAL FOUNDATION ........... [READY FOR SCOPE APPROVAL]
├── WP-06: Dual-Journey Contact Interface (Cal.com/Calendly + Form) [UX-02 / Rank 05]
├── WP-07: Global Layout Container & Margin Standardization ...... [UI-04 / Rank 11]
├── WP-08: Next.js 16 Dynamic Route & Prerendering Optimization ... [TECH-01 / Rank 13]
└── WP-09: Contact API Route Hardening & Secure Webhook Dispatch .. [Security / Conversion]

PHASE 5: SCALE, SEO EXPANSION & LAUNCH READINESS ................. [FUTURE MILESTONE]
├── WP-10: Service Deep-Dive Landing Pages (/services/*)
├── WP-11: Structured Data (Schema.org), OpenGraph & Technical SEO
└── WP-12: Core Web Vitals 95+ Hardening & Pre-Launch Production Gate
```

---

## 2. Phase 3 Closure Summary & Scope of Verification

### 2.1 Implemented & Tested Work Packages

| Work Package | Target Files | Implemented Scope | Automated Test Evidence |
| :--- | :--- | :--- | :---: |
| **WP-01: Hero Messaging** | [`src/components/home/HeroSection.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/components/home/HeroSection.tsx)<br>[`src/content/site.ts`](file:///c:/Downloads/TheMakers/themakers-site/src/content/site.ts) | • Eyebrow: `FOUNDER-LED CREATIVE & TECHNOLOGY PARTNER`<br>• H1: `Design & engineering partner for ambitious AI, SaaS, and web platforms.`<br>• Subtext: Explicit Next.js, React Native, SaaS, and Brand identity capabilities.<br>• Typography: Line break and trailing space tuned for zero widow on desktop and no `forambitious` defect on mobile. | **PASS** |
| **WP-02: Hero Right Cards** | [`src/components/home/HeroSection.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/components/home/HeroSection.tsx) | • Top card: `STUDIO ACCESS — Design & Dev Velocity` with animated shader.<br>• Bottom card: Replaced unverified $3.2M claim with authentic **Anek Saree Storefront** (`STUDIO SPECULATIVE BUILD`), correctly matching the saree asset `/media/owner-hero-concept.png`. | **PASS** |
| **WP-03: Portfolio Governance** | [`src/components/ui/PlaceholderBadge.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/components/ui/PlaceholderBadge.tsx)<br>[`src/components/visuals/CodedProjectMockup.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/components/visuals/CodedProjectMockup.tsx)<br>[`src/app/works/[slug]/page.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/app/works/[slug]/page.tsx) | • Retired generic `SAMPLE` labels from portfolio.<br>• Assigned `COMMISSIONED CLIENT WORK` to *The Pawfee House*.<br>• Assigned `STUDIO SPECULATIVE BUILD` to *Anek Saree*, *Zaeh Jewellery*, *Urbané Clothing*, and *Flowdesk AI*.<br>• Removed header collision between badges and categories on 3-column cards. | **PASS** |
| **WP-04: Section Rhythm** | [`src/components/home/StatementSection.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/components/home/StatementSection.tsx)<br>[`src/components/home/PricingSection.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/components/home/PricingSection.tsx)<br>[`src/components/home/TestimonialsCarousel.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/components/home/TestimonialsCarousel.tsx) | • Updated statement copy to *"Think of us as your senior design & engineering team, without the noise."*<br>• Inverted statement section to deep black with subtle borders (`border-white/10`).<br>• Restored `<PlaceholderBadge label="SAMPLE TESTIMONIAL" />` on all 6 placeholder testimonials.<br>• Added `<PlaceholderBadge label="INDICATIVE RATE" />` on pricing tier cards. | **PASS** |
| **WP-05: Vector Asset Polish** | [`src/components/home/HeroSection.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/components/home/HeroSection.tsx) | • Replaced OS basketball emoji (`🏀`) with the official, pixel-perfect Dribbble vector SVG icon. | **PASS** |

### 2.2 Scope Boundaries of Phase 3 Verification

To maintain complete rigor and transparency, the scope of automated and visual verification conducted in Phase 3 is defined as follows:
- **Routes Audited & Tested:** `/` (Home), `/works` (Portfolio Index), `/works/the-pawfee-house` (Client Case Study), `/works/anek-saree` (Speculative Case Study), `/pricing` (Pricing Index), and `/contact` (Contact Journey).
- **Viewports Audited:** Compact Mobile (375×812 — iPhone SE), Standard Mobile (390×844 — iPhone 14/15), and Standard Desktop (1440×900).
- **Not Tested in Phase 3:** Secondary service landing pages (`/services/[slug]`), legal subpages (`/legal/*`), and interactive calendar flows (which belong to Phase 4).

---

## 3. Owner Approval Checklist

Before implementing Phase 4, the following business, classification, and content decisions require explicit owner confirmation:

- [ ] **1. Commissioned Client Classification:**
  - *Current State:* *The Pawfee House* is badged as `COMMISSIONED CLIENT WORK` (`isPlaceholder: false`).
  - *Decision Required:* Confirm whether *The Pawfee House* is an approved, authentic commissioned client engagement with permission to feature in marketing.
- [ ] **2. Speculative Prototype Classification:**
  - *Current State:* *Anek Saree*, *Zaeh Jewellery*, *Urbané Clothing*, and *Flowdesk AI* are badged as `STUDIO SPECULATIVE BUILD`.
  - *Decision Required:* Confirm that these 4 projects are self-initiated studio concept explorations, or specify if any are real client engagements.
- [ ] **3. Customer Testimonial Treatment:**
  - *Current State:* All 6 testimonials in `src/content/testimonials.ts` are marked with `SAMPLE TESTIMONIAL` badges.
  - *Decision Required:* Confirm whether to:
    - **Option A (Recommended for pre-launch):** Retain testimonials with visible `SAMPLE TESTIMONIAL` badges.
    - **Option B (Strict honesty):** Temporarily hide the Testimonials section from `/` until 3–5 real, approved client testimonials are collected.
- [ ] **4. Pricing Presentation Transparency:**
  - *Current State:* Pricing plans display an `INDICATIVE RATE` badge next to monthly/quarterly INR pricing.
  - *Decision Required:* Confirm whether pricing should remain publicly visible as indicative commercial benchmark tiers, or be switched to a pure "Custom Scope on Request" model.

---

## 4. Phase 4 Work Packages, Dependencies & Acceptance Criteria

### Work Package 4.1: Dual-Journey Contact & Discovery Engine (`UX-02` / Backlog Rank 05)
- **Priority:** High | **Category:** Conversion Friction & Journey Completion
- **Dependencies:** Owner decision on calendar scheduling tool provider (Cal.com vs. Calendly).
- **Files Affected:** [`src/app/contact/page.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/app/contact/page.tsx), `src/components/contact/CalendarEmbed.tsx` (new)
- **Scope:**
  1. Introduce a prominent dual-tab selector at the top of the contact container:
     - **Tab 1: "Schedule Intro Call" (Default for High-Intent Founders):** Responsive inline calendar embed (Cal.com or Calendly) allowing visitors to pick a 20-minute scoping slot directly on the page.
     - **Tab 2: "Submit Project Brief" (For Async / RFP Inquiries):** The existing, verified 6-field inquiry form with full Zod validation and accessibility labels.
  2. Preserve all existing programmatic labels (`id`, `name`, `htmlFor`), keyboard focus states, and API submission handlers.
- **Measurable Acceptance Criteria:**
  - Calendar widget loads asynchronously without blocking DOMContentLoaded or degrading PageSpeed.
  - Switching tabs maintains zero layout shift (CLS < 0.05).
  - Both pathways (booking an intro call vs. submitting an async brief) complete end-to-end with zero console errors.

---

### Work Package 4.2: Global Layout Container & Margin Standardization (`UI-04` / Backlog Rank 11)
- **Priority:** Medium | **Category:** Visual Consistency & Design System
- **Dependencies:** Phase 3 section rhythm.
- **Files Affected:** [`src/app/globals.css`](file:///c:/Downloads/TheMakers/themakers-site/src/app/globals.css), all top-level page containers and section wrappers.
- **Scope:**
  1. Define unified design tokens in `globals.css`:
     - `--container-prose: 768px` (Editorial, legal, and single-column case study narratives).
     - `--container-wide: 1280px` (Standard marketing sections: services, FAQ, pricing, process).
     - `--container-display: 1400px` (Hero stage, portfolio showcases, and bento galleries).
  2. Replace arbitrary manual classes (`max-w-3xl`, `max-w-4xl`, `max-w-5xl`, `max-w-7xl`) across components with semantic container utilities (`container-prose`, `container-wide`, `container-display`).
- **Measurable Acceptance Criteria:**
  - Consistent desktop horizontal gutters (measured at 1440px) across `/`, `/about`, `/services`, `/works`, `/pricing`, and `/contact`.
  - Zero horizontal overflow on 375px mobile viewports (`scrollWidth === winWidth === 375px`).

---

### Work Package 4.3: Next.js 16 Dynamic Route & Prerendering Optimization (`TECH-01` / Backlog Rank 13)
- **Priority:** Medium | **Category:** Technical Hygiene & Performance
- **Dependencies:** None.
- **Files Affected:** [`src/app/works/[slug]/page.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/app/works/[slug]/page.tsx), [`src/app/blog/[slug]/page.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/app/blog/[slug]/page.tsx), [`src/app/services/[slug]/page.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/app/services/[slug]/page.tsx)
- **Scope:**
  1. Implement explicit static generation via `generateStaticParams()` for all slugs defined in `worksData`, `blogData`, and `servicesData`.
  2. Wrap dynamic page components in `<Suspense fallback={<DetailSkeleton />}>` to ensure clean streaming and compliance with Next.js 16 Partial Prerendering (PPR).
- **Measurable Acceptance Criteria:**
  - `npm run build` generates all static routes with static icons (`○` or `●`) with zero unhandled dynamic parameter warnings.
  - Zero hydration errors or server-client mismatch warnings in browser devtools.

---

### Work Package 4.4: Contact API Route Hardening & Secure Webhook Dispatch
- **Priority:** Medium | **Category:** Security & Reliability
- **Dependencies:** Owner decision on email dispatch provider (Resend, SendGrid, or Slack webhook).
- **Files Affected:** [`src/app/api/contact/route.ts`](file:///c:/Downloads/TheMakers/themakers-site/src/app/api/contact/route.ts)
- **Scope:**
  1. Implement server-side rate limiting (in-memory token bucket or edge KV) to protect `/api/contact` from automated spam.
  2. Configure production email/webhook dispatch using environment variables (`RESEND_API_KEY` or `DISPATCH_WEBHOOK_URL`) with graceful fallback when environment variables are not configured in local development.
- **Measurable Acceptance Criteria:**
  - Invalid submissions receive structured 400 Bad Request responses with field-specific error messages.
  - Submissions exceeding 5 requests per minute from a single IP return 429 Too Many Requests.
  - Valid submissions return 200 OK and trigger notification dispatch without blocking the client response.

---

## 5. Phase 5 Overview: Launch Readiness, SEO & Scale

For complete clarity and to ensure no deferred backlog items are dropped, the remaining items are structured into Phase 5:

1. **WP-10: Service Flagship Deep-Dive Landing Pages:**
   - Dedicated architectures for `/services/web-development`, `/services/mobile-app-development`, `/services/ui-ux-design`, `/services/saas-development`, `/services/ai-automation`, and `/services/brand-identity`.
2. **WP-11: Technical SEO & OpenGraph Generation:**
   - Structured JSON-LD schema (`Organization`, `WebSite`, `CreativeWork`, `Service`).
   - Dynamic SVG-based OpenGraph preview cards for social sharing.
3. **WP-12: Core Web Vitals & Production Gate:**
   - Pre-release automated Lighthouse audit enforcing 95+ scores on Performance, Accessibility, Best Practices, and SEO.

---

## 6. Pre-Implementation Decision Matrix for the Owner

The following 3 items must be decided by you prior to writing code for Phase 4:

1. **Calendar Booking Provider:** Do you prefer **Cal.com** (open-source / white-label embed) or **Calendly** for the intro call scheduling widget?
2. **Lead Notification Endpoint:** Where should brief submissions be routed (e.g., specific founder email via Resend, or a private Discord/Slack webhook)?
3. **Testimonial Display Mode:** Keep placeholder testimonials with `SAMPLE TESTIMONIAL` badges, or unmount the section until authentic client reviews are supplied?
