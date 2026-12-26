const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  });
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 840 } });
    const errors = [];
    p.on("console", (m) => {
      if (/THREE.Clock/.test(m.text())) errors.push(m.text());
    });
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto("http://127.0.0.1:3078/en");
    const stage = p.locator("[data-alliance-ring]");
    const snap = async (n) => stage.screenshot({ path: "/tmp/" + n + ".png" });
    await snap("poster");
    await p.waitForSelector("[data-live]");
    await snap("first");
    await p.waitForTimeout(600);
    await snap("early");
    await p.evaluate(() => scrollTo(0, 65));
    await p.waitForTimeout(250);
    assert.notEqual(
      await p.locator("[data-ring-hero]").getAttribute("data-step"),
      "0",
    );
    await p.evaluate(() => scrollTo(0, 0));
    await p.waitForSelector('[data-step="0"]');
    await snap("complete");
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
