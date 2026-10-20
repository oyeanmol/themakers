const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function main() {
  const correctionDir = path.join(__dirname, '..', 'qa', 'reconstruction', 'correction-pass');
  if (!fs.existsSync(correctionDir)) {
    fs.mkdirSync(correctionDir, { recursive: true });
  }

  console.log('Capturing Correction Pass Screenshots across required viewports...');
  const browser = await chromium.launch({ headless: true, channel: 'msedge' });
  const baseURL = 'http://localhost:3000';

  const viewports = [
    { name: 'desktop-1440x900', width: 1440, height: 900 },
    { name: 'laptop-1024x768', width: 1024, height: 768 },
    { name: 'tablet-768x1024', width: 768, height: 1024 },
    { name: 'mobile-390x844', width: 390, height: 844 },
    { name: 'small-mobile-375x812', width: 375, height: 812 },
  ];

  for (const vp of viewports) {
    console.log(`Capturing ${vp.name}...`);
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    await page.addInitScript(() => {
      localStorage.setItem('themakers_cookie_consent', 'accepted');
    });
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);

    // Initial Viewport
    await page.screenshot({ path: path.join(correctionDir, `${vp.name}-hero.png`) });

    // Fullpage
    await page.screenshot({ path: path.join(correctionDir, `${vp.name}-fullpage.png`), fullPage: true });

    // Navigation Menu Capture
    if (vp.width >= 768) {
      const servicesBtn = page.locator('button[aria-controls="services-mega-menu"]').first();
      if (await servicesBtn.count() > 0) {
        await servicesBtn.click();
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(correctionDir, `${vp.name}-mega-menu-open.png`) });
        await servicesBtn.click();
        await page.waitForTimeout(300);
      }
    } else {
      const hamburger = page.locator('button[aria-label*="menu" i]').first();
      if (await hamburger.count() > 0 && await hamburger.isVisible()) {
        await hamburger.click();
        await page.waitForTimeout(400);

        const servicesAcc = page.locator('.fixed button:has-text("Services"), button:has-text("Services")').last();
        if (await servicesAcc.count() > 0 && await servicesAcc.isVisible()) {
          await servicesAcc.click({ force: true });
          await page.waitForTimeout(400);
        }
        await page.screenshot({ path: path.join(correctionDir, `${vp.name}-mobile-accordion.png`) });
      }
    }

    await page.close();
  }

  await browser.close();
  console.log('Correction Pass capture complete! Screenshots saved in qa/reconstruction/correction-pass/.');
}

main().catch(err => {
  console.error('Error during Correction Pass capture:', err);
  process.exit(1);
});
