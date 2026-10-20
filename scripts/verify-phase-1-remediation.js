const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function verifyRemediation() {
  const outputDir = path.join(__dirname, '..', 'qa', 'ui-ux-audit', 'phase-1-remediation');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log('--- Starting Verification of Phase 1 Remediation ---');
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const baseURL = 'http://localhost:3000';

  const results = {
    timestamp: new Date().toISOString(),
    markdownVerification: {},
    contactFormVerification: {},
    overflowVerification: {},
    contrastVerification: {},
    cookieBannerVerification: {},
    touchTargetVerification: {}
  };

  // 1. Verify Markdown Rendering on Works & Blog
  console.log('\n[1/6] Verifying Markdown Rendering...');
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    
    // Check Pawfee House Case Study
    await page.goto(`${baseURL}/works/the-pawfee-house`, { waitUntil: 'networkidle' });
    const pawfeeCheck = await page.evaluate(() => {
      const container = document.querySelector('.markdown-content');
      if (!container) return { containerFound: false };
      const rawText = container.innerText;
      const hasRawHashes = rawText.includes('# The Pawfee') || rawText.includes('## The Challenge');
      const h2Count = container.querySelectorAll('h2').length;
      const h3Count = container.querySelectorAll('h3').length;
      const liCount = container.querySelectorAll('li').length;
      return {
        containerFound: true,
        hasRawHashes,
        h2Count,
        h3Count,
        liCount,
        firstHeadingText: container.querySelector('h2, h3')?.innerText || ''
      };
    });
    await page.locator('.markdown-content').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(outputDir, 'after_work_pawfee_markdown.png') });

    // Check Blog Detail
    await page.goto(`${baseURL}/blog/slow-design-why-rushing-kills-creativity`, { waitUntil: 'networkidle' });
    const blogCheck = await page.evaluate(() => {
      const container = document.querySelector('.markdown-content');
      if (!container) return { containerFound: false };
      const rawText = container.innerText;
      const hasRawHashes = rawText.includes('# Slow Design') || rawText.includes('## The Cost');
      const h2Count = container.querySelectorAll('h2').length;
      const h3Count = container.querySelectorAll('h3').length;
      const liCount = container.querySelectorAll('li').length;
      return {
        containerFound: true,
        hasRawHashes,
        h2Count,
        h3Count,
        liCount,
        firstHeadingText: container.querySelector('h2, h3')?.innerText || ''
      };
    });
    await page.locator('.markdown-content').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(outputDir, 'after_blog_post_markdown.png') });

    results.markdownVerification = { pawfeeCheck, blogCheck };
    console.log('Markdown rendering results:', results.markdownVerification);
    await page.close();
  }

  // 2. Verify Contact Form Field IDs, Names, Programmatic Labels, and Submission
  console.log('\n[2/6] Verifying Contact Form Accessibility & API Submission...');
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(`${baseURL}/contact`, { waitUntil: 'networkidle' });

    const formAudit = await page.evaluate(() => {
      const form = document.querySelector('form');
      if (!form) return { formFound: false };

      const fields = Array.from(form.querySelectorAll('input, select, textarea'));
      const details = fields.map(el => {
        const id = el.id;
        const name = el.name;
        const label = id ? document.querySelector(`label[for="${id}"]`) : null;
        return {
          id,
          name,
          type: el.type,
          required: el.required,
          hasMatchingLabel: !!label,
          labelText: label ? label.innerText.trim() : null
        };
      });

      const allHaveId = details.every(f => f.id && f.id !== '(MISSING_ID)');
      const allHaveName = details.every(f => f.name && f.name !== '(MISSING_NAME)');
      const allHaveLabel = details.every(f => f.hasMatchingLabel);

      return {
        formFound: true,
        fieldCount: fields.length,
        allHaveId,
        allHaveName,
        allHaveLabel,
        details
      };
    });

    // Test form submission against real API
    await page.fill('#contact-name', 'Verification Lead');
    await page.fill('#contact-email', 'verification@themakers.studio');
    await page.fill('#contact-company', 'Audit Quality Corp');
    await page.selectOption('#contact-service', 'Web Development');
    await page.selectOption('#contact-budget', '₹50,000 - ₹1,50,000');
    await page.fill('#contact-message', 'This is an automated verification inquiry testing form submission.');

    await page.screenshot({ path: path.join(outputDir, 'after_contact_form_filled.png') });

    const submitBtn = page.locator('form button[type="submit"]');
    try {
      const [response] = await Promise.all([
        page.waitForResponse(res => res.url().includes('/api/contact'), { timeout: 15000 }),
        submitBtn.click()
      ]);
      await page.waitForTimeout(500);
    } catch (e) {
      console.warn('API response wait note:', e.message);
      await page.waitForTimeout(1000);
    }

    const submissionSuccess = await page.locator('text=Inquiry Received!').isVisible();
    await page.screenshot({ path: path.join(outputDir, 'after_contact_form_submitted.png') });

    results.contactFormVerification = {
      formAudit,
      submissionSuccess
    };
    console.log('Contact form audit result:', results.contactFormVerification);
    await page.close();
  }

  // 3. Verify Horizontal Overflow at 375x812 (and 390x844)
  console.log('\n[3/6] Verifying 375px Compact Mobile Horizontal Overflow...');
  {
    const viewportsToTest = [
      { name: 'compact_375x812', width: 375, height: 812 },
      { name: 'mobile_390x844', width: 390, height: 844 },
      { name: 'desktop_1440x900', width: 1440, height: 900 }
    ];

    const routesToCheck = ['/', '/pricing', '/contact', '/works'];
    const overflowReport = {};

    for (const vp of viewportsToTest) {
      const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
      overflowReport[vp.name] = {};

      for (const route of routesToCheck) {
        await page.goto(`${baseURL}${route}`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(300);

        const overflowCheck = await page.evaluate(() => {
          const scrollW = document.documentElement.scrollWidth;
          const winW = window.innerWidth;
          const bodyW = document.body.scrollWidth;
          return {
            scrollWidth: scrollW,
            winWidth: winW,
            bodyWidth: bodyW,
            hasOverflow: scrollW > winW || bodyW > winW
          };
        });

        overflowReport[vp.name][route] = overflowCheck;

        if (vp.name === 'compact_375x812' && (route === '/' || route === '/pricing')) {
          await page.screenshot({
            path: path.join(outputDir, `after_overflow_${vp.name}_${route === '/' ? 'home' : 'pricing'}.png`),
            fullPage: false
          });
        }
      }
      await page.close();
    }

    results.overflowVerification = overflowReport;
    console.log('Overflow results:', JSON.stringify(overflowReport, null, 2));
  }

  // 4. Verify Measured Text Contrast
  console.log('\n[4/6] Verifying Rendered Text Contrast Ratios...');
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(baseURL, { waitUntil: 'networkidle' });

    const contrastAudit = await page.evaluate(() => {
      function getLuminance(r, g, b) {
        const a = [r, g, b].map(v => {
          v /= 255;
          return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        });
        return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
      }

      function getContrast(rgb1, rgb2) {
        const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
        const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
        const brightest = Math.max(lum1, lum2);
        const darkest = Math.min(lum1, lum2);
        return ((brightest + 0.05) / (darkest + 0.05)).toFixed(2);
      }

      function parseRgb(str) {
        const m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (!m) return { r: 255, g: 255, b: 255 };
        return { r: parseInt(m[1]), g: parseInt(m[2]), b: parseInt(m[3]) };
      }

      const checks = [
        {
          name: 'Hero Eyebrow (#474747 on white card)',
          el: Array.from(document.querySelectorAll('p')).find(p => p.textContent.includes('FOUNDER-LED')),
          bg: { r: 255, g: 255, b: 255 }
        },
        {
          name: 'Hero Subtext (#404040 on white card)',
          el: Array.from(document.querySelectorAll('p')).find(p => p.textContent.includes('TheMakers is a founder-led')),
          bg: { r: 255, g: 255, b: 255 }
        },
        {
          name: 'Services Grid Numbers (#525252 on white)',
          el: document.querySelector('#services span.font-mono'),
          bg: { r: 255, g: 255, b: 255 }
        },
        {
          name: 'Statement Section Text (#A3A3A3 on black)',
          el: Array.from(document.querySelectorAll('span')).find(s => s.textContent.includes('without the noise')),
          bg: { r: 0, g: 0, b: 0 }
        },
        {
          name: 'Footer Muted Text (white/60 on #050505)',
          el: Array.from(document.querySelectorAll('footer span')).find(s => s.textContent.includes('Who We Help')),
          bg: { r: 5, g: 5, b: 5 }
        }
      ];

      return checks.map(c => {
        if (!c.el) return { name: c.name, found: false };
        const color = window.getComputedStyle(c.el).color;
        const rgb = parseRgb(color);
        const ratio = parseFloat(getContrast(rgb, c.bg));
        return {
          name: c.name,
          color,
          contrastRatio: `${ratio}:1`,
          passesWCAGAA: ratio >= 4.5
        };
      });
    });

    results.contrastVerification = contrastAudit;
    console.log('Contrast audit results:', contrastAudit);
    await page.close();
  }

  // 5. Verify Mobile Cookie Banner Footprint
  console.log('\n[5/6] Verifying Mobile Cookie Banner Footprint...');
  {
    const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(2000); // 1500ms delay

    const cookieInfo = await page.evaluate(() => {
      const banner = document.querySelector('div.fixed.bottom-0');
      if (!banner) return { bannerFound: false };
      const rect = banner.getBoundingClientRect();
      const acceptBtn = banner.querySelector('button');
      return {
        bannerFound: true,
        height: Math.round(rect.height),
        width: Math.round(rect.width),
        bottomOffset: Math.round(window.innerHeight - rect.bottom),
        percentOfScreenHeight: `${((rect.height / window.innerHeight) * 100).toFixed(1)}%`
      };
    });

    await page.screenshot({ path: path.join(outputDir, 'after_mobile_cookie_banner.png') });

    // Test accept click
    const acceptBtn = page.locator('button:has-text("Accept All")');
    if (await acceptBtn.count() > 0) {
      await acceptBtn.click();
      await page.waitForTimeout(300);
    }
    const isBannerDismissed = !(await page.locator('text=Cookie & Privacy Preferences').isVisible());

    results.cookieBannerVerification = {
      cookieInfo,
      dismissedAfterClick: isBannerDismissed
    };
    console.log('Cookie banner check:', results.cookieBannerVerification);
    await page.close();
  }

  // 6. Verify Touch Target Sizing on Mobile
  console.log('\n[6/6] Verifying Touch Target Sizes on Mobile 390x844...');
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(baseURL, { waitUntil: 'networkidle' });

    // Hamburger button
    const hamburgerSize = await page.evaluate(() => {
      const btn = document.querySelector('button[aria-label="Open menu"]');
      if (!btn) return null;
      const rect = btn.getBoundingClientRect();
      return { width: Math.round(rect.width), height: Math.round(rect.height) };
    });

    // Open mobile menu
    await page.click('button[aria-label="Open menu"]');
    await page.waitForTimeout(400);

    const mobileMenuLinks = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('div.fixed nav a'));
      return links.slice(0, 5).map(a => {
        const rect = a.getBoundingClientRect();
        return {
          text: a.innerText.trim(),
          width: Math.round(rect.width),
          height: Math.round(rect.height)
        };
      });
    });

    await page.screenshot({ path: path.join(outputDir, 'after_mobile_menu_touch_targets.png') });

    results.touchTargetVerification = {
      hamburgerSize,
      mobileMenuLinks
    };
    console.log('Touch target results:', results.touchTargetVerification);
    await page.close();
  }

  // Write full verification log
  fs.writeFileSync(
    path.join(outputDir, 'verification-results.json'),
    JSON.stringify(results, null, 2)
  );
  console.log(`\nVerification finished! Results written to ${path.join(outputDir, 'verification-results.json')}`);

  await browser.close();
}

verifyRemediation().catch(err => {
  console.error('Verification script error:', err);
  process.exit(1);
});
