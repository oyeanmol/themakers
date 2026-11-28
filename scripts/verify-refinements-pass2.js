const fs = require("fs");
const path = require("path");

console.log("=== THEMAKERS REFINEMENTS VERIFICATION SUITE ===\n");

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

// 1. Projects Stacking Card Animation
console.log("\n--- 1. Projects Stacking Card Animation ---");
const selectedWorksContent = fs.readFileSync(
  path.join(__dirname, "../src/components/home/SelectedWorks.tsx"),
  "utf8"
);

assert(
  selectedWorksContent.includes('mm.add("(max-width: 1023px)"'),
  "SelectedWorks includes GSAP responsive matchMedia for mobile/tablet (max-width: 1023px)"
);
assert(
  selectedWorksContent.includes('mm.add("(min-width: 1024px)"'),
  "SelectedWorks includes GSAP responsive matchMedia for desktop (min-width: 1024px)"
);
assert(
  selectedWorksContent.includes("sticky") && !selectedWorksContent.includes("lg:sticky relative"),
  "Cards use responsive 'sticky' positioning instead of only desktop 'lg:sticky relative'"
);
assert(
  selectedWorksContent.includes("--stack-base") && selectedWorksContent.includes("--stack-offset"),
  "Cards use responsive CSS tokens for base top and vertical stacking offset"
);
assert(
  selectedWorksContent.includes("prefers-reduced-motion"),
  "Respects prefers-reduced-motion while keeping projects accessible"
);
assert(
  selectedWorksContent.includes("mm.revert()"),
  "Clean up ScrollTriggers with mm.revert() on unmount/resize"
);

// 2. How We Work Redesign
console.log("\n--- 2. How We Work Redesign ---");
const processContent = fs.readFileSync(
  path.join(__dirname, "../src/components/home/ProcessQueueMockup.tsx"),
  "utf8"
);

assert(
  processContent.includes("Great work shouldn't need") ||
  processContent.includes("Great work shouldn&apos;t need"),
  "Section heading matches requested copy: 'Great work shouldn\\'t need a complicated process.'"
);
assert(
  processContent.includes("A clear creative process. Thoughtful execution. Better digital experiences."),
  "Supporting text matches requested copy"
);
assert(
  processContent.includes("CARD 01 — DISCOVER") &&
  processContent.includes("Discover") &&
  processContent.includes("Tell us what you"),
  "Card 01: Discover with number 01, title, description, and intake brief inset"
);
assert(
  processContent.includes("CARD 02 — CREATE") &&
  processContent.includes("Create") &&
  processContent.includes("In Review") &&
  processContent.includes("In Progress") &&
  processContent.includes("Queued") &&
  processContent.includes("Completed"),
  "Card 02: Create with task/production queue status rows"
);
assert(
  processContent.includes("CARD 03 — REVIEW & DELIVER") &&
  processContent.includes("Review &amp; Deliver") &&
  processContent.includes("Start Your Project") &&
  processContent.includes("radial-gradient"),
  "Card 03: Review & Deliver with vivid gradient background, atmospheric texture, and prominent CTA"
);

// 3. Remove Core Strengths Section Completely
console.log("\n--- 3. Remove Core Strengths Section ---");
const pageContent = fs.readFileSync(
  path.join(__dirname, "../src/app/page.tsx"),
  "utf8"
);

assert(
  !pageContent.includes("BentoGrid"),
  "BentoGrid component import and tag removed from homepage (page.tsx)"
);
assert(
  !fs.existsSync(path.join(__dirname, "../src/components/home/BentoGrid.tsx")),
  "BentoGrid.tsx file removed from codebase"
);

// 4. One-Time Project Packages Pricing
console.log("\n--- 4. One-Time Project Packages Pricing ---");
const pricingContent = fs.readFileSync(
  path.join(__dirname, "../src/content/pricing.ts"),
  "utf8"
);

assert(
  pricingContent.includes('name: "Starter Website"') &&
  pricingContent.includes("INR: 10000"),
  "Starter Website priced at ₹10,000"
);
assert(
  pricingContent.includes('name: "Business Development"') &&
  pricingContent.includes("INR: 30000"),
  "Business Development priced at ₹30,000 (name preserved exactly)"
);
assert(
  pricingContent.includes('name: "Advance Digital Experience"') &&
  pricingContent.includes("INR: 50000"),
  "Advance Digital Experience priced at ₹50,000 (name preserved exactly)"
);
assert(
  pricingContent.includes('name: "Custom Solutions"') &&
  pricingContent.includes("isCustomQuote: true"),
  "Custom Solutions preserved with custom quote behavior"
);

// 5. Ongoing Care Subscriptions Pricing
console.log("\n--- 5. Ongoing Care Subscriptions Pricing ---");
assert(
  pricingContent.includes('name: "Starter Care"') &&
  pricingContent.includes("INR: 5000") &&
  pricingContent.includes("INR: 7000"),
  "Starter Care: Monthly ₹5,000, Quarterly ₹7,000"
);
assert(
  pricingContent.includes('name: "Growth Care"') &&
  pricingContent.includes("INR: 10000") &&
  pricingContent.includes("INR: 15000"),
  "Growth Care: Monthly ₹10,000, Quarterly ₹15,000"
);

// 6. Complete Removal of Yearly Billing in Ongoing Care
console.log("\n--- 6. Removal of Yearly Billing ---");
assert(
  pricingContent.includes('export type CareBillingCycle = "monthly" | "quarterly";') &&
  !pricingContent.includes('"yearly"'),
  "CareBillingCycle type contains ONLY 'monthly' | 'quarterly' (yearly removed)"
);

const pricingToggleContent = fs.readFileSync(
  path.join(__dirname, "../src/components/ui/PricingToggle.tsx"),
  "utf8"
);
assert(
  !pricingToggleContent.includes('"yearly"') &&
  !pricingToggleContent.includes("Yearly"),
  "PricingToggle contains only Monthly and Quarterly, yearly completely removed"
);

const pricingSectionContent = fs.readFileSync(
  path.join(__dirname, "../src/components/home/PricingSection.tsx"),
  "utf8"
);
assert(
  !pricingSectionContent.includes('"yearly"') &&
  !pricingSectionContent.includes("annual") &&
  pricingSectionContent.includes('useState<CareBillingCycle>("monthly")'),
  "PricingSection ongoing care defaults to Monthly and contains zero yearly/annual options"
);

console.log(`\n========================================`);
console.log(`TOTAL CHECKS: ${passed + failed}`);
console.log(`PASSED: ${passed}`);
console.log(`FAILED: ${failed}`);
console.log(`========================================\n`);

if (failed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
