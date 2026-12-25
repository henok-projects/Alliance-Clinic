const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
    });
    page.setDefaultTimeout(4000);
    let calls = 0;
    page.on("request", (r) => {
      if (r.url().endsWith("/api/clinic-assistant")) calls++;
    });
    for (const lang of ["en", "am"]) {
      await page.goto("http://127.0.0.1:3078/" + lang);
      const open = page.locator("footer button[aria-haspopup]"),
        dialog = page.locator("dialog");
      await open.click();
      const buttons = dialog.locator("button"),
        input = dialog.locator("input");
      const before = calls;
      for (const [i, href] of [
        "/appointment",
        "/services",
        "tel:",
        "maps",
        "/contact",
      ].entries()) {
        const start = Date.now();
        await buttons.nth(i + 1).click();
        await dialog.locator("[role=status] i").first().waitFor();
        const link = dialog.locator("[role=status] a").nth(i);
        await link.waitFor();
        assert(Date.now() - start >= 990);
        assert((await link.getAttribute("href")).includes(href));
      }
      assert.equal(calls, before);
      await input.fill(lang === "en" ? "What is your phone number?" : "ስልክ");
      await input.press("Enter");
      await dialog
        .locator("[role=status]")
        .nth(5)
        .filter({ hasText: /966/ })
        .waitFor();
      await buttons.nth(1).click();
      await input.fill(lang === "en" ? "chest pain" : "ደረቴ ያመኛል");
      await input.press("Enter");
      await dialog
        .locator("[role=status]")
        .filter({ hasText: lang === "en" ? /life-threatening/ : /ሕይወትን/ })
        .waitFor({ timeout: 500 });
      await page.waitForTimeout(1100);
      assert.equal(await dialog.locator("[role=status]").count(), 1);
      assert.equal(calls, before + 1);
      await page.keyboard.press("Escape");
      await open.click();
      assert.equal(await dialog.locator("[role=status]").count(), 0);
      console.log(
        lang,
        "prepared replies, delay, typed contact, urgency override and reset passed",
      );
    }
  } finally {
    await browser.close();
  }
})();
