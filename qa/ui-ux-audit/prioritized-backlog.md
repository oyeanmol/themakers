# THEMAKERS STUDIO — PRIORITIZED REMEDIATION BACKLOG
## Ranked Implementation Plan for Engineering & Design

This backlog is prioritized strictly according to user impact, conversion velocity, business risk, and technical effort, adhering to the standard hierarchy:
1. **Broken or inaccessible critical journeys**
2. **Mobile usability and responsive defects**
3. **Unclear positioning and value proposition**
4. **Conversion friction and weak trust signals**
5. **Accessibility problems**
6. **Visual inconsistencies**
7. **Cosmetic refinements**

---

### Priority Backlog Matrix

| Rank | Issue ID | Summary | Category | Severity | Status | Expected Impact |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| **01** | `UI-01` / `UX-03` | Render case study and blog content through formatted Markdown parser | Broken Journey / Content | **High** | ✅ **VERIFIED FIXED (Phase 1)** | Eliminates broken plain-text `#` and `-` formatting; restores case study credibility. |
| **02** | `A11Y-01` | Add matching `id`, `name`, and `htmlFor` attributes to Contact Form | Critical Accessibility | **High** | ✅ **VERIFIED FIXED (Phase 1)** | Resolves WCAG 1.3.1 / 4.1.2 violations; enables screen readers and browser autofill. |
| **03** | `RESP-01` | Fix 375px compact mobile horizontal overflow on Pricing Toggle & Marquee | Mobile Usability | **High** | ✅ **VERIFIED FIXED (Phase 1)** | Eliminates page horizontal jitter and pinch-zoom trigger on compact phones (iPhone SE). |
| **04** | `UX-01` | Align Hero headline/copy to represent both Creative + Tech (Mobile, SaaS, AI) | Value Proposition | **High** | ✅ **VERIFIED FIXED (Phase 3)** | Prevents high-value development and engineering leads from bouncing on the hero. |
| **05** | `UX-02` | Add direct calendar scheduling integration (Cal.com / Calendly) on `/contact` | Conversion Friction | **Medium-High**| ⏳ Backlog (Phase 4) | Satisfies user expectations set by "Schedule Call" CTAs; lifts conversion rate. |
| **06** | `UI-02` | Unify homepage background transitions & soften light section borders | Visual Inconsistency | **Medium-High**| ✅ **VERIFIED FIXED (Phase 3)** | Removes jarring light-to-dark flashes; establishes cohesive atmospheric rhythm. |
| **07** | `UX-07` | Compress mobile Cookie banner into slim 1-line bottom drawer | Mobile Usability | **Medium** | ✅ **VERIFIED FIXED (Phase 1)** | Unblocks 40% of mobile viewport; stops obstructing mobile CTAs and footer. |
| **08** | `A11Y-02` | Adjust text contrast on Hero Eyebrow (`#474747`) and Numbers (`#595959`) | Accessibility | **Medium** | ✅ **VERIFIED FIXED (Phase 1)** | Achieves full WCAG 2.2 AA 4.5:1 compliance across white cards and footer. |
| **09** | `RESP-02` | Increase mobile tap targets to 44px min height on menu links & buttons | Mobile Usability | **Medium** | ✅ **VERIFIED FIXED (Phase 1)** | Conforms to WCAG 2.5.8; stops missed taps and navigation errors on touchscreens. |
| **10** | `UX-05` | Reframe "SAMPLE" badges on portfolio works to "Studio Speculative Build" | Trust Signals | **Medium** | ✅ **VERIFIED FIXED (Phase 3)** | Replaces prototype disclaimer with confident design capability showcase. |
| **11** | `UI-04` | Standardize container widths to `--container-wide` and `--container-prose` | Visual Consistency | **Low-Medium** | ⏳ Backlog (Phase 4) | Prevents erratic desktop margin jumps between 896px and 1400px. |
| **12** | `UI-07` | Replace OS emoji 🏀 in Dribbble badge with crisp vector SVG | Cosmetic Refinement | **Low** | ✅ **VERIFIED FIXED (Phase 3)** | Eliminates unpolished OS emoji variance across Windows, macOS, and Linux. |
| **13** | `TECH-01`| Wrap dynamic `params` in Next.js `<Suspense>` on `[slug]` routes | Technical Polish | **Low** | ⏳ Backlog (Phase 4) | Clears Next.js 15 dev server prerender console warnings on dynamic pages. |

