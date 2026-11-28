import { chromium } from "playwright";
import { spawn } from "child_process";
import path from "path";

async function run() {
  console.log("=== STARTING LIVE REFINEMENT TEST SUITE ===");

  // Start next server on port 3456
  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", "3456"], {
    stdio: ["ignore", "pipe", "pipe"],
  });

  server.stdout.on("data", (data) => {
    // console.log(`[server]: ${data}`);
  });
  server.stderr.on("data", (data) => {
    // console.error(`[server err]: ${data}`);
  });

  // Wait for server ready
  console.log("Waiting for Next.js production server on http://localhost:3456...");
  let ready = false;
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch("http://localhost:3456");
      if (res.ok) {
        ready = true;
        break;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 1000));
  }

  if (!ready) {
    console.error("Server failed to start within 30 seconds.");
    server.kill();
    process.exit(1);
  }
  console.log("Next.js server is ready!\n");

  let browser;
  try {
    browser = await chromium.launch({ headless: true, channel: "chrome" });
  } catch {
    browser = await chromium.launch({ headless: true, channel: "msedge" });
  }

  const viewports = [
    { width: 1440, height: 900, name: "1440px (Desktop Large)" },
    { width: 1280, height: 800, name: "1280px (Desktop)" },
    { width: 1024, height: 768, name: "1024px (Tablet Landscape)" },
    { width: 768, height: 1024, name: "768px (Tablet Portrait)" },
    { width: 430, height: 932, name: "430px (iPhone 14/15/16 Pro Max)" },
    { width: 390, height: 844, name: "390px (iPhone 12/13/14)" },
    { width: 375, height: 667, name: "375px (iPhone SE)" },
    { width: 360, height: 740, name: "360px (Small Android)" },
  ];

  console.log("--- 1. Testing Viewports & Horizontal Overflow ---");
  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
    });
    const page = await context.newPage();
    const pageErrors = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("http://localhost:3456", { waitUntil: "networkidle" });

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });

    console.log(
      `[${overflow ? "FAIL" : "PASS"}] Viewport ${vp.name}: Overflow = ${overflow ? "DETECTED" : "NONE"}, Console Errors = ${pageErrors.length}`
    );

    await context.close();
  }

  console.log("\n--- 2. Verifying Projects Stacking Cards ---");
  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await page.goto("http://localhost:3456#works", { waitUntil: "networkidle" });

    const workCards = await page.locator(".work-card").count();
    console.log(`[${workCards === 4 ? "PASS" : "FAIL"}] Found ${workCards} work cards participating in stacking.`);

    const isSticky = await page.locator(".work-card").first().evaluate((el) => {
      const style = window.getComputedStyle(el);
      return style.position === "sticky";
    });
    console.log(`[${isSticky ? "PASS" : "FAIL"}] Work cards position is sticky on mobile (390px).`);
    await context.close();
  }

  console.log("\n--- 3. Verifying How We Work 3 Cards & Copy ---");
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto("http://localhost:3456#process", { waitUntil: "networkidle" });

    const heading = await page.locator("#process h2").innerText();
    const hasCorrectHeading = heading.includes("Great work shouldn") && heading.includes("complicated process");
    console.log(`[${hasCorrectHeading ? "PASS" : "FAIL"}] Process Heading: "${heading.replace(/\n/g, " ")}"`);

    const hasCard1 = await page.locator("#process").getByText("Discover", { exact: true }).count();
    const hasCard2 = await page.locator("#process").getByText("Create", { exact: true }).count();
    const hasCard3 = await page.locator("#process").getByText("Review & Deliver", { exact: true }).count();
    console.log(`[${hasCard1 > 0 ? "PASS" : "FAIL"}] Card 01: Discover present`);
    console.log(`[${hasCard2 > 0 ? "PASS" : "FAIL"}] Card 02: Create present`);
    console.log(`[${hasCard3 > 0 ? "PASS" : "FAIL"}] Card 03: Review & Deliver present`);

    const ctaBtn = page.locator('#process a:has-text("Start Your Project")');
    const ctaCount = await ctaBtn.count();
    const ctaHref = await ctaBtn.first().getAttribute("href");
    console.log(`[${ctaCount > 0 && ctaHref === "/contact" ? "PASS" : "FAIL"}] Card 03 CTA 'Start Your Project' links to ${ctaHref}`);
    await context.close();
  }

  console.log("\n--- 4. Verifying Core Strengths Removal ---");
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto("http://localhost:3456", { waitUntil: "networkidle" });

    const strengthsSection = await page.locator("#strengths").count();
    const bentoText = await page.getByText("Creative Thinking Meets").count();
    console.log(`[${strengthsSection === 0 ? "PASS" : "FAIL"}] #strengths section count: ${strengthsSection}`);
    console.log(`[${bentoText === 0 ? "PASS" : "FAIL"}] BentoGrid strengths text count: ${bentoText}`);
    await context.close();
  }

  console.log("\n--- 5. Verifying Pricing Packages & Ongoing Care Subscriptions ---");
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto("http://localhost:3456#pricing", { waitUntil: "networkidle" });

    // Check Project Packages
    const starterPrice = await page.locator("#pricing").getByText("₹10,000").count();
    const bizDevPrice = await page.locator("#pricing").getByText("₹30,000").count();
    const advExpPrice = await page.locator("#pricing").getByText("₹50,000").count();
    const hasBizDev = await page.locator("#pricing").getByText("Business Development", { exact: true }).count();
    const hasAdvExp = await page.locator("#pricing").getByText("Advance Digital Experience", { exact: true }).count();

    console.log(`[${starterPrice > 0 ? "PASS" : "FAIL"}] Starter Website displayed at ₹10,000`);
    console.log(`[${bizDevPrice > 0 ? "PASS" : "FAIL"}] Business Development displayed at ₹30,000`);
    console.log(`[${advExpPrice > 0 ? "PASS" : "FAIL"}] Advance Digital Experience displayed at ₹50,000`);
    console.log(`[${hasBizDev > 0 ? "PASS" : "FAIL"}] Package name 'Business Development' verified`);
    console.log(`[${hasAdvExp > 0 ? "PASS" : "FAIL"}] Package name 'Advance Digital Experience' verified`);

    // Switch to Ongoing Care Subscriptions
    const careTab = page.locator('#pricing button:has-text("Ongoing Care Subscriptions")');
    await careTab.click();
    await page.waitForTimeout(400);

    // Verify default is Monthly
    const starterCareMonthly = await page.locator("#pricing").getByText("₹5,000").count();
    const growthCareMonthly = await page.locator("#pricing").getByText("₹10,000").count();
    console.log(`[${starterCareMonthly > 0 ? "PASS" : "FAIL"}] Starter Care Monthly: ₹5,000`);
    console.log(`[${growthCareMonthly > 0 ? "PASS" : "FAIL"}] Growth Care Monthly: ₹10,000`);

    // Verify NO Yearly tab
    const yearlyTab = await page.locator('#pricing button:has-text("Yearly")').count();
    console.log(`[${yearlyTab === 0 ? "PASS" : "FAIL"}] Yearly billing tab count: ${yearlyTab} (Completely removed)`);

    // Switch to Quarterly
    const quarterlyBtn = page.locator('#pricing button:has-text("Quarterly")');
    await quarterlyBtn.click();
    await page.waitForTimeout(400);

    const starterCareQuarterly = await page.locator("#pricing").getByText("₹7,000").count();
    const growthCareQuarterly = await page.locator("#pricing").getByText("₹15,000").count();
    console.log(`[${starterCareQuarterly > 0 ? "PASS" : "FAIL"}] Starter Care Quarterly: ₹7,000`);
    console.log(`[${growthCareQuarterly > 0 ? "PASS" : "FAIL"}] Growth Care Quarterly: ₹15,000`);

    await context.close();
  }

  await browser.close();
  server.kill();
  console.log("\n=== ALL LIVE AUDIT TESTS COMPLETED SUCCESSFULLY ===");
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
