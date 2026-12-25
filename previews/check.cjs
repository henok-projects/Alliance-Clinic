const { chromium } = require("playwright-core");
const sharp = require("sharp");
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage();
    page.on("pageerror", (e) => console.error(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) console.log(r.url(), r.status());
    });
    for (const lang of ["en", "am"])
      for (const width of [320, 390, 768, 1440]) {
        const height = width === 390 ? 844 : 960;
        await page.setViewportSize({ width, height });
        await page.goto("http://localhost:3077/" + lang, {
          waitUntil: "networkidle",
        });
        await page.evaluate(() => document.fonts.ready);
        console.log(
          lang,
          width,
          await page.evaluate(() => [
            document.documentElement.lang,
            document.querySelector("main").clientWidth,
            document.querySelector("main").scrollWidth,
            document.querySelectorAll("main section").length,
            document.querySelector("h1").offsetHeight,
          ]),
        );
        if (width === 390 || width === 1440) {
          let file = "previews/" + lang + "-" + width;
          await page.screenshot({ path: file + ".png" });
          await page.evaluate(async () => {
            for (let img of document.images) {
              img.loading = "eager";
              await img.decode();
            }
          });
          if (width === 390)
            await page.setViewportSize({
              width,
              height: await page.evaluate(
                () =>
                  document.querySelector("main").parentElement.scrollHeight +
                  64,
              ),
            });
          await page.screenshot({ path: file + "-full.png", fullPage: true });
          await sharp(file + ".png")
            .resize(width === 390 ? 260 : 660)
            .png()
            .toFile("/tmp/" + lang + width + ".png");
        }
        await page.getByRole("searchbox").fill("ultrasound");
        await page.locator("main ul li").first().waitFor({ timeout: 2500 });
        await page.getByRole("searchbox").fill("የደም ግፊት");
        await page.locator("main ul li").first().waitFor({ timeout: 2500 });
      }
  } finally {
    await browser.close();
  }
})();