---

### Detailed Engineering Work Specifications

#### Rank 1: [UI-01 / UX-03] Render Case Study & Blog Content Through Formatted Markdown
- **Location:** `src/app/works/[slug]/page.tsx` (Lines 85–87) and `src/app/blog/[slug]/page.tsx` (Lines 71–73)
- **Current Defect:**
  ```tsx
  <div className="glass-panel p-8 rounded-2xl border border-white/10 whitespace-pre-line">
    {project.contentMd}
  </div>
  ```
  Renders raw `#`, `##`, `-` directly in the DOM.
- **Implementation:**
  Implement a clean markdown renderer component or utility using `react-markdown` or a lightweight native parser:
  ```tsx
  import ReactMarkdown from "react-markdown";

  // In page component:
  <div className="prose prose-invert max-w-none text-white/85 leading-relaxed">
    <ReactMarkdown
      components={{
        h1: ({ node, ...props }) => <h3 className="text-2xl font-bold text-white mt-8 mb-4" {...props} />,
        h2: ({ node, ...props }) => <h4 className="text-xl font-semibold text-white mt-6 mb-3 text-[#38BDF8]" {...props} />,
        p: ({ node, ...props }) => <p className="text-sm sm:text-base text-white/80 mb-4 leading-relaxed" {...props} />,
        ul: ({ node, ...props }) => <ul className="list-disc pl-5 space-y-2 mb-6 text-sm text-white/80" {...props} />,
        li: ({ node, ...props }) => <li className="pl-1" {...props} />,
      }}
    >
      {project.contentMd}
    </ReactMarkdown>
  </div>
  ```
- **Verification Criteria:** Navigate to `/works/the-pawfee-house` and `/blog/slow-design-why-rushing-kills-creativity`. Confirm no literal `#` or `-` characters appear in text.

---

#### Rank 2: [A11Y-01] Programmatic Form Label Associations on Contact Page
- **Location:** `src/app/contact/page.tsx` (Lines 135–225)
- **Current Defect:** Inputs lack `id` and `name`; `<label>` tags lack `htmlFor`.
- **Implementation:**
  Update each form group:
  ```tsx
  // 1. Name
  <label htmlFor="contact-name" className="block text-xs font-mono uppercase text-white/60 mb-2">
    Your Name *
  </label>
  <input
    id="contact-name"
    name="name"
    type="text"
    required
    ...
  />

  // 2. Email
  <label htmlFor="contact-email" className="block text-xs font-mono uppercase text-white/60 mb-2">
    Email Address *
  </label>
  <input
    id="contact-email"
    name="email"
    type="email"
    required
    ...
  />

  // 3. Company
  <label htmlFor="contact-company" className="block text-xs font-mono uppercase text-white/60 mb-2">
    Company / Organization
  </label>
  <input
    id="contact-company"
    name="company"
    type="text"
    ...
  />

  // 4. Service Interest
  <label htmlFor="contact-service" className="block text-xs font-mono uppercase text-white/60 mb-2">
    Service Interest *
  </label>
  <select
    id="contact-service"
    name="service"
    ...
  >
  ```
- **Verification Criteria:** Run Playwright DOM accessibility audit. Confirm `hasProgrammaticLabel: true` across all 6 inputs. Test with VoiceOver or NVDA.

---

