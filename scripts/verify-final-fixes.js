const fs = require("fs");
const path = require("path");

console.log("=== THEMAKERS FINAL REFINEMENT VERIFICATION ===\n");

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passed++;
  } else {
    console.error(`[FAIL] ${message}`);
    failed++;
  }
}

// 1. Navbar Pricing Item: ₹10,000 badge removed
console.log("--- 1. Navbar Pricing Navigation Item ---");
const navbarContent = fs.readFileSync(path.join(__dirname, "../src/components/layout/Navbar.tsx"), "utf8");
assert(!navbarContent.includes("Starting ₹10,000"), "Navbar desktop pricing has ₹10,000 badge removed");
assert(navbarContent.includes('href="/pricing"'), "Navbar pricing link is preserved");

const mobileMenuContent = fs.readFileSync(path.join(__dirname, "../src/components/layout/MobileMenu.tsx"), "utf8");
assert(!mobileMenuContent.includes("Starting ₹10,000"), "Navbar mobile menu has no ₹10,000 badge");
assert(mobileMenuContent.includes('href="/pricing"'), "Mobile menu pricing link is preserved");

// 2. Homepage Hero: Technology tags removed
console.log("\n--- 2. Homepage Hero Technology Tags ---");
const heroContent = fs.readFileSync(path.join(__dirname, "../src/components/home/HeroSection.tsx"), "utf8");
assert(!heroContent.includes("Next.js App Router"), "Homepage hero does not contain 'Next.js App Router' tag");
assert(!heroContent.includes("Tailwind CSS"), "Homepage hero does not contain 'Tailwind CSS' tag");
assert(!heroContent.includes("Framer Motion"), "Homepage hero does not contain 'Framer Motion' tag");
assert(!heroContent.includes("Modern") || !heroContent.includes("Full-Stack"), "Homepage hero does not contain 'Modern Full-Stack' architecture card");
assert(heroContent.includes("TheMakers is a founder-led creative and technology studio"), "Hero description is preserved");
assert(heroContent.includes("Contact Now"), "Hero Contact Now button is preserved");
assert(heroContent.includes("Explore Work") || heroContent.includes("Works"), "Hero Works button is preserved");

// 3. Homepage Project Marquee: Image Only
console.log("\n--- 3. Homepage Project Marquee (HeroWall) ---");
const heroWallContent = fs.readFileSync(path.join(__dirname, "../src/components/home/HeroWall.tsx"), "utf8");
assert(!heroWallContent.includes("COMMISSIONED"), "HeroWall marquee has no status badges");
assert(!heroWallContent.includes("item.techStack"), "HeroWall marquee has no tech stack labels");
assert(!heroWallContent.includes("item.category"), "HeroWall marquee has no category labels");
assert(!heroWallContent.includes("<ExternalLink"), "HeroWall marquee has no external link icon overlays");
assert(!heroWallContent.includes("item.title") || heroWallContent.match(/item\.title/g).length <= 2, "HeroWall only references item.title for aria-label and alt text");
assert(heroWallContent.includes("<Image") && heroWallContent.includes("aspect-[16/10]"), "HeroWall renders project images in aspect-[16/10]");

// 4. Stacking Card Animation: Desktop and Mobile
console.log("\n--- 4. Stacking Card Animation ---");
const selectedWorksContent = fs.readFileSync(path.join(__dirname, "../src/components/home/SelectedWorks.tsx"), "utf8");
assert(selectedWorksContent.includes('mm.add("(min-width: 1024px)"'), "SelectedWorks has desktop GSAP matchMedia");
assert(selectedWorksContent.includes('mm.add("(max-width: 1023px)"'), "SelectedWorks has mobile/tablet GSAP matchMedia");
assert(selectedWorksContent.includes("position: \"sticky\"") || selectedWorksContent.includes("sticky"), "Cards have sticky stacking enabled");
assert(selectedWorksContent.includes("--stack-base") && selectedWorksContent.includes("--stack-offset"), "Cards use responsive stacking offsets");
assert(selectedWorksContent.includes("mm.revert()"), "GSAP matchMedia cleanup mm.revert() present");

const layoutContent = fs.readFileSync(path.join(__dirname, "../src/app/layout.tsx"), "utf8");
assert(!layoutContent.includes("overflow-x-hidden"), "layout.tsx html and body have overflow-x-hidden removed so sticky and pinning function correctly");

const smoothScrollContent = fs.readFileSync(path.join(__dirname, "../src/components/layout/SmoothScroll.tsx"), "utf8");
assert(smoothScrollContent.includes("ScrollTrigger.update"), "SmoothScroll synchronizes Lenis with GSAP ScrollTrigger");
assert(smoothScrollContent.includes("gsap.ticker"), "SmoothScroll uses gsap.ticker for lag-free scroll synchronization");

console.log(`\n========================================`);
console.log(`TOTAL CHECKS: ${passed + failed}`);
console.log(`PASSED: ${passed}`);
console.log(`FAILED: ${failed}`);
console.log(`========================================`);

if (failed > 0) process.exit(1);
