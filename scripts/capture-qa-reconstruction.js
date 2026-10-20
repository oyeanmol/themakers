const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function main() {
  const outDir = path.join(__dirname, '..', 'qa', 'reconstruction');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  console.log('Launching browser for QA capture...');
  const browser = await chromium.launch({ headless: true, channel: 'msedge' });
  const baseURL = 'http://localhost:3000';

  // 1. Desktop 1440x900 Homepage Viewport & Fullpage
  {
    console.log('Capturing Desktop (1440x900)...');
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(outDir, 'homepage-1440x900.png') });
    await page.screenshot({ path: path.join(outDir, 'homepage-fullpage-1440.png'), fullPage: true });

    // Open Services Mega Menu
    console.log('Capturing Services Mega Menu Open...');
    const servicesBtn = page.locator('button[aria-controls="services-mega-menu"]');
    if (await servicesBtn.count() > 0) {
      await servicesBtn.click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(outDir, 'services-mega-menu-open.png') });
      await page.screenshot({ path: path.join(__dirname, '..', 'qa', 'services-mega-menu', 'desktop-mega-menu-open.png') });
      // Click again to close
      await servicesBtn.click();
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(__dirname, '..', 'qa', 'services-mega-menu', 'desktop-mega-menu-closed.png') });
    }

    // Pricing Section & Toggle
    console.log('Capturing Pricing Toggle States...');
    const pricingSection = page.locator('#pricing');
    if (await pricingSection.count() > 0) {
      await pricingSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(outDir, 'pricing-monthly.png') });

      const yearlyBtn = page.locator('button:has-text("Yearly"), button:has-text("Annual")').first();
      if (await yearlyBtn.count() > 0) {
        await yearlyBtn.click();
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(outDir, 'pricing-yearly.png') });
      }
    }

    // FAQ Section
    console.log('Capturing FAQ States...');
    const faqSection = page.locator('#faq');
    if (await faqSection.count() > 0) {
      await faqSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(outDir, 'faq-closed.png') });

      const firstFaq = page.locator('#faq button').first();
      if (await firstFaq.count() > 0) {
        await firstFaq.click();
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(outDir, 'faq-open.png') });
      }
    }

    // Footer
    console.log('Capturing Footer...');
    const footer = page.locator('footer').first();
    if (await footer.count() > 0) {
      await footer.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(outDir, 'footer.png') });
    }

    await page.close();
  }

  // 2. Tablet 1024x768 Homepage
  {
    console.log('Capturing Tablet (1024x768)...');
    const page = await browser.newPage({ viewport: { width: 1024, height: 768 } });
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(outDir, 'homepage-1024x768.png') });
    await page.close();
  }

  // 3. Mobile 390x844 Homepage & Mobile Accordion
  {
    console.log('Capturing Mobile (390x844)...');
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(outDir, 'homepage-390x844.png') });

    // Open Mobile Menu and Services Accordion
    const hamburger = page.locator('button[aria-label*="menu" i]').first();
    if (await hamburger.count() > 0) {
      await hamburger.click();
      await page.waitForTimeout(400);
      
      const servicesAcc = page.locator('button[aria-expanded]:has-text("Services")').first();
      if (await servicesAcc.count() > 0) {
        await servicesAcc.click();
        await page.waitForTimeout(400);
      }
      await page.screenshot({ path: path.join(outDir, 'mobile-services-accordion.png') });
      await page.screenshot({ path: path.join(__dirname, '..', 'qa', 'services-mega-menu', 'mobile-services-accordion.png') });
    }
    await page.close();
  }

  await browser.close();
  console.log('All QA screenshots captured successfully in qa/reconstruction/!');
}

main().catch(err => {
  console.error('Error capturing QA screenshots:', err);
  process.exit(1);
});
