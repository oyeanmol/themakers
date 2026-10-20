const { chromium } = require('playwright');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function main() {
  const outputDir = path.join(__dirname, '..', 'qa', 'reconstruction', 'animated-design-club');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log('Testing and capturing animated WebGL shader card...');
  const browser = await chromium.launch({ headless: true, channel: 'msedge' });
  const baseURL = 'http://localhost:3000';

  // Desktop Page
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.addInitScript(() => {
    localStorage.setItem('themakers_cookie_consent', 'accepted');
  });

  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);

  // 1. Full Desktop Hero at t = 0s
  console.log('Capturing frame 1 (t=0s)...');
  await page.screenshot({ path: path.join(outputDir, 'desktop-frame1-t0s.png') });

  // Locate the design club card
  const cardLocator = page.locator('#hero-design-club-card').first();
  if (await cardLocator.count() > 0) {
    await cardLocator.screenshot({ path: path.join(outputDir, 'card-frame1-t0s.png') });
  }

  // 2. Wait 2.5s and capture frame 2 (t = 2.5s) to prove animation
  console.log('Waiting 2.5s to capture frame 2...');
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(outputDir, 'desktop-frame2-t2.5s.png') });
  if (await cardLocator.count() > 0) {
    await cardLocator.screenshot({ path: path.join(outputDir, 'card-frame2-t2.5s.png') });
  }

  // 3. Wait 2.5s and capture frame 3 (t = 5s)
  console.log('Waiting 2.5s to capture frame 3...');
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(outputDir, 'desktop-frame3-t5.0s.png') });
  if (await cardLocator.count() > 0) {
    await cardLocator.screenshot({ path: path.join(outputDir, 'card-frame3-t5.0s.png') });
  }

  // 4. Test hover on CTA button
  const ctaBtn = page.locator('a:has-text("Explore Design Club")').first();
  if (await ctaBtn.count() > 0) {
    console.log('Hovering on Explore Design Club CTA...');
    await ctaBtn.hover();
    await page.waitForTimeout(300);
    await cardLocator.screenshot({ path: path.join(outputDir, 'card-cta-hover.png') });
  }

  await page.close();

  // 5. Mobile Viewport (390x844)
  console.log('Capturing mobile viewport (390x844)...');
  const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobilePage.addInitScript(() => {
    localStorage.setItem('themakers_cookie_consent', 'accepted');
  });
  await mobilePage.goto(baseURL, { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(800);
  await mobilePage.screenshot({ path: path.join(outputDir, 'mobile-hero-shader.png') });

  const mobileCard = mobilePage.locator('#hero-design-club-card').first();
  if (await mobileCard.count() > 0) {
    await mobileCard.screenshot({ path: path.join(outputDir, 'mobile-card-shader.png') });
  }

  await mobilePage.close();
  await browser.close();

  // 6. Generate Side-by-Side Comparison of Reference Card vs Shader Card
  const refCardPath = path.join(__dirname, '..', 'public', 'media', 'hero-club-card.png');
  const impCardPath = path.join(outputDir, 'card-frame2-t2.5s.png');

  if (fs.existsSync(refCardPath) && fs.existsSync(impCardPath)) {
    console.log('Compositing side-by-side card comparison...');
    const cardH = 460;
    const cardW = 380;

    const refBuf = await sharp(refCardPath).resize(cardW, cardH, { fit: 'contain', background: { r: 5, g: 5, b: 5, alpha: 1 } }).toBuffer();
    const impBuf = await sharp(impCardPath).resize(cardW, cardH, { fit: 'contain', background: { r: 5, g: 5, b: 5, alpha: 1 } }).toBuffer();

    await sharp({
      create: {
        width: cardW * 2 + 60,
        height: cardH + 40,
        channels: 4,
        background: { r: 5, g: 5, b: 5, alpha: 1 }
      }
    })
      .composite([
        { input: refBuf, left: 20, top: 20 },
        { input: impBuf, left: cardW + 40, top: 20 }
      ])
      .toFile(path.join(outputDir, 'card-reference-comparison.png'));

    console.log('Saved card-reference-comparison.png!');
  }

  // 7. Generate Animation Timeline Strip (Frame 1 -> Frame 2 -> Frame 3)
  const f1Path = path.join(outputDir, 'card-frame1-t0s.png');
  const f2Path = path.join(outputDir, 'card-frame2-t2.5s.png');
  const f3Path = path.join(outputDir, 'card-frame3-t5.0s.png');

  if (fs.existsSync(f1Path) && fs.existsSync(f2Path) && fs.existsSync(f3Path)) {
    console.log('Compositing animation timeline strip...');
    const w = 340;
    const h = 420;

    const b1 = await sharp(f1Path).resize(w, h, { fit: 'contain', background: { r: 8, g: 8, b: 12, alpha: 1 } }).toBuffer();
    const b2 = await sharp(f2Path).resize(w, h, { fit: 'contain', background: { r: 8, g: 8, b: 12, alpha: 1 } }).toBuffer();
    const b3 = await sharp(f3Path).resize(w, h, { fit: 'contain', background: { r: 8, g: 8, b: 12, alpha: 1 } }).toBuffer();

    await sharp({
      create: {
        width: w * 3 + 40,
        height: h + 20,
        channels: 4,
        background: { r: 8, g: 8, b: 12, alpha: 1 }
      }
    })
      .composite([
        { input: b1, left: 10, top: 10 },
        { input: b2, left: w + 20, top: 10 },
        { input: b3, left: w * 2 + 30, top: 10 }
      ])
      .toFile(path.join(outputDir, 'animation-timeline-strip.png'));

    console.log('Saved animation-timeline-strip.png!');
  }

  console.log('Animated design club QA verification complete!');
}

main().catch(err => {
  console.error('Error testing animated design club card:', err);
  process.exit(1);
});
