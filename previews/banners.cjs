const { chromium } = require("playwright-core"),
  sharp = require("sharp");
const base = process.env.PREVIEW_URL || "http://localhost:3000";
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const p = await browser.newPage();
    p.on("pageerror", (e) => console.log(e.message));
    const assert = require("node:assert/strict");
    for (const [path, width, height] of [
      ["en", 1440, 900],
      ["en", 390, 844],
      ["am", 390, 844],
      ["en/visit", 1440, 900],
      ["am/services/urgent-care", 320, 680],
      ["en/services", 390, 844],
      ["en/appointment", 390, 844],
    ]) {
      await p.setViewportSize({ width, height });
      await p.goto(base + "/" + path, { waitUntil: "networkidle" });
      await p.evaluate(() => document.fonts.ready);
      const banner = p.locator("main [data-home]").first();
      console.log(
        path,
        width,
        await banner.evaluate((b) => [
          b.offsetTop,
          b.offsetHeight,
          b.offsetWidth,
          document.querySelector("main").scrollWidth,
        ]),
      );
      async function snap(slide) {
        const name = path.replaceAll("/", "-") + "-" + width + "-" + slide;
        const buf = await p.screenshot({
          path: "previews/banners/" + name + ".png",
        });
        await sharp(buf)
          .resize(width > 900 ? 510 : 202)
          .png()
          .toFile("/tmp/" + name + ".png");
      }
      await snap(1);
      if (!path.includes("/")) {
        const targets = await p
          .locator("main a")
          .evaluateAll((links) => links.map((a) => a.pathname));
        const paths = new Set(
          targets.filter((s) => s.startsWith("/" + path + "/")),
        );
        assert.equal(paths.size, 14);
        if (width === 1440) {
          await p.evaluate(async () => {
            await Promise.all(
              Array.from(document.images, (img) => {
                img.loading = "eager";
                return img.decode();
              }),
            );
          });
          await p.screenshot({
            path: "previews/banners/home-full.png",
            fullPage: true,
          });
        }
      }
      if (path === "en") {
        await p.getByRole("button", { name: "Next photo" }).click();
        await p.waitForTimeout(700);
        await snap(2);
      }
    }
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.goto(base + "/en", { waitUntil: "networkidle" });
    assert.equal(
      await p.getByRole("button", { name: "Pause slideshow" }).count(),
      0,
    );
    console.log("All 14 homepage destinations and reduced motion checked");
  } finally {
    await browser.close();
  }
})();
