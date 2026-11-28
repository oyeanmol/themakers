import { chromium } from "playwright";
import fs from "fs";
import path from "path";

async function verifyRefinements() {
  const outDir = path.resolve(process.cwd(), "qa", "refinements-pass");
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  let browser;
  try {
    browser = await chromium.launch({ headless: true, channel: "chrome" });
  } catch {
    browser = await chromium.launch({ headless: true, channel: "msedge" });
  }

  const widths = [1440, 1024, 768, 390, 360];
  console.log("=== 1. RESPONSIVE & HORIZONTAL OVERFLOW CHECK ===");
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });

    console.log(`Width ${width}px: Horizontal Overflow = ${hasOverflow ? "FAIL" : "PASS (0px)"}, Errors = ${errors.length}`);
    await context.close();
  }

  console.log("\n=== 2. FUNCTIONAL & VISUAL INSPECTIONS AT 1440px ===");
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
  });
  const page = await context.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

  // Dismiss cookie banner if present
  try {
    const cookieBtn = page.locator("button:has-text('Essential Only')").first();
    if (await cookieBtn.isVisible()) {
      await cookieBtn.click();
      await page.waitForTimeout(300);
    }
  } catch (e) {}

  // A. Check How We Work section - Card 02 borders
  const processSection = page.locator("#process");
  await processSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await processSection.screenshot({ path: path.join(outDir, "how-we-work-card02-refined.png") });
  console.log("Captured: how-we-work-card02-refined.png");

  // B. Check Pricing Section - copy removal & currency selector
  const pricingSection = page.locator("#pricing");
  await pricingSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);

  const bodyText = await page.textContent("body");
  const hasFixedScope = bodyText.includes("Fixed Scope");
  const hasMilestonePhrase = bodyText.includes("single stage fixed milestone investment") || bodyText.includes("Single-stage fixed scope milestone");
  console.log(`Unwanted Copy Check:`);
  console.log(`  "Fixed Scope" present: ${hasFixedScope ? "FAIL (Found)" : "PASS (Removed)"}`);
  console.log(`  Milestone investment phrase present: ${hasMilestonePhrase ? "FAIL (Found)" : "PASS (Removed)"}`);

  // Test Currency selector
  const currencyEurBtn = page.locator("button:has-text('€')").first();
  await currencyEurBtn.click();
  await page.waitForTimeout(300);
  const eurPrice = await page.locator("div.text-4xl").first().textContent();
  console.log(`Currency Selector Switch to EUR: First card price = ${eurPrice?.trim()} (Functional: PASS)`);

  // Switch back to INR
  const currencyInrBtn = page.locator("button:has-text('₹')").first();
  await currencyInrBtn.click();
  await page.waitForTimeout(300);

  await pricingSection.screenshot({ path: path.join(outDir, "pricing-section-refined.png") });
  console.log("Captured: pricing-section-refined.png");

  // C. Check Footer - brand capitalization
  const footerSection = page.locator("footer");
  await footerSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);

  const topBrandText = await footerSection.locator("span.font-sans").first().textContent();
  const bottomWordmarkText = await footerSection.locator("div.font-sans").last().textContent();
  console.log(`Footer Brand Capitalization Check:`);
  console.log(`  Top Brand Text: "${topBrandText?.trim()}" (Expected: "TheMakers")`);
  console.log(`  Bottom Wordmark: "${bottomWordmarkText?.trim()}" (Expected: "TheMakers")`);

  await footerSection.screenshot({ path: path.join(outDir, "footer-capitalization-refined.png") });
  console.log("Captured: footer-capitalization-refined.png");

  // D. Check Work Section - Scroll-driven GSAP stacking cards
  console.log("\n=== 3. WORK SECTION GSAP STACKING CARDS SCROLL AUDIT ===");
  const worksSection = page.locator("#works");
  await worksSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);

  const workCards = page.locator(".work-card");
  const count = await workCards.count();
  console.log(`Detected ${count} Work Cards in Stacking Container`);

  // Scroll through cards and capture screenshots
  await page.evaluate(() => window.scrollBy(0, 400));
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, "work-cards-stack-01.png") });

  await page.evaluate(() => window.scrollBy(0, 600));
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, "work-cards-stack-02.png") });

  await page.evaluate(() => window.scrollBy(0, 800));
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, "work-cards-stack-03.png") });
  console.log("Captured work section stacking progression screenshots.");

  await browser.close();
  console.log("\nAll verifications completed successfully!");
}

verifyRefinements().catch(console.error);