#### Rank 3: [RESP-01] Eliminate Compact Mobile Horizontal Viewport Overflow (375px)
- **Location:** `src/components/ui/PricingToggle.tsx` and `src/components/home/HeroWall.tsx`
- **Current Defect:** `scrollWidth = 379px` exceeds `winWidth = 375px` by 3.89px.
- **Implementation:**
  1. In `src/components/ui/PricingToggle.tsx`:
     Change container class:
     ```tsx
     <div className="inline-flex items-center p-1 sm:p-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-inner max-w-full">
     ```
     Adjust mobile button padding from `px-5 py-2` to `px-3.5 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm`.
  2. In `src/components/home/HeroWall.tsx`:
     Ensure the outer container explicitly includes `overflow-hidden w-full max-w-full`:
     ```tsx
     <div className="w-full max-w-full overflow-hidden select-none py-6 border-y border-white/5">
     ```
- **Verification Criteria:** Load `/` and `/pricing` at 375×812 viewport. Confirm `document.documentElement.scrollWidth === 375` and zero horizontal scrollable space.

---

#### Rank 4: [UX-01] Realign Hero Messaging for Full-Spectrum Studio Capabilities
- **Location:** `src/components/home/HeroSection.tsx` (Lines 34–47, 73–75)
- **Current Defect:** Conveys a pure Figma/UI agency, ignoring mobile engineering, SaaS development, and AI pipelines.
- **Implementation:**
  - Eyebrow:
    ```tsx
    FOUNDER-LED CREATIVE & TECHNOLOGY PARTNER FOR AMBITIOUS STARTUPS
    ```
  - Headline:
    ```tsx
    Design & engineering partner <br className="hidden lg:inline" />
    <span className="font-normal text-[#737373]">for early-stage</span> AI, SaaS, <span className="font-normal text-[#737373]">and</span> Web platforms.
    ```
  - Subtext:
    ```tsx
    TheMakers is a senior creative and technology studio. We engineer high-performance web platforms, React Native mobile apps, SaaS products, UI/UX systems, and AI workflows for scaling businesses worldwide.
    ```
- **Verification Criteria:** 5-second stranger test on hero confirms immediate comprehension of both design and engineering offerings.

---

#### Rank 5: [UX-02] Integrate Dual Scheduling & Scoping Journey on `/contact`
- **Location:** `src/app/contact/page.tsx`
- **Current Defect:** CTAs claiming "Schedule Scoping Call" lead to static text form with no calendar.
- **Implementation:**
  Introduce a 2-tab switch at the top of the form or a split layout:
  - Tab 1: **Book a 20-min Intro Call** (Embed Cal.com or Calendly inline widget).
  - Tab 2: **Send Project Brief / RFP** (The current 6-field inquiry form).
- **Verification Criteria:** Clicking "Schedule Discovery Call" allows immediate selection of a calendar date/time or submission of an RFP brief.

---

#### Rank 6: [UI-02] Harmonize Section Backgrounds Across Homepage
- **Location:** `src/app/page.tsx` and child section components
- **Current Defect:** 7 alternating light/dark background jumps.
- **Implementation:**
  Transition `ProcessQueueMockup`, `BentoGrid`, and `PricingSection` from stark light gray (`#F1F5F9`, `#FAFAFA`, `#F8FAFC`) to the unified studio dark aesthetic (`#050505` with `glass-panel` cards and `border-white/10`).
  Keep `SelectedWorks` as an intentional, elegant high-contrast showcase block with smooth edge vignettes if desired, or standardize all 14 sections into the sleek dark mode.
- **Verification Criteria:** Full-page scroll displays consistent dark-mode studio atmosphere without jarring bright flashes.

---

