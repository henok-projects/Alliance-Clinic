const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const base = "http://127.0.0.1:3078";
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(5000);
    const xml = await (await fetch(base + "/sitemap.xml")).text();
    const paths = Array.from(
      xml.matchAll(/<loc>([^<]+)<\/loc>/g),
      (m) => new URL(m[1]).pathname,
    );
    assert.equal(paths.length, 30);
    for (const path of paths) {
      await page.goto(base + path);
      const chat = page.locator("footer button[aria-haspopup]");
      await chat.waitFor();
      for (const width of [320, 390, 1440]) {
        await page.setViewportSize({
          width,
          height: width === 320 ? 720 : 844,
        });
        const valid = await chat.evaluate((button) => {
          const call = button.previousElementSibling;
          const a = call.getBoundingClientRect(),
            b = button.getBoundingClientRect();
          return (
            call.getAttribute("href") === "tel:+251966121020" &&
            a.bottom < b.top &&
            a.right === b.right &&
            [call, button].every((el) => {
              const r = el.getBoundingClientRect();
              return (
                r.width >= 44 &&
                r.height >= 44 &&
                el.contains(
                  document.elementFromPoint(
                    r.x + r.width / 2,
                    r.y + r.height / 2,
                  ),
                )
              );
            })
          );
        });
        assert(valid, path + " " + width);
        if (path.length === 3) {
          await page.screenshot({
            path: "/tmp/shortcuts-" + path.slice(1) + width + ".png",
          });
          await chat.click();
          await page.screenshot({
            path: "/tmp/guide-" + path.slice(1) + width + ".png",
          });
          await page.locator("dialog button").nth(3).click();
          await page.locator("dialog [role=status] i").first().waitFor();
          await page.waitForTimeout(500);
          assert.equal(await page.locator("dialog [role=status] i").count(), 3);
          await page.waitForFunction(() =>
            document
              .querySelector("dialog [role=status]")
              .innerText.includes(":00"),
          );
          await page.locator("dialog button").first().click();
          await page.locator("dialog").waitFor({ state: "hidden" });
        }
      }
    }
    console.log(
      "30 routes, 3 widths, phone link and both languages of chat passed",
    );
  } finally {
    await browser.close();
  }
})();
