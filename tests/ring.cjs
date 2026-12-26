const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    for (const mode of ["reduce", "saveData", "weak", "noGL", "noJS"]) {
      const p = await b.newPage({
        viewport: { width: 390, height: 844 },
        reducedMotion: mode === "reduce" ? "reduce" : "no-preference",
        javaScriptEnabled: mode !== "noJS",
      });
      await p.addInitScript((m) => {
        if (m === "weak")
          Object.defineProperty(navigator, "hardwareConcurrency", { value: 2 });
        if (m === "saveData")
          Object.defineProperty(navigator, "connection", {
            value: { saveData: true },
          });
        if (m === "noGL") HTMLCanvasElement.prototype.getContext = () => null;
      }, mode);
      await p.goto(
        "http://127.0.0.1:3078/" + (mode === "reduce" ? "am" : "en"),
      );
      await p.waitForTimeout(800);
      assert.equal(await p.locator("canvas").count(), 0);
      assert(
        await p
          .locator("[data-alliance-ring] img")
          .evaluate((el) => el.naturalWidth === 1200),
      );
      assert(await p.locator("h1").isVisible());
      assert(
        await p.locator('[data-ring-hero] a[href$="appointment"]').isVisible(),
      );
      for (const width of [320, 390, 768, 1024, 1440]) {
        await p.setViewportSize({ width, height: 844 });
        assert(
          await p.evaluate(
            () => document.querySelector("main").scrollWidth <= innerWidth + 1,
          ),
        );
        if (width === 1440 && mode === "reduce")
          await p.screenshot({ path: "previews/ring/amharic.png" });
      }
      console.log(mode, "passed");
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
