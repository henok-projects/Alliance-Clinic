const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ids = [
  ...fs
    .readFileSync("foundation/catalog.ts", "utf8")
    .split("] as const")[0]
    .matchAll(/"([a-z-]+)"/g),
].map((m) => m[1]);
const base = process.env.PREVIEW_URL || "http://127.0.0.1:3077";
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
    p.setDefaultTimeout(12000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    let sent;
    await p.route("**/api/inquiries", async (route) => {
      sent = route.request().postDataJSON();
      await route.fulfill({ status: 503, json: { error: "Test" } });
    });
    const snap = async (name) => {
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: "previews/stage4/" + name + ".png" });
    };
    const next = () => p.locator("form:visible button[type=submit]").click();
    await p.goto(base + "/en/services", { waitUntil: "networkidle" });
    await p.locator("input[type=search]").fill("ultrasound");
    await p.locator('main li a[href*="/diagnostics"]').first().click();
    await p.locator("header a[lang=am]").click();
    await p.waitForURL("**/am/services/diagnostics");
    await p.locator('main a[href="/am/appointment"]').click();
    await p.waitForURL("**/am/appointment");
    await p.waitForFunction(
      () => document.querySelector("[name=service]")?.value === "diagnostics",
    );
    await next();
    await p.locator("[name=date]").fill("2030-01-06");
    assert.equal(await p.locator("[name=time] option").count(), 1);
    await p.locator("[name=date]").fill("2030-01-05");
    assert.equal(
      await p.locator("[name=time] option").last().getAttribute("value"),
      "15:00",
    );
    await p.locator("[name=time]").selectOption("10:00");
    await snap("am-time");
    await next();
    await p.locator("[name=name]").fill("Preview");
    await next();
    assert.equal(
      await p.locator("[name=phone]").getAttribute("aria-invalid"),
      "true",
    );
    await p.locator("[name=phone]").fill("0900000000");
    await next();
    await snap("am-review");
    await next();
    await p.locator("form [role=alert]").waitFor();
    assert.equal(sent.time, "10:00");
    assert.equal(sent.date, "2030-01-05");
    assert.equal(sent.email, "");
    await p.locator("button[type=button]").last().click();
    assert.equal(await p.locator("[name=phone]").inputValue(), "0900000000");
    console.log(
      "Passed bilingual preselection, closed dates, validation, review, simulated 503 and entry retention",
    );
    await p.goto(base + "/en/contact#feedback-section", {
      waitUntil: "networkidle",
    });
    assert.equal(await p.locator("input[type=checkbox]:checked").count(), 0);
    await p.locator("textarea:visible").fill("Local preview");
    await next();
    await p.locator("form [role=alert]").waitFor();
    assert.equal(sent.mayContact, false);
    assert.equal(sent.mayPublish, false);
    console.log("Passed feedback consent check");
    if (process.argv.includes("--forms")) return;
    for (const lang of ["en", "am"]) {
      for (const path of [
        "",
        "services",
        "contact",
        "about",
        "appointment",
        "privacy",
        "visit",
        ...ids.map((id) => "services/" + id),
      ]) {
        const response = await p.goto(base + "/" + lang + "/" + path, {
          waitUntil: "load",
        });
        assert.equal(response.status(), 200);
        assert.equal(await p.locator("h1").count(), 1);
        for (const width of [320, 390, 768, 1440]) {
          await p.setViewportSize({ width, height: width === 390 ? 844 : 940 });
          await p.evaluate(() => document.fonts.ready);
          if (
            await p.evaluate(
              () =>
                document.querySelector("main").scrollWidth > innerWidth + 1 ||
                document.querySelector("header").scrollWidth > innerWidth + 1,
            )
          )
            errors.push([lang, path, width]);
          if (
            [390, 1440].includes(width) &&
            (!path.includes("/") || path === "services/diagnostics")
          )
            await snap(
              lang + "-" + (path.replace("/", "-") || "home") + "-" + width,
            );
        }
      }
      console.log(lang, ids.length + 7, "routes checked");
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
