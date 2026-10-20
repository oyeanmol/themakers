const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function main() {
  const outDir = path.join(__dirname, '..', 'qa', 'reconstruction');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  console.log('Starting Visual Audit Browser Session...');
  const browser = await chromium.launch({ headless: true, channel: 'msedge' });
  const baseURL = 'http://localhost:3000';

  // 1. Desktop Viewport Audit (1440x900)
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Capture Header & Hero
  await page.screenshot({ path: path.join(outDir, 'audit-01-hero-1440.png') });

  // Open Services Mega Menu
  const servicesBtn = page.locator('button[aria-controls="services-mega-menu"]').first();
  if (await servicesBtn.count() > 0) {
    await servicesBtn.click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'audit-02-mega-menu-open.png') });
    await servicesBtn.click();
    await page.waitForTimeout(300);
  }

  // Scroll and capture Hero Visual Wall
  const heroWall = page.locator('section').nth(1);
  if (await heroWall.count() > 0) {
    await heroWall.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'audit-03-hero-wall.png') });
  }

  // Scroll to Selected Works section and capture individual cards
  const worksSection = page.locator('#works');
  if (await worksSection.count() > 0) {
    await worksSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'audit-04-works-header.png') });

    // Capture project cards by scrolling down incrementally
    for (let i = 0; i < 6; i++) {
      await page.mouse.wheel(0, 700);
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(outDir, `audit-05-works-card-${i + 1}.png`) });
    }
  }

  // Pricing Section & Toggle Verification
  const pricingSection = page.locator('#pricing');
  if (await pricingSection.count() > 0) {
    await pricingSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'audit-06-pricing-monthly.png') });

    const yearlyBtn = page.locator('button:has-text("Yearly"), button:has-text("Annual")').first();
    if (await yearlyBtn.count() > 0) {
      await yearlyBtn.click();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(outDir, 'audit-07-pricing-yearly.png') });
    }
  }

  // FAQ Accordion Verification
  const faqSection = page.locator('#faq');
  if (await faqSection.count() > 0) {
    await faqSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'audit-08-faq-closed.png') });

    const firstFaq = page.locator('#faq button').first();
    if (await firstFaq.count() > 0) {
      await firstFaq.click();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(outDir, 'audit-09-faq-open.png') });
    }
  }

  // Footer Verification
  const footer = page.locator('footer').first();
  if (await footer.count() > 0) {
    await footer.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'audit-10-footer.png') });
  }

  await page.close();

  // 2. Mobile Viewport Audit (390x844)
  const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobilePage.goto(baseURL, { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(800);
  await mobilePage.screenshot({ path: path.join(outDir, 'audit-11-mobile-hero-390.png') });

  const hamburger = mobilePage.locator('button[aria-label*="menu" i]').first();
  if (await hamburger.count() > 0) {
    await hamburger.click();
    await mobilePage.waitForTimeout(400);

    const servicesAcc = mobilePage.locator('button:has-text("Services")').last();
    if (await servicesAcc.count() > 0) {
      await servicesAcc.click({ force: true });
      await mobilePage.waitForTimeout(400);
    }
    await mobilePage.screenshot({ path: path.join(outDir, 'audit-12-mobile-services-accordion.png') });
  }

  await mobilePage.close();
  await browser.close();
  console.log('Visual audit browser session complete! All screenshots saved in qa/reconstruction/.');
}

main().catch(err => {
  console.error('Error during visual audit session:', err);
  process.exit(1);
});
