const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function main() {
  const outputDir = path.join(__dirname, '..', 'qa', 'ui-ux-audit', 'phase-3-implementation');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true
  });

  const baseURL = 'http://localhost:3000';
  const results = {
    timestamp: new Date().toISOString(),
    tests: {}
  };

  console.log('--- Starting Phase 3 Implementation Verification ---');

  // 1. Verify Hero Messaging & Dribbble SVG (Desktop 1440x900)
  console.log('\n[1/5] Verifying Hero Messaging & Elements on Desktop 1440x900...');
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const consoleErrors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    const hero = page.locator('section').first();
    const eyebrowText = await page.locator('text=FOUNDER-LED CREATIVE & TECHNOLOGY PARTNER').isVisible();
    const h1Text = await page.locator('h1').innerText();
    const subtext = await page.locator('text=TheMakers is a founder-led creative and technology studio').isVisible();
    
    // Check Dribbble SVG
    const dribbbleSvg = await page.locator('text=Dribbble').locator('..').locator('..').locator('svg').count();
    const hasBasketballEmoji = (await page.locator('section').first().innerText()).includes('🏀');

    // Check right column cards
    const studioAccessCard = await page.getByText('STUDIO ACCESS', { exact: true }).isVisible();
    const studioAccessHeading = await page.locator('text=Design & Dev Velocity').isVisible();
    const showcaseCard = await page.locator('text=STUDIO SPECULATIVE BUILD').first().isVisible();
    const anekCardLink = await page.locator('a[href="/works/anek-saree"]').count();

    await hero.screenshot({ path: path.join(outputDir, 'after_hero_desktop_1440.png') });

    // Dribbble badge screenshot
    const dribbbleBadge = page.locator('text=Dribbble').locator('..').locator('..');
    if (await dribbbleBadge.count() > 0) {
      await dribbbleBadge.first().screenshot({ path: path.join(outputDir, 'after_dribbble_badge.png') });
    }

    results.tests.heroDesktop = {
      eyebrowTextVisible: eyebrowText,
      h1Content: h1Text.replace(/\n/g, ' '),
      subtextVisible: subtext,
      dribbbleSvgPresent: dribbbleSvg > 0,
      hasBasketballEmoji: hasBasketballEmoji,
      studioAccessCardVisible: studioAccessCard,
      studioAccessHeadingVisible: studioAccessHeading,
      showcaseCardVisible: showcaseCard,
      anekCardLinkCount: anekCardLink,
      consoleErrors
    };
    console.log('Hero Desktop Results:', results.tests.heroDesktop);
    await page.close();
  }

  // 2. Verify Statement Section & Visual Rhythm
  console.log('\n[2/5] Verifying Statement Section & Visual Rhythm...');
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);

    const statementText = await page.locator('text=your senior design & engineering team').isVisible();
    const statementSection = page.locator('text=Think of us as').locator('..').locator('..').locator('..');
    await statementSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await statementSection.screenshot({ path: path.join(outputDir, 'after_statement_section.png') });

    results.tests.statementSection = {
      engineeringCopyVisible: statementText
    };
    console.log('Statement Section Results:', results.tests.statementSection);
    await page.close();
  }

  // 3. Verify Portfolio Taxonomy Badges on / and /works and /works/[slug]
  console.log('\n[3/5] Verifying Portfolio Taxonomy Badges...');
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(`${baseURL}/works`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    await page.screenshot({ path: path.join(outputDir, 'after_works_page_badges.png') });

    const commissionedBadges = await page.locator('text=COMMISSIONED CLIENT WORK').count();
    const speculativeBadges = await page.locator('text=STUDIO SPECULATIVE BUILD').count();
    const sampleBadges = await page.locator('text=SAMPLE').count();

    // Check detail page for Anek Saree
    await page.goto(`${baseURL}/works/anek-saree`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    const anekSpeculative = await page.locator('text=STUDIO SPECULATIVE BUILD').first().isVisible();
    const anekSample = await page.locator('text=SAMPLE').count();
    await page.screenshot({ path: path.join(outputDir, 'after_works_anek_detail.png') });

    // Check detail page for Pawfee House
    await page.goto(`${baseURL}/works/the-pawfee-house`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    const pawfeeCommissioned = await page.locator('text=COMMISSIONED CLIENT WORK').first().isVisible();
    await page.screenshot({ path: path.join(outputDir, 'after_works_pawfee_detail.png') });

    // Check homepage SelectedWorks section
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    const worksSection = page.locator('#works');
    if (await worksSection.count() > 0) {
      await worksSection.screenshot({ path: path.join(outputDir, 'after_selected_works_desktop.png') });
    }

    results.tests.portfolioTaxonomy = {
      commissionedBadgesOnWorksPage: commissionedBadges,
      speculativeBadgesOnWorksPage: speculativeBadges,
      sampleBadgesCount: sampleBadges,
      anekDetailSpeculativeVisible: anekSpeculative,
      anekDetailSampleCount: anekSample,
      pawfeeDetailCommissionedVisible: pawfeeCommissioned
    };
    console.log('Portfolio Taxonomy Results:', results.tests.portfolioTaxonomy);
    await page.close();
  }

  // 4. Verify Responsive Hero on Mobile 390x844 & 375x812
  console.log('\n[4/5] Verifying Mobile Viewports (390x844 & 375x812)...');
  {
    // 390x844
    const page390 = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page390.goto(baseURL, { waitUntil: 'networkidle' });
    await page390.waitForTimeout(800);
    const hero390 = page390.locator('section').first();
    await hero390.screenshot({ path: path.join(outputDir, 'after_hero_mobile_390.png') });
    await page390.close();

    // 375x812
    const page375 = await browser.newPage({ viewport: { width: 375, height: 812 } });
    await page375.goto(baseURL, { waitUntil: 'networkidle' });
    await page375.waitForTimeout(800);
    const hero375 = page375.locator('section').first();
    await hero375.screenshot({ path: path.join(outputDir, 'after_hero_mobile_375.png') });
    await page375.close();
  }

  // 5. Verify Document Overflow at 375px
  console.log('\n[5/5] Verifying 375px Horizontal Document Overflow Across Modified Routes...');
  {
    const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
    const routesToTest = ['/', '/works', '/works/the-pawfee-house', '/works/anek-saree'];
    const overflowReport = {};

    for (const route of routesToTest) {
      await page.goto(`${baseURL}${route}`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(500);

      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        winWidth: window.innerWidth,
        bodyWidth: document.body.scrollWidth,
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth
      }));
      overflowReport[route] = metrics;
    }

    results.tests.horizontalOverflow375 = overflowReport;
    console.log('Horizontal Overflow Report (375px):', overflowReport);
    await page.close();
  }

  await browser.close();

  // Save verification results JSON
  fs.writeFileSync(
    path.join(outputDir, 'verification-results.json'),
    JSON.stringify(results, null, 2)
  );

  console.log('\nVerification completed! All results written to:');
  console.log(path.join(outputDir, 'verification-results.json'));
}

main().catch(err => {
  console.error('Verification failed:', err);
  process.exit(1);
});
