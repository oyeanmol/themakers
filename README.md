# TheMakers — Creative + Technology Studio Website

This repository contains the complete, production-ready website for **TheMakers** (`https://themakers.studio`), built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lenis smooth scrolling.

---

## 1. Tech Stack & Architecture

- **Framework**: Next.js 14+ (App Router, TypeScript strict mode)
- **Styling**: Tailwind CSS v3 with CSS variables and custom utility tokens
- **Animations**: `framer-motion` (Hardware-accelerated GPU transitions, spring physics)
- **Smooth Scroll**: `lenis` (Inertial smooth scrolling engine)
- **Form Validation**: `zod` schema validation via Next.js Route Handler (`/api/contact`)
- **Single Responsive DOM**: 100% single DOM subtree architecture (zero duplicated mobile subtrees, targeting 95+ Lighthouse performance)

---

## 2. Getting Started

### Installation & Development Server

```bash
# Navigate into the project folder
cd themakers-site

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

### Building for Production

```bash
# Verify TypeScript and static prerendering
npm run build

# Start production server
npm start
```

---

## 3. How to Swap the Accent Color in One Place

The brand accent color is derived from the monochrome logo wordmark and defined as a CSS variable in `src/app/globals.css`:

```css
:root {
  /* Logo-Derived Primary Accent Color (Electric Cyan) */
  --accent: #38BDF8;
  --accent-soft: rgba(56, 189, 248, 0.12);
  --accent-glow: rgba(56, 189, 248, 0.35);
}
```

To swap the accent color across the entire website (buttons, borders, highlights, hover effects), simply change `--accent` in `src/app/globals.css`.

---

## 4. How to Edit Website Content

All copy, client data, services, case studies, pricing plans, and FAQs are decoupled into typed data files in `src/content/`:

- **Site Information & Contact**: `src/content/site.ts`
- **6 Core Services**: `src/content/services.ts`
- **Case Studies / Works**: `src/content/works.ts`
- **Pricing Plans (INR Dynamic Rates)**: `src/content/pricing.ts`
- **Client Testimonials**: `src/content/testimonials.ts`
- **FAQ Accordion Questions**: `src/content/faq.ts`
- **Blog Articles**: `src/content/blog.ts`
- **Comparison Table**: `src/content/comparison.ts`

---

## 5. Pre-Launch Gate & Placeholder Audit

Every sample entry carries `isPlaceholder: true` and displays a dev-only `SAMPLE` badge in the UI.

Before deploying to production, run the pre-launch audit check:

```bash
npm run check:placeholders
```

This script will scan your content files and alert you if any sample data remains.

### PRE-LAUNCH CHECKLIST:
- [ ] Update contact email, phone, and address in `src/content/site.ts`.
- [ ] Replace sample case studies in `src/content/works.ts` with real client work.
- [ ] Set `isPlaceholder: false` on active case studies, testimonials, and blog posts.
- [ ] Configure real email provider API keys (e.g., Resend, SendGrid) in `src/app/api/contact/route.ts`.
- [ ] Replace default Open Graph image at `public/brand/og-image.png`.