#### Rank 7: [UX-07] Optimize Mobile Cookie Banner Footprint
- **Location:** `src/components/ui/CookieConsent.tsx`
- **Current Defect:** 40% viewport height occlusion on mobile.
- **Implementation:**
  Add responsive layout styles:
  ```tsx
  <div className="fixed bottom-0 sm:bottom-6 inset-x-0 sm:inset-x-auto sm:right-6 z-50 sm:max-w-md w-full sm:w-[calc(100%-3rem)] glass-panel p-3.5 sm:p-5 sm:rounded-2xl border-t sm:border border-white/15 shadow-2xl text-xs text-white/80">
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-[11px] sm:text-xs">
        We use essential analytics to optimize site performance. <Link href="/legal/cookie-policy" className="underline">Policy</Link>.
      </p>
      <div className="flex items-center gap-2 shrink-0">
        <button onClick={acceptCookies} className="px-3 py-1.5 rounded-full bg-white text-black font-semibold text-xs">
          Accept
        </button>
        <button onClick={() => setShow(false)} className="px-3 py-1.5 rounded-full bg-white/10 text-white text-xs">
          Decline
        </button>
      </div>
    </div>
  </div>
  ```
- **Verification Criteria:** On 375px/390px mobile viewports, the banner occupies less than 65px at the bottom edge and never blocks header/card interactions.

---

#### Rank 8: [A11Y-02] Update Muted Text Color Tokens for WCAG 4.5:1 Contrast
- **Location:** `src/components/home/HeroSection.tsx` and `src/components/home/ServicesGrid.tsx`
- **Implementation:**
  - Hero Eyebrow: Change `text-[#737373]` to `text-[#474747]`.
  - Services Grid Numbers: Change `text-[#888888]` to `text-[#525252]`.
  - Footer muted subtext: Change `text-white/40` to `text-white/60`.
- **Verification Criteria:** Re-run DOM contrast analyzer; all text nodes pass 4.5:1 ratio.

---

#### Rank 9: [RESP-02] Ensure Minimum 44px Touch Targets on Mobile Controls
- **Location:** `src/components/layout/MobileMenu.tsx`, `Navbar.tsx`, and `Footer.tsx`
- **Implementation:**
  Increase vertical padding on interactive elements:
  - Mobile Menu links: Increase from `py-1.5` to `py-2.5` (min-height 44px).
  - Hamburger toggle: Increase bounding box from `p-2` (38px) to `p-3` (44px).
  - Footer social links: Increase tap target area to 44px via `inline-flex items-center justify-center min-w-[44px] min-h-[44px]`.
- **Verification Criteria:** Automated touch target scanner reports 0 critical elements below 44px.

---

#### Rank 10: [UX-05] Elevate Concept Portfolio Pieces
- **Location:** `src/content/works.ts` and `src/content/blog.ts`
- **Implementation:**
  Remove `isPlaceholder: true` or update `PlaceholderBadge.tsx` to render *"CONCEPT BUILD"* or *"STUDIO CASE STUDY"* in place of the self-deprecating *"SAMPLE PROJECT"* disclaimer.
- **Verification Criteria:** Portfolio presents confident, production-grade work.

---

#### Rank 11: [UI-07] Replace OS Emoji in Dribbble Badge with Vector SVG
- **Location:** `src/components/home/HeroSection.tsx` (Lines 87–89)
- **Implementation:**
  Replace the text basketball emoji (`🏀`) with the official Dribbble vector icon SVG:
  ```tsx
  <svg className="w-3.5 h-3.5 text-black" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm9.849 10.428a10.02 10.02 0 0 0-4.053-.872c-.171-.383-.357-.763-.559-1.137 2.158-1.047 3.824-2.529 4.612-4.103a9.96 9.96 0 0 1 0 6.112z..."/>
  </svg>
  ```
- **Verification Criteria:** Dribbble badge renders identically and crisply across Windows, macOS, iOS, and Android.

---

#### Rank 12: [TECH-01] Wrap Dynamic Route Params in Next.js `<Suspense>`
- **Location:** `src/app/services/[slug]/page.tsx`, `src/app/works/[slug]/page.tsx`, and `src/app/blog/[slug]/page.tsx`
- **Implementation:**
  In Next.js 15/16 App Router, accessing `params` asynchronously without a Suspense boundary produces build/prerender warnings. Add `<Suspense fallback={<DetailSkeleton />}>` around the page inner content or declare `export const dynamic = 'force-static'`.
- **Verification Criteria:** Console logs show zero Next.js URL data prerendering errors.
