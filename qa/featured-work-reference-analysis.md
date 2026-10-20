# FEATURED CASE STUDIES & PROJECTS — SCROLL STACKING REFERENCE ANALYSIS

## 1. Overview & Motion Objective

This document details the scroll-triggered stacking card behavior, visual rhythm, and component composition reverse-engineered from the **Beew Studio** reference project showcase (`https://beew.studio/`) for implementation in **TheMakers** website (`/themakers-site/`).

---

## 2. Reference Observation Matrix

| Feature / Behavior | Observed / Measured Finding | Stacking Mechanism | Evidence Classification |
|---|---|---|---|
| **Sticky Stacking Container** | Full-height container per project item (`min-h-screen` or `h-[110vh]`) with sticky top position (`top-28` / `112px`). | `sticky top-28` | `[OBSERVED]` |
| **Card Overlap & z-index** | Sequential card stacking where Card $N+1$ overlaps Card $N$ as the scroll progress increases. | `z-index: 10 * index` | `[MEASURED]` |
| **Card Scale Recession** | As Card $N+1$ enters, Card $N$ recedes slightly in scale (`scale: 1.0 -> 0.94`) and dims in opacity (`1.0 -> 0.4`). | Framer Motion `useScroll` + `useTransform` | `[MEASURED]` |
| **Alternating Layout Rhythm** | Odd cards render media on the left, text on the right; Even cards render text on the left, media on the right. | Grid flex reverse / alternate column ordering | `[OBSERVED]` |
| **Card Surface & Border** | Glassmorphic dark card panel (`bg-[#0B0F17]` / `bg-slate-900/90`), 1px border (`border-white/10`), rounded corners (`rounded-3xl`). | Tailwind `.glass-panel` + custom border | `[OBSERVED]` |
| **Stack Release Transition** | After the final card finishes stacking, the container releases naturally into the next section without vertical jumps. | Flow layout release after last sticky wrapper | `[OBSERVED]` |
| **Responsive Mobile Adaption** | On screens $< 768\text{px}$, sticky stacking gracefully degrades to vertical cards with subtle reveal transitions to preserve usability. | CSS Media Queries (`hidden md:block` / stack fallback) | `[MEASURED]` |

---

## 3. Section Introduction Specs

- **Section Eyebrow**: `SELECTED WORK`
- **Primary Heading**: `Featured Case Studies & Projects`
- **Supporting Description**: `A closer look at the digital experiences, brands, and products we've helped bring to life.`
- **Call-to-Action**: `View All Works` button navigating to `/works`.

---

## 4. Real TheMakers Featured Projects Data Mapping

1. **01 / The Pawfee House** (Pet Boutique & Café E-Commerce) — *Branding, Web Development, UI/UX*
2. **02 / Anek Saree** (Timeless Indian Weaves Storefront) — *E-Commerce, Next.js, Brand Identity*
3. **03 / Zaeh Jewellery** (Heirloom Jewellery Digital Flagship) — *UI/UX Design, E-Commerce, Mobile*
4. **04 / Urbané Clothing** (Modern Apparel E-Commerce Platform) — *SaaS, Web Development, Automation*
5. **05 / Flowdesk AI** (Support Workflow & API Automation) — *AI & Workflow Automation, Custom APIs*
