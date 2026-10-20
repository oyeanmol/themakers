const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function runAudit() {
  const baseDir = path.join(__dirname, '..', 'qa', 'ui-ux-audit');
  const evidenceDir = path.join(baseDir, 'evidence');
  if (!fs.existsSync(evidenceDir)) {
    fs.mkdirSync(evidenceDir, { recursive: true });
  }

  console.log('--- Starting Comprehensive UI/UX Audit Execution ---');
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const baseURL = 'http://localhost:3000';

  const viewports = [
    { name: 'desktop_1440x900', width: 1440, height: 900 },
    { name: 'laptop_1024x768', width: 1024, height: 768 },
    { name: 'tablet_768x1024', width: 768, height: 1024 },
    { name: 'mobile_390x844', width: 390, height: 844 },
    { name: 'small_mobile_375x812', width: 375, height: 812 }
  ];

  const routes = [
    { name: 'home', path: '/' },
    { name: 'services_index', path: '/services' },
    { name: 'service_web_dev', path: '/services/web-development' },
    { name: 'works_index', path: '/works' },
    { name: 'work_pawfee', path: '/works/the-pawfee-house' },
    { name: 'work_anek', path: '/works/anek-saree' },
    { name: 'process', path: '/process' },
    { name: 'pricing', path: '/pricing' },
    { name: 'about', path: '/about' },
    { name: 'blog_index', path: '/blog' },
    { name: 'blog_post', path: '/blog/slow-design-why-rushing-kills-creativity' },
    { name: 'faq', path: '/faq' },
    { name: 'contact', path: '/contact' },
    { name: 'privacy', path: '/legal/privacy' },
    { name: 'cookie_policy', path: '/legal/cookie-policy' },
    { name: 'not_found', path: '/non-existent-page-test-404' }
  ];

  const auditLog = {
    timestamp: new Date().toISOString(),
    viewportsTested: viewports,
    consoleErrors: [],
    failedRequests: [],
    overflowIssues: [],
    interactionResults: {},
    contrastSamples: [],
    formAccessibility: {},
    brokenLinks: []
  };

  // Helper to create page with log listeners
  async function createAuditPage(vp) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1
    });
    const page = await context.newPage();

    page.on('console', msg => {
      if (msg.type() === 'error') {
        auditLog.consoleErrors.push({
          viewport: vp.name,
          url: page.url(),
          text: msg.text()
        });
      }
    });

    page.on('requestfailed', request => {
      auditLog.failedRequests.push({
        viewport: vp.name,
        url: request.url(),
        failure: request.failure()?.errorText
      });
    });

    return { context, page };
  }

  // 1. Audit Viewports & Routes for Overflow & Screenshots
  for (const vp of viewports) {
    console.log(`\nTesting Viewport: ${vp.name} (${vp.width}x${vp.height})`);
    const { context, page } = await createAuditPage(vp);

    for (const r of routes) {
      const targetUrl = `${baseURL}${r.path}`;
      try {
        const response = await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 15000 });
        const status = response ? response.status() : 'no-response';

        // Check horizontal overflow
        const overflow = await page.evaluate(() => {
          const docWidth = document.documentElement.offsetWidth;
          const scrollWidth = document.documentElement.scrollWidth;
          const bodyScrollWidth = document.body.scrollWidth;
          const winWidth = window.innerWidth;
          const hasOverflow = scrollWidth > winWidth || bodyScrollWidth > winWidth;
          
          let offendingElements = [];
          if (hasOverflow) {
            document.querySelectorAll('*').forEach(el => {
              const rect = el.getBoundingClientRect();
              if (rect.right > winWidth + 2) {
                offendingElements.push({
                  tag: el.tagName,
                  id: el.id,
                  className: el.className ? String(el.className).substring(0, 50) : '',
                  right: rect.right,
                  winWidth
                });
              }
            });
          }
          return { hasOverflow, scrollWidth, winWidth, offendingCount: offendingElements.length, sample: offendingElements.slice(0, 3) };
        });

        if (overflow.hasOverflow) {
          auditLog.overflowIssues.push({
            viewport: vp.name,
            route: r.path,
            details: overflow
          });
          console.warn(`[OVERFLOW] ${vp.name} on ${r.path}: scrollWidth=${overflow.scrollWidth} > winWidth=${overflow.winWidth}`);
        }

        // Capture key route screenshots for evidence
        const captureScreenshots = (
          (vp.name === 'desktop_1440x900' && ['home', 'services_index', 'work_pawfee', 'pricing', 'contact', 'blog_post'].includes(r.name)) ||
          (vp.name === 'mobile_390x844' && ['home', 'services_index', 'work_pawfee', 'pricing', 'contact', 'blog_post'].includes(r.name)) ||
          (vp.name === 'tablet_768x1024' && ['home', 'pricing', 'contact'].includes(r.name)) ||
          (vp.name === 'laptop_1024x768' && ['home'].includes(r.name)) ||
          (vp.name === 'small_mobile_375x812' && ['home', 'contact'].includes(r.name))
        );

        if (captureScreenshots) {
          const filename = `${vp.name}_${r.name}.png`;
          await page.screenshot({ path: path.join(evidenceDir, filename), fullPage: false });
          if (r.name === 'home' && (vp.name === 'desktop_1440x900' || vp.name === 'mobile_390x844')) {
            await page.screenshot({ path: path.join(evidenceDir, `${vp.name}_home_fullpage.png`), fullPage: true });
          }
        }
      } catch (err) {
        console.error(`Error loading ${targetUrl} in ${vp.name}:`, err.message);
      }
    }
    await context.close();
  }

  // 2. Interactive Feature Tests on Desktop 1440x900
  console.log('\n--- Running Interactive Tests (Desktop) ---');
  {
    const { context, page } = await createAuditPage(viewports[0]);
    await page.goto(baseURL, { waitUntil: 'networkidle' });

    // A. Mega Menu Interaction
    console.log('Testing Desktop Services Mega Menu...');
    const servicesTrigger = page.locator('header nav button[aria-controls="services-mega-menu"]').first();
    const isMegaMenuTriggerFound = await servicesTrigger.count() > 0;
    
    if (isMegaMenuTriggerFound) {
      await servicesTrigger.click();
      await page.waitForTimeout(400);
      const isMegaMenuVisible = await page.locator('#services-mega-menu').isVisible();
      await page.screenshot({ path: path.join(evidenceDir, 'desktop_mega_menu_open.png') });

      // Test Escape Key Dismissal
      await page.keyboard.press('Escape');
      await page.waitForTimeout(300);
      const isMegaMenuClosedByEsc = !(await page.locator('#services-mega-menu').isVisible());

      auditLog.interactionResults.megaMenu = {
        triggerFound: true,
        openedOnClick: isMegaMenuVisible,
        dismissedByEscape: isMegaMenuClosedByEsc
      };
      console.log('Mega menu test results:', auditLog.interactionResults.megaMenu);
    } else {
      auditLog.interactionResults.megaMenu = { triggerFound: false };
    }

    // B. Pricing Toggle Interaction
    console.log('Testing Pricing Toggle on Homepage...');
    const pricingSection = page.locator('#pricing');
    if (await pricingSection.count() > 0) {
      await pricingSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      const monthlyPriceText = await page.locator('#pricing .text-4xl').first().textContent();

      const yearlyToggle = page.locator('#pricing button:has-text("Yearly"), #pricing button:has-text("Annual")').first();
      let yearlyPriceText = null;
      if (await yearlyToggle.count() > 0) {
        await yearlyToggle.click();
        await page.waitForTimeout(400);
        yearlyPriceText = await page.locator('#pricing .text-4xl').first().textContent();
        await page.screenshot({ path: path.join(evidenceDir, 'desktop_pricing_yearly.png') });
      }

      auditLog.interactionResults.pricing = {
        found: true,
        monthlyPriceText,
        yearlyPriceText,
        priceUpdated: monthlyPriceText !== yearlyPriceText
      };
      console.log('Pricing interaction:', auditLog.interactionResults.pricing);
    }

    // C. FAQ Accordion Interaction
    console.log('Testing FAQ Accordion...');
    const faqSection = page.locator('#faq');
    if (await faqSection.count() > 0) {
      await faqSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      
      const faqButtons = page.locator('#faq button');
      const faqCount = await faqButtons.count();
      const firstFaqExpandedBefore = await faqButtons.first().getAttribute('aria-expanded');
      
      // Click second FAQ
      if (faqCount > 1) {
        await faqButtons.nth(1).click();
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(evidenceDir, 'desktop_faq_accordion_opened.png') });
      }

      auditLog.interactionResults.faq = {
        faqCount,
        firstFaqExpandedDefault: firstFaqExpandedBefore
      };
    }

    // D. Cookie Consent Banner
    console.log('Testing Cookie Consent Banner...');
    // Clear cookies/localStorage to trigger banner
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(2000); // banner has 1500ms delay
    
    const cookieBanner = page.locator('text=Cookie & Privacy Preferences');
    const isCookieBannerVisible = await cookieBanner.count() > 0 && await cookieBanner.first().isVisible();
    if (isCookieBannerVisible) {
      await page.screenshot({ path: path.join(evidenceDir, 'desktop_cookie_banner.png') });
      const acceptBtn = page.locator('button:has-text("Accept All")');
      if (await acceptBtn.count() > 0) {
        await acceptBtn.click();
        await page.waitForTimeout(400);
      }
    }
    auditLog.interactionResults.cookieBanner = {
      visibleAfter1500ms: isCookieBannerVisible
    };

    // E. Keyboard Focus Navigation (Tab navigation)
    console.log('Testing Keyboard Tab Navigation & Focus Rings...');
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    let focusedElements = [];
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press('Tab');
      const focusInfo = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const style = window.getComputedStyle(el);
        return {
          tag: el.tagName,
          text: el.innerText ? el.innerText.substring(0, 30).trim() : '',
          outline: style.outline,
          outlineWidth: style.outlineWidth,
          outlineColor: style.outlineColor,
          outlineStyle: style.outlineStyle
        };
      });
      if (focusInfo) focusedElements.push(focusInfo);
    }
    auditLog.interactionResults.keyboardFocusSamples = focusedElements;

    await context.close();
  }

  // 3. Mobile Navigation & Touch Interactions on Mobile 390x844
  console.log('\n--- Running Mobile Navigation Tests ---');
  {
    const { context, page } = await createAuditPage(viewports[3]); // 390x844
    await page.goto(baseURL, { waitUntil: 'networkidle' });

    const menuToggle = page.locator('button[aria-label="Open menu"], header button.md\\:hidden').first();
    const isMenuToggleFound = await menuToggle.count() > 0;

    if (isMenuToggleFound) {
      console.log('Opening mobile menu...');
      await menuToggle.click();
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(evidenceDir, 'mobile_menu_open.png') });

      // Check Services accordion inside mobile menu
      const mobileServicesAccordion = page.locator('div.fixed button:has-text("Services")').first();
      if (await mobileServicesAccordion.count() > 0) {
        await mobileServicesAccordion.click();
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(evidenceDir, 'mobile_menu_services_expanded.png') });
      }

      auditLog.interactionResults.mobileMenu = {
        toggleFound: true,
        accordionFound: await mobileServicesAccordion.count() > 0
      };
    } else {
      auditLog.interactionResults.mobileMenu = { toggleFound: false };
    }

    // Touch targets audit on mobile
    const touchTargetAudit = await page.evaluate(() => {
      const interactiveEls = Array.from(document.querySelectorAll('a, button, input, select'));
      let smallTargets = [];
      interactiveEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          if (rect.width < 44 || rect.height < 44) {
            smallTargets.push({
              tag: el.tagName,
              text: el.innerText ? el.innerText.substring(0, 25).trim() : el.getAttribute('aria-label') || '',
              width: Math.round(rect.width),
              height: Math.round(rect.height)
            });
          }
        }
      });
      return { totalInteractive: interactiveEls.length, smallTargetsCount: smallTargets.length, sample: smallTargets.slice(0, 10) };
    });
    auditLog.interactionResults.touchTargetAudit = touchTargetAudit;

    await context.close();
  }

  // 4. Contact Form Validation & Usability Audit
  console.log('\n--- Running Contact Form Usability & Validation Test ---');
  {
    const { context, page } = await createAuditPage(viewports[0]);
    await page.goto(`${baseURL}/contact`, { waitUntil: 'networkidle' });

    // Check Form Labels & Inputs programmatic association
    const formAudit = await page.evaluate(() => {
      const form = document.querySelector('form');
      if (!form) return { formFound: false };

      const inputs = Array.from(form.querySelectorAll('input, select, textarea'));
      const analysis = inputs.map(inp => {
        const id = inp.id;
        const name = inp.name;
        const type = inp.type;
        const required = inp.required;
        const label = id ? document.querySelector(`label[for="${id}"]`) : null;
        const ariaLabel = inp.getAttribute('aria-label');
        const ariaLabelledby = inp.getAttribute('aria-labelledby');
        const placeholder = inp.placeholder;

        return {
          type,
          id: id || '(MISSING_ID)',
          name: name || '(MISSING_NAME)',
          hasProgrammaticLabel: !!label || !!ariaLabel || !!ariaLabelledby,
          placeholder: placeholder || ''
        };
      });

      return { formFound: true, totalInputs: inputs.length, inputAnalysis: analysis };
    });
    auditLog.formAccessibility = formAudit;
    console.log('Form accessibility evaluation:', formAudit);

    // Test submitting empty required inputs
    const submitBtn = page.locator('form button[type="submit"]').first();
    if (await submitBtn.count() > 0) {
      await submitBtn.click();
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(evidenceDir, 'contact_form_empty_submit.png') });
    }

    await context.close();
  }

  // 5. Work & Blog Detail Raw Markdown Verification
  console.log('\n--- Verifying Case Study & Blog Detail Rendering ---');
  {
    const { context, page } = await createAuditPage(viewports[0]);
    
    // Check Pawfee House case study
    await page.goto(`${baseURL}/works/the-pawfee-house`, { waitUntil: 'networkidle' });
    const pawfeeRawMdFound = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('# The Pawfee House') || text.includes('## The Challenge');
    });
    await page.screenshot({ path: path.join(evidenceDir, 'work_pawfee_raw_md_check.png') });

    // Check Blog post
    await page.goto(`${baseURL}/blog/slow-design-why-rushing-kills-creativity`, { waitUntil: 'networkidle' });
    const blogRawMdFound = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('# Slow Design') || text.includes('## The Cost of Design Debt');
    });
    await page.screenshot({ path: path.join(evidenceDir, 'blog_detail_raw_md_check.png') });

    auditLog.rawMarkdownBug = {
      pawfeeCaseStudyShowsRawHashes: pawfeeRawMdFound,
      blogPostShowsRawHashes: blogRawMdFound
    };
    console.log('Raw markdown inspection:', auditLog.rawMarkdownBug);

    await context.close();
  }

  // 6. Contrast & Color Evaluation
  console.log('\n--- Sampling Color & Text Contrast ---');
  {
    const { context, page } = await createAuditPage(viewports[0]);
    await page.goto(baseURL, { waitUntil: 'networkidle' });

    const contrastSamples = await page.evaluate(() => {
      // Helper to calculate luminance
      function getLuminance(r, g, b) {
        const a = [r, g, b].map(v => {
          v /= 255;
          return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        });
        return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
      }
      function parseRgb(colorStr) {
        const m = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (!m) return null;
        return { r: parseInt(m[1]), g: parseInt(m[2]), b: parseInt(m[3]), a: m[4] !== undefined ? parseFloat(m[4]) : 1 };
      }

      const elementsToCheck = [
        { desc: 'Hero Eyebrow (#737373 on white card)', find: () => Array.from(document.querySelectorAll('p')).find(p => p.textContent.includes('FOUNDER-LED')) },
        { desc: 'Hero Subtext (#555555 on white card)', find: () => Array.from(document.querySelectorAll('p')).find(p => p.textContent.includes('TheMakers is a founder-led')) },
        { desc: 'Services Number (#888888 on white)', find: () => document.querySelector('#services span.font-mono') },
        { desc: 'Comparison Table Headers (white/50 on black)', find: () => document.querySelector('table th') },
        { desc: 'Footer Copyright (white/50 on black)', find: () => Array.from(document.querySelectorAll('footer p')).find(p => p.textContent.includes('rights reserved')) },
        { desc: 'Navbar link text (white/80 on black)', find: () => document.querySelector('header nav a') }
      ];

      return elementsToCheck.map(item => {
        const el = item.find ? item.find() : null;
        if (!el) return { desc: item.desc, found: false };
        const style = window.getComputedStyle(el);
        return {
          desc: item.desc,
          found: true,
          color: style.color,
          fontSize: style.fontSize,
          fontWeight: style.fontWeight
        };
      });
    });
    auditLog.contrastSamples = contrastSamples;

    await context.close();
  }

  // Save audit log to file
  fs.writeFileSync(
    path.join(baseDir, 'audit-execution-results.json'),
    JSON.stringify(auditLog, null, 2)
  );
  console.log(`\nAudit completed successfully! Results written to ${path.join(baseDir, 'audit-execution-results.json')}`);

  await browser.close();
}

runAudit().catch(err => {
  console.error('Audit script failed:', err);
  process.exit(1);
});
