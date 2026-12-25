const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const root = "http://127.0.0.1:3078";
async function test() {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const p = await browser.newPage({
      reducedMotion: "reduce",
      viewport: { width: 320, height: 720 },
    });
    p.setDefaultTimeout(6000);
    for (const lang of ["en", "am"]) {
      await p.goto(root + "/" + lang, { waitUntil: "networkidle" });
      assert.equal(
        await p
          .locator('[aria-label="Pause slideshow"],[aria-label="አቁም"]')
          .count(),
        0,
      );
      await p.keyboard.press("Tab");
      assert.equal(
        await p.evaluate(() => document.activeElement.hash),
        "#main",
      );
      await p.keyboard.press("Enter");
      for (
        let i = 0;
        i < 150 && !(await p.locator("footer button:focus").count());
        i++
      )
        await p.keyboard.press("Tab");
      await p.keyboard.press("Enter");
      await p.locator("dialog[open]").waitFor();
      await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
      console.log(
        "dialog",
        lang,
        await p.evaluate(async () =>
          (await axe.run(document.querySelector("dialog"))).violations
            .filter((v) => ["serious", "critical"].includes(v.impact))
            .map((v) => v.id),
        ),
      );
      await p.keyboard.press("Tab");
      await p.keyboard.press("Tab");
      await p.keyboard.press("Enter");
      await p
        .locator('dialog [role=status] a[href="/' + lang + '/appointment"]')
        .waitFor();
      await p.keyboard.press("Escape");
      assert.equal(await p.locator("footer button:focus").count(), 1);
    }
    for (const [path, to] of [
      ["/services#diagnostics", "/en/services/diagnostics"],
      ["/contact#appointment-section", "/en/appointment"],
    ]) {
      await p.goto(root + path);
      await p.waitForURL(root + to);
    }
    for (const path of ["/departments", "/gallery", "/doctors"])
      assert.equal(
        (await fetch(root + path, { redirect: "manual" })).status,
        308,
      );
    const post = (data, path = "clinic-assistant") =>
      fetch(root + "/api/" + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    for (let i = 0; i < 9; i++) await post({ message: "Hours" });
    assert.equal((await post({ message: "Hours" })).status, 429);
    for (const message of ["Chest pain", "ደረቴ ያመኛል"])
      assert.equal(
        (await (await post({ message })).json()).safety,
        "emergency",
      );
    assert.equal(
      (await post({ type: "contact", website: "trap" }, "inquiries")).status,
      400,
    );
    console.log(
      "Keyboard, motion, redirects, throttling, bilingual emergencies, honeypot passed",
    );
  } finally {
    await browser.close();
  }
}
test();
