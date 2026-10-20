const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function main() {
  const finalDir = path.join(__dirname, '..', 'qa', 'reconstruction', 'final');
  if (!fs.existsSync(finalDir)) {
    fs.mkdirSync(finalDir, { recursive: true });
  }

  console.log('Capturing Final Reconstruction QA Screenshots...');
  const browser = await chromium.launch({ headless: true, channel: 'msedge' });
  const baseURL = 'http://localhost:3000';

  // 1. Desktop 1440x900
  {
    console.log('Capturing Desktop 1440x900...');
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    await page.screenshot({ path: path.join(finalDir, 'homepage-1440x900.png') });
    await page.screenshot({ path: path.join(finalDir, 'homepage-fullpage-1440.png'), fullPage: true });

    // Open Services Mega Menu
    const servicesBtn = page.locator('button[aria-controls="services-mega-menu"]').first();
    if (await servicesBtn.count() > 0) {
      await servicesBtn.click();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(finalDir, 'services-mega-menu-open.png') });
      await servicesBtn.click();
      await page.waitForTimeout(300);
    }

    // Pricing Section
    const pricingSection = page.locator('#pricing');
    if (await pricingSection.count() > 0) {
      await pricingSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(finalDir, 'pricing-monthly.png') });

      const yearlyBtn = page.locator('button:has-text("Yearly"), button:has-text("Annual")').first();
      if (await yearlyBtn.count() > 0) {
        await yearlyBtn.click();
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(finalDir, 'pricing-yearly.png') });
      }
    }

    // FAQ Section
    const faqSection = page.locator('#faq');
    if (await faqSection.count() > 0) {
      await faqSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(finalDir, 'faq-closed.png') });

      const firstFaq = page.locator('#faq button').first();
      if (await firstFaq.count() > 0) {
        await firstFaq.click();
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(finalDir, 'faq-open.png') });
      }
    }

    // Footer
    const footer = page.locator('footer').first();
    if (await footer.count() > 0) {
      await footer.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(finalDir, 'footer.png') });
    }

    await page.close();
  }

  // 2. Tablet 1024x768
  {
    console.log('Capturing Tablet 1024x768...');
    const page = await browser.newPage({ viewport: { width: 1024, height: 768 } });
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(finalDir, 'homepage-1024x768.png') });
    await page.close();
  }

  // 3. Mobile 390x844
  {
    console.log('Capturing Mobile 390x844...');
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(finalDir, 'homepage-390x844.png') });

    const hamburger = page.locator('button[aria-label*="menu" i]').first();
    if (await hamburger.count() > 0) {
      await hamburger.click();
      await page.waitForTimeout(400);

      const servicesAcc = page.locator('button:has-text("Services")').last();
      if (await servicesAcc.count() > 0) {
        await servicesAcc.click({ force: true });
        await page.waitForTimeout(400);
      }
      await page.screenshot({ path: path.join(finalDir, 'mobile-services-accordion.png') });
    }
    await page.close();
  }

  await browser.close();
  console.log('Final QA screenshot capture complete! All files saved in qa/reconstruction/final/.');
}

main().catch(err => {
  console.error('Error during final QA capture:', err);
  process.exit(1);
});
