import { chromium } from "playwright";

async function runAudit() {
  let browser;
  try {
    browser = await chromium.launch({ headless: true, channel: "chrome" });
  } catch {
    browser = await chromium.launch({ headless: true, channel: "msedge" });
  }

  const widths = [1440, 1024, 768, 390, 360];
  console.log("=== RUNNING RESPONSIVE & OVERFLOW AUDIT ===");

  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: 800 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
    
    // Check horizontal overflow
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });

    console.log(`Width ${width}px: Horizontal Overflow = ${hasHorizontalOverflow ? "FAIL (Overflow detected)" : "PASS (Zero overflow)"}, Errors = ${errors.length}`);
    if (errors.length > 0) {
      console.log(`  Errors at ${width}px:`, errors.slice(0, 3));
    }

    await context.close();
  }

  // Test package prefill navigation
  console.log("\n=== TESTING PACKAGE PREFILL ONBOARDING FLOW ===");
  const testContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const testPage = await testContext.newPage();
  
  await testPage.goto("http://localhost:3000/#pricing", { waitUntil: "networkidle" });
  await testPage.waitForTimeout(500);

  // Click Business Website CTA
  const businessCard = testPage.locator("div.rounded-\\[28px\\]").filter({ hasText: "Business Website" }).first();
  const ctaBtn = businessCard.locator("a:has-text('Join Today')").first();
  await Promise.all([
    testPage.waitForURL(/\/contact/),
    ctaBtn.click(),
  ]);
  await testPage.waitForLoadState("networkidle");

  console.log("Navigated to URL:", testPage.url());
  const selectedService = await testPage.locator("#contact-service").inputValue();
  const selectedBudget = await testPage.locator("#contact-budget").inputValue();
  console.log("Contact form prefill check:");
  console.log(`  Service: "${selectedService}" (Expected: "Business Website")`);
  console.log(`  Budget:  "${selectedBudget}" (Expected: "₹8,000 - ₹15,000")`);

  if (selectedService === "Business Website" && selectedBudget === "₹8,000 - ₹15,000") {
    console.log(">> PREFILL VERIFICATION: SUCCESS (100% matched) <<");
  } else {
    console.error(">> PREFILL VERIFICATION: FAILED <<");
  }

  await browser.close();
  console.log("\nAudit finished successfully.");
}

runAudit().catch(console.error);
