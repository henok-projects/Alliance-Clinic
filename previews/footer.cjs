const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const base = "http://127.0.0.1:3078";
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ reducedMotion: "reduce" });
    const paths = [
      ...(await (await fetch(base + "/sitemap.xml")).text()).matchAll(
        /<loc>(.*?)<\/loc>/g,
      ),
    ].map((m) => new URL(m[1]).pathname);
    assert.equal(paths.length, 30);
    for (const path of paths) {
      await p.goto(base + path);
      const f = p.locator("footer");
      assert.equal(await f.count(), 1);
      for (const href of await f
        .locator('a[href^="/"]')
        .evaluateAll((links) => links.map((a) => a.pathname)))
        assert(paths.includes(href), href);
      if (path.length > 3) continue;
      await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
      for (const width of [1440, 1120, 768, 390, 320]) {
        await p.setViewportSize({ width, height: width < 700 ? 1250 : 850 });
        await p.evaluate(() => document.fonts.ready);
        await f.evaluate((el) => el.scrollIntoView({ block: "end" }));
        await p.waitForTimeout(200);
        assert(await f.evaluate((el) => el.scrollWidth <= innerWidth));
        await p.screenshot({
          path: "previews/footer-" + path.slice(1) + "-" + width + ".png",
        });
        if ([1440, 320].includes(width))
          console.log(
            path,
            width,
            await p.evaluate(async () =>
              (await axe.run(document.querySelector("footer"))).violations.map(
                (v) => JSON.stringify(v.nodes.map(n=>[n.target,n.failureSummary])),
              ),
            ),
          );
      }
      await f.locator('[href="#top"]').click();
      await p.waitForFunction(
        () => document.querySelector("#top").getBoundingClientRect().top >= -1,
      );
    }
    console.log("All 30 routes passed");
  } finally {
    await b.close();
  }
})();
