const fs = require("node:fs");
const { chromium } = require("playwright-core"),
  sharp = require("sharp"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1440, height: 940 },
      deviceScaleFactor: 2,
    });
    p.on("pageerror", (e) => {
      throw e;
    });
    p.on("console", (m) => {
      console.log(m.text().slice(0, 320));
    });
    const url = "http://127.0.0.1:3078/en";
    await p.goto(url);
    console.log(
      await p.evaluate(() => [
        navigator.hardwareConcurrency,
        navigator.deviceMemory,
        !!document.createElement("canvas").getContext("webgl2"),
      ]),
    );
    const stage = p.locator("[data-alliance-ring]");
    await p.waitForSelector("[data-live]", { timeout: 25000 });
    const snap = async (name) =>
      p.screenshot({ path: "previews/ring/" + name + ".png", scale: "css" });
    await p.waitForFunction(() =>
      ["2", "3", "0"].includes(
        document.querySelector("[data-ring-hero]").dataset.step,
      ),
    );
    await snap("drawing");
    await p.waitForSelector('[data-step="0"]', { timeout: 14000 });
    await p.waitForTimeout(450);
    if (process.argv.includes("--poster")) {
      const transparent = await p.addStyleTag({
        content:
          "html, body, [data-ring-hero] {background: transparent !important} [data-hero-photo], [data-alliance-ring]>img {visibility:hidden!important}",
      });
      const poster = await sharp(
        await stage.screenshot({ omitBackground: true }),
      )
        .resize(1200, 1200)
        .webp({ quality: 83, alphaQuality: 75, effort: 6 })
        .toBuffer();
      assert.equal((await sharp(poster).metadata()).hasAlpha, true);
      fs.writeFileSync("public/alliance/ring.webp", poster);
      await transparent.evaluate((node) => node.remove());
    }
    await snap("desktop");
    await p.evaluate(() => scrollTo(0, 488));
    await p.waitForTimeout(450);
    await snap("scroll");
    await p.evaluate(() => scrollTo(0, 0));
    await p.setViewportSize({ width: 390, height: 844 });
    await p.waitForTimeout(550);
    await snap("mobile");
    await p.evaluate(() => {
      const container =
        document.querySelector("[data-ring-hero]").parentElement.parentElement;
      container.scrollTop = 650;
    });
    await p.waitForTimeout(500);
    await snap("mobile-scroll");
    await p
      .locator("figure")
      .first()
      .evaluate((e) => e.scrollIntoView({ block: "center" }));
    await p.setViewportSize({ width: 1440, height: 940 });
    await p
      .locator("figure")
      .first()
      .evaluate((e) => e.scrollIntoView({ block: "center" }));
    await p.waitForTimeout(550);
    await snap("team");
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForTimeout(350);
    assert.equal(await p.locator("canvas").count(), 0);
  } finally {
    await b.close();
  }
})();
