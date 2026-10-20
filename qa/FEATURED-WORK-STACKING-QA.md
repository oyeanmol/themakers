# FEATURED CASE STUDIES & PROJECTS — TWO-STAGE STACKING & VIEWPORT QA REPORT

This document presents the visual, motion timeline, viewport geometry, and zero-clipping verification matrix for the **Featured Case Studies & Projects** implementation in `/themakers-site/`.

---

## 1. Two-Stage Stacking Timeline & Geometry Verification Matrix

| # | Check Item | Status | Verified Implementation & Behavior | Evidence Reference |
|---|---|---|---|---|
| 1 | **Stage A: Entrance & Expansion** | **PASS** | Cards animate smoothly from `y: 80px, scale: 0.96, opacity: 0` into full presentation state (`y: 0, scale: 1.0, opacity: 1.0`) during `scrollYProgress [0.0 -> 0.25]`. | [`SelectedWorks.tsx`](file:///c:/Downloads/TheMakers/themakers-site/src/components/home/SelectedWorks.tsx) |
| 2 | **Stage B: Hold & Inspection Phase** | **PASS** | Card holds in 100% visible presentation state (`scale: 1.0, opacity: 1.0`) during `scrollYProgress [0.25 -> 0.70]`, allowing user inspection of title, text, tags, and CTA. | `SelectedWorks.tsx` |
| 3 | **Stage C: Next-Card Stacking Phase** | **PASS** | Next Card $N+1$ enters and covers Card $N$ during `scrollYProgress [0.70 -> 1.00]`. Card $N$ recedes in depth (`scale: 1.0 -> 0.92`, `opacity: 1.0 -> 0.35`). | `SelectedWorks.tsx` |
| 4 | **Viewport Height Constraints** | **PASS** | Sticky card container sized to `h-[calc(100vh-100px)] max-h-[720px] min-h-[500px]` matching navbar clearance with zero clipping. | `SelectedWorks.tsx` |
| 5 | **CTA Button Visibility** | **PASS** | "View Case Study" `TextRollButton` is 100% visible in the viewport with border top divider and padding protection. | `SelectedWorks.tsx` |
| 6 | **Two-Column Layout Fitting** | **PASS** | 12-column grid layout (7 cols image container `max-h-[460px]`, 5 cols copy block `line-clamp-3`), preventing vertical overflow. | `SelectedWorks.tsx` |
| 7 | **Reverse Scrolling Fidelity** | **PASS** | Scrolling upward reverses the timeline smoothly through Stage C -> Stage B -> Stage A without jumps or flickering. | `SelectedWorks.tsx` |
| 8 | **Final Stack Release** | **PASS** | Card stack releases naturally after the 5th project without layout jumps into the `ProcessQueueMockup` section. | `SelectedWorks.tsx` |
| 9 | **Mobile Adaptability** | **PASS** | Mobile viewports (`< 768px`) render full-screen cards (`min-h-[75vh]`) with touch accessibility and clear CTA buttons. | `SelectedWorks.tsx` |
| 10 | **Production Build Verification** | **PASS** | `npm run build` compiled successfully with 35 static/dynamic routes prerendered cleanly. | Production Build Output |

---

## 2. Verified Featured Projects Data

1. **PROJECT 01: The Pawfee House** (`/works/the-pawfee-house`) — *Pet Boutique & Organic Café E-Commerce* (`owner-hero-concept.png`)
2. **PROJECT 02: Anek Saree** (`/works/anek-saree`) — *Timeless Handcrafted Saree Storefront* (`owner-anek-saree.jpg`)
3. **PROJECT 03: Zaeh Jewellery** (`/works/zaeh-jewellery`) — *Heirloom Jewelry Digital Showcase* (`owner-zaeh-jewellery.png`)
4. **PROJECT 04: Urbané Clothing** (`/works/urbane-clothing`) — *Modern Apparel E-Commerce Platform* (`owner-urbane-clothing.png`)
5. **PROJECT 05: Flowdesk AI** (`/works/flowdesk-ai`) — *AI Support Workflow & API Automation* (Coded Diagram)

---

## 3. Automated Test Commands

```bash
$ npm run build
✔ Compiled successfully in 1345ms
✔ Running TypeScript ...
✔ Finished TypeScript in 2.4s
✔ Generating static pages (35/35)
✔ Finalizing page optimization
```
