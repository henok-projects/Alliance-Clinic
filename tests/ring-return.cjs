const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict"),
  fs = require("node:fs");
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  });
  try {
    for (const width of [1440, 390]) {
      const p = await b.newPage({
        viewport: { width, height: width === 390 ? 844 : 940 },
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      let delayed = false;
      const chunk = fs
        .readdirSync(".next/static/chunks")
        .find(
          (f) =>
            f.endsWith(".js") &&
            fs.statSync(".next/static/chunks/" + f).size > 700000,
        );
      if (width === 1440)
        await p.route("**/" + chunk, async (route) => {
          delayed = true;
          await p.waitForTimeout(6000);
          await route.continue();
        });
      await p.goto("http://127.0.0.1:3078/en", {
        waitUntil: "domcontentloaded",
      });
      const stage = p.locator("[data-alliance-ring]"),
        hero = p.locator("[data-ring-hero]");
      const snap = (name) =>
        p.screenshot({ path: "previews/ring/" + name + width + ".png" });
      await p.waitForSelector("[data-sweep]", { timeout: 15000 });
      await p
        .locator('[data-ring-hero] a[href$="/appointment"]')
        .click({ trial: true });
      assert.equal(await stage.getAttribute("data-duration"), "4000");
      if (width === 1440) {
        await p.waitForSelector('[data-step="2"]');
        assert(delayed);
        assert.equal(await p.locator("canvas").count(), 0);
        await snap("waiting");
      }
      await p.waitForSelector("[data-live]", { timeout: 25000 });
      await p.waitForSelector('[data-step="0"]');
      await p.waitForTimeout(500);
      await snap("photo");
      const scroll = async (down) =>
        p.evaluate((down) => {
          const el =
            document.querySelector("[data-ring-hero]").parentElement
              .parentElement;
          (el.scrollHeight > el.clientHeight ? el : window).scrollTo(
            0,
            down ? 1800 : 0,
          );
        }, down);
      await scroll(true);
      await p.waitForTimeout(500);
      assert((await stage.boundingBox()).y < -300);
      await scroll(false);
      await p.waitForSelector('[data-duration="2000"]');
      await p.waitForSelector('[data-step="2"]', { timeout: 5000 });
      await snap("replay");
      await p.waitForSelector('[data-step="0"]', { timeout: 3500 });
      const time = await stage.getAttribute("data-sweep");
      await scroll(false);
      await p.waitForTimeout(500);
      assert.equal(await stage.getAttribute("data-sweep"), time);
      assert.deepEqual(errors, []);
      assert.equal(await hero.getAttribute("data-step"), "0");
      console.log(width, "passed", delayed);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
