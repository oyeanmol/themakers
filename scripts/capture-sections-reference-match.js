import { chromium } from "playwright";
import fs from "fs";
import path from "path";

async function main() {
  const outputDir = path.resolve("./qa/reference-matching-pass");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  let browser;
  try {
    browser = await chromium.launch({ headless: true, channel: "chrome" });
  } catch {
    browser = await chromium.launch({ headless: true, channel: "msedge" });
  }
  
  // 1. Desktop 1440px
  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 950 },
    deviceScaleFactor: 2,
  });
  const desktopPage = await desktopContext.newPage();
  
  console.log("Navigating to http://localhost:3000 on desktop...");
  await desktopPage.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await desktopPage.waitForTimeout(800);

  // Dismiss cookie banner if present
  try {
    const cookieBtn = desktopPage.locator("button:has-text('Essential Only'), button:has-text('Accept All')").first();
    if (await cookieBtn.isVisible()) {
      await cookieBtn.click();
      await desktopPage.waitForTimeout(400);
      console.log("Dismissed cookie consent banner.");
    }
  } catch {
    // banner not blocking
  }

  // Capture Engagement Model (#process)
  const processSection = desktopPage.locator("#process");
  await processSection.evaluate((el) => {
    const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top: y, behavior: 'instant' });
  });
  await desktopPage.waitForTimeout(500);
  await processSection.screenshot({
    path: path.join(outputDir, "desktop-process-section.png"),
  });
  console.log("Captured desktop-process-section.png");

  // Capture Pricing Section (#pricing) - Projects Mode
  const pricingSection = desktopPage.locator("#pricing");
  await pricingSection.evaluate((el) => {
    const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top: y, behavior: 'instant' });
  });
  await desktopPage.waitForTimeout(500);
  await pricingSection.screenshot({
    path: path.join(outputDir, "desktop-pricing-projects.png"),
  });
  console.log("Captured desktop-pricing-projects.png");

  // Switch to Care Retainers
  const careTab = pricingSection.getByRole("tab", { name: "Ongoing Care Subscriptions" });
  await careTab.click();
  await desktopPage.waitForTimeout(500);
  await pricingSection.screenshot({
    path: path.join(outputDir, "desktop-pricing-care-monthly.png"),
  });
  console.log("Captured desktop-pricing-care-monthly.png");

  // Switch to Quarterly
  const quarterlyBtn = pricingSection.getByRole("tab", { name: "Quarterly" });
  await quarterlyBtn.click();
  await desktopPage.waitForTimeout(300);
  await pricingSection.screenshot({
    path: path.join(outputDir, "desktop-pricing-care-quarterly.png"),
  });
  console.log("Captured desktop-pricing-care-quarterly.png");

  // Switch to Yearly
  const yearlyBtn = pricingSection.getByRole("tab", { name: "Yearly" });
  await yearlyBtn.click();
  await desktopPage.waitForTimeout(300);
  await pricingSection.screenshot({
    path: path.join(outputDir, "desktop-pricing-care-yearly.png"),
  });
  console.log("Captured desktop-pricing-care-yearly.png");

  // Capture Footer
  const footerSection = desktopPage.locator("footer");
  await footerSection.scrollIntoViewIfNeeded();
  await desktopPage.waitForTimeout(600);
  await footerSection.screenshot({
    path: path.join(outputDir, "desktop-footer.png"),
  });
  console.log("Captured desktop-footer.png");

  // 2. Mobile 390px
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
  });
  const mobilePage = await mobileContext.newPage();
  console.log("Navigating on mobile (390px)...");
  await mobilePage.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await mobilePage.waitForTimeout(800);

  // Dismiss cookie banner on mobile
  try {
    const mobileCookieBtn = mobilePage.locator("button:has-text('Essential Only'), button:has-text('Accept All')").first();
    if (await mobileCookieBtn.isVisible()) {
      await mobileCookieBtn.click();
      await mobilePage.waitForTimeout(300);
    }
  } catch {}

  const mobileProcess = mobilePage.locator("#process");
  await mobileProcess.evaluate((el) => {
    const y = el.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top: y, behavior: 'instant' });
  });
  await mobilePage.waitForTimeout(400);
  await mobileProcess.screenshot({
    path: path.join(outputDir, "mobile-process-section.png"),
  });
  console.log("Captured mobile-process-section.png");

  const mobilePricing = mobilePage.locator("#pricing");
  await mobilePricing.evaluate((el) => {
    const y = el.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top: y, behavior: 'instant' });
  });
  await mobilePage.waitForTimeout(400);
  await mobilePricing.screenshot({
    path: path.join(outputDir, "mobile-pricing-section.png"),
  });
  console.log("Captured mobile-pricing-section.png");

  const mobileFooter = mobilePage.locator("footer");
  await mobileFooter.scrollIntoViewIfNeeded();
  await mobilePage.waitForTimeout(500);
  await mobileFooter.screenshot({
    path: path.join(outputDir, "mobile-footer.png"),
  });
  console.log("Captured mobile-footer.png");

  await browser.close();
  console.log("All screenshots captured cleanly without cookie obstructions.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
