import { chromium } from "playwright";
import fs from "fs";
import path from "path";

async function verifyMegaMenu() {
  const outDir = path.resolve(process.cwd(), "qa", "services-megamenu-pass");
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  let browser;
  try {
    browser = await chromium.launch({ headless: true, channel: "chrome" });
  } catch {
    browser = await chromium.launch({ headless: true, channel: "msedge" });
  }

  console.log("=== 1. VERIFYING DESKTOP (1440px) MEGA MENU ===");
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));

  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

  // Dismiss cookies if visible
  try {
    const cookieBtn = page.locator("button:has-text('Essential Only')").first();
    if (await cookieBtn.isVisible()) {
      await cookieBtn.click();
      await page.waitForTimeout(300);
    }
  } catch (e) {}

  // Click on "Services" button
  const servicesBtn = page.locator("button:has-text('Services')").first();
  await servicesBtn.click();
  await page.waitForTimeout(400);

  const megaMenu = page.locator("#services-mega-menu");
  const isVisible = await megaMenu.isVisible();
  console.log(`Mega Menu visible on click: ${isVisible ? "PASS" : "FAIL"}`);

  // Capture open mega menu at 1440px
  await page.screenshot({ path: path.join(outDir, "services-megamenu-desktop-1440.png") });
  console.log("Captured: services-megamenu-desktop-1440.png");

  // Check columns and categories
  const categories = await megaMenu.locator(".font-mono.uppercase").allTextContents();
  console.log("Found Categories:", categories.map((c) => c.trim()));

  // Check promotional cards
  const subCard = megaMenu.locator("text=Design Subscription").first();
  const customCard = megaMenu.locator("text=Custom Project").first();
  console.log(`Promotional Cards Present: Design Subscription = ${await subCard.isVisible()}, Custom Project = ${await customCard.isVisible()}`);

  // Check bottom CTA bar
  const exploreBtn = megaMenu.locator("a:has-text('Explore All Services')").first();
  const helpHeading = megaMenu.locator("text=Not sure what you need?").first();
  console.log(`Bottom CTA Bar: Explore Button = ${await exploreBtn.isVisible()}, Help Heading = ${await helpHeading.isVisible()}`);

  // Test Escape key closes menu
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  const isClosedOnEscape = !(await megaMenu.isVisible());
  console.log(`Menu closes on Escape key: ${isClosedOnEscape ? "PASS" : "FAIL"}`);

  // Re-open menu
  await servicesBtn.click();
  await page.waitForTimeout(300);

  // Test Outside click closes menu
  await page.mouse.click(100, 800);
  await page.waitForTimeout(300);
  const isClosedOnOutsideClick = !(await megaMenu.isVisible());
  console.log(`Menu closes on Outside Click: ${isClosedOnOutsideClick ? "PASS" : "FAIL"}`);

  await context.close();

  console.log("\n=== 2. RESPONSIVE AUDIT & OVERFLOW CHECKS ===");
  const widths = [1440, 1024, 768, 390, 360];
  for (const width of widths) {
    const ctx = await browser.newContext({
      viewport: { width, height: 850 },
      deviceScaleFactor: 1,
    });
    const p = await ctx.newPage();
    await p.goto("http://localhost:3000", { waitUntil: "networkidle" });

    if (width >= 1024) {
      // Open mega menu and check overflow
      const btn = p.locator("button:has-text('Services')").first();
      await btn.click();
      await p.waitForTimeout(300);
    } else {
      // Mobile: open hamburger and services accordion
      const menuBtn = p.locator("button[aria-label='Open menu']").first();
      if (await menuBtn.isVisible()) {
        await menuBtn.click();
        await p.waitForTimeout(300);
        const svcAccordion = p.locator("button[aria-expanded]:has-text('Services')").last();
        if (await svcAccordion.isVisible()) {
          await svcAccordion.click();
          await p.waitForTimeout(400);
        }
      }
    }

    const hasOverflow = await p.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });

    console.log(`Width ${width}px: Horizontal Overflow = ${hasOverflow ? "FAIL" : "PASS (0px)"}`);

    if (width === 1024 || width === 390) {
      await p.screenshot({ path: path.join(outDir, `services-view-${width}px.png`) });
      console.log(`Captured: services-view-${width}px.png`);
    }

    await ctx.close();
  }

  await browser.close();
  console.log("\nAll verifications completed successfully!");
}

verifyMegaMenu().catch(console.error);
