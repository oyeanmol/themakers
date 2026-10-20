const { chromium } = require('playwright');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function main() {
  const outputDir = path.join(__dirname, '..', 'qa', 'reconstruction', 'gradient-enhancement');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log('Capturing Gradient Enhancement pass screenshots...');
  const browser = await chromium.launch({ headless: true, channel: 'msedge' });
  const baseURL = 'http://localhost:3000';

  const viewports = [
    { name: 'desktop-1440x900', width: 1440, height: 900 },
    { name: 'mobile-390x844', width: 390, height: 844 },
  ];

  for (const vp of viewports) {
    console.log(`Capturing ${vp.name}...`);
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    await page.addInitScript(() => {
      localStorage.setItem('themakers_cookie_consent', 'accepted');
    });
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);

    // Initial Viewport Hero
    await page.screenshot({ path: path.join(outputDir, `${vp.name}-hero.png`) });

    // Fullpage
    await page.screenshot({ path: path.join(outputDir, `${vp.name}-fullpage.png`), fullPage: true });

    await page.close();
  }

  await browser.close();
  console.log('Screenshots saved. Now generating side-by-side comparisons with reference...');

  const refFull = path.join(__dirname, '..', '..', 'beew-analysis', 'screenshots', 'home-1440px.png');
  const impHero = path.join(outputDir, 'desktop-1440x900-hero.png');

  if (fs.existsSync(refFull) && fs.existsSync(impHero)) {
    const refBuf = await sharp(refFull).extract({ left: 0, top: 0, width: 1440, height: 900 }).toBuffer();
    const impBuf = await sharp(impHero).resize(1440, 900, { fit: 'cover' }).toBuffer();

    await sharp({
      create: {
        width: 2880,
        height: 900,
        channels: 4,
        background: { r: 5, g: 5, b: 5, alpha: 1 }
      }
    })
      .composite([
        { input: refBuf, left: 0, top: 0 },
        { input: impBuf, left: 1440, top: 0 }
      ])
      .toFile(path.join(outputDir, 'hero-side-by-side-comparison.png'));

    // 50% overlay
    const impSemi = await sharp(impBuf).ensureAlpha(0.5).toBuffer();
    await sharp(refBuf)
      .composite([{ input: impSemi, blend: 'over' }])
      .toFile(path.join(outputDir, 'hero-overlay-comparison.png'));

    console.log('Saved side-by-side and overlay comparison images in qa/reconstruction/gradient-enhancement/!');
  }
}

main().catch(err => {
  console.error('Error in capture-gradient-enhancement:', err);
  process.exit(1);
});
