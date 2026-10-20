const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function main() {
  const diffDir = path.join(__dirname, '..', 'qa', 'reconstruction', 'visual-diff');
  if (!fs.existsSync(diffDir)) {
    fs.mkdirSync(diffDir, { recursive: true });
  }

  const refFull = path.join(__dirname, '..', '..', 'beew-analysis', 'screenshots', 'home-1440px.png');
  const impFull = path.join(__dirname, '..', 'qa', 'reconstruction', 'correction-pass', 'desktop-1440x900-fullpage.png');

  if (!fs.existsSync(refFull) || !fs.existsSync(impFull)) {
    console.error('Source images not found for comparison!');
    return;
  }

  console.log('Generating comprehensive visual diff comparison images...');

  const refMeta = await sharp(refFull).metadata();
  const impMeta = await sharp(impFull).metadata();

  async function createSideBySide(refTop, impTop, height, filename) {
    const safeRefTop = Math.max(0, Math.min(refTop, refMeta.height - height));
    const safeImpTop = Math.max(0, Math.min(impTop, impMeta.height - height));

    const refBuf = await sharp(refFull)
      .extract({ left: 0, top: safeRefTop, width: 1440, height })
      .toBuffer();

    const impBuf = await sharp(impFull)
      .extract({ left: 0, top: safeImpTop, width: Math.min(1440, impMeta.width), height })
      .resize(1440, height)
      .toBuffer();

    await sharp({
      create: {
        width: 2880,
        height,
        channels: 4,
        background: { r: 5, g: 5, b: 5, alpha: 1 }
      }
    })
      .composite([
        { input: refBuf, left: 0, top: 0 },
        { input: impBuf, left: 1440, top: 0 }
      ])
      .toFile(path.join(diffDir, filename));

    console.log(`Saved ${filename}`);
  }

  // 1. Hero Side-by-Side (0 - 900px)
  await createSideBySide(0, 0, 900, 'hero-side-by-side.png');

  // 2. Services Accordion Side-by-Side (Pure White Accordion)
  await createSideBySide(1480, 1370, 800, 'services-side-by-side.png');

  // 3. Selected Works Side-by-Side (Light Grey Mockup Showcase)
  await createSideBySide(2250, 2100, 950, 'works-side-by-side.png');

  // 4. Hero 50% Overlay Diff
  const refHeroBuf = await sharp(refFull).extract({ left: 0, top: 0, width: 1440, height: 900 }).toBuffer();
  const impHeroBuf = await sharp(impFull).extract({ left: 0, top: 0, width: 1440, height: 900 }).toBuffer();
  const impHeroSemiTransparent = await sharp(impHeroBuf).ensureAlpha(0.5).toBuffer();

  await sharp(refHeroBuf)
    .composite([{ input: impHeroSemiTransparent, blend: 'over' }])
    .toFile(path.join(diffDir, 'hero-overlay-diff.png'));

  console.log('Saved hero-overlay-diff.png');
  console.log('Visual diff generation completed successfully!');
}

main().catch(err => {
  console.error('Error generating visual diffs:', err);
  process.exit(1);
});
