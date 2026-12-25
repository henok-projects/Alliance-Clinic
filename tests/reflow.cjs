const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const base = "http://127.0.0.1:3078";
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({
      viewport: { width: 640, height: 400 },
      deviceScaleFactor: 2,
    });
    const xml = await (await fetch(base + "/sitemap.xml")).text();
    const paths = Array.from(
      xml.matchAll(/<loc>([^<]+)<\/loc>/g),
      (m) => new URL(m[1]).pathname,
    );
    assert.equal(new Set(paths).size, 30);
    for (const path of paths) {
      await page.goto(base + path);
      await page.evaluate(() => document.fonts.ready);
      assert(
        await page.evaluate(() =>
          ["main", "header", "footer"].every(
            (q) => document.querySelector(q).scrollWidth <= innerWidth + 1,
          ),
        ),
        path,
      );
    }
    console.log("30 routes passed 1280 x 800 equivalent reflow at 200%");
    for (const lang of ["en", "am"]) {
      await page.goto(base + "/" + lang, { waitUntil: "networkidle" });
      await page.evaluate(() => {
        window.samples = [];
        new PerformanceObserver((list) =>
          list.getEntries().forEach((e) => {
            if (e.interactionId) window.samples.push(e.duration);
          }),
        ).observe({ type: "event", durationThreshold: 16 });
      });
      await page.locator("footer button[aria-haspopup]").click();
      await page.locator("#question").pressSequentially("Hours", { delay: 50 });
      await page.keyboard.press("Escape");
      await page.waitForTimeout(500);
      console.log(
        lang,
        "longest sampled interaction (ms)",
        await page.evaluate(() => Math.max(0, ...window.samples)),
      );
    }
    const noJS = await browser.newPage({ javaScriptEnabled: false });
    for (const lang of ["en", "am"]) {
      await noJS.goto(base + "/" + lang);
      assert(await noJS.locator("h1").isVisible());
      assert(await noJS.locator('footer a[href^="tel:"]').isVisible());
    }
  } finally {
    await browser.close();
  }
})();
