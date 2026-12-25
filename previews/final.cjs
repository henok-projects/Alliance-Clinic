const { chromium } = require("playwright-core"),
  fs = require("fs"),
  sharp = require("sharp");
const dir = "previews/final/",
  base = "http://127.0.0.1:3078/";
fs.mkdirSync(dir, { recursive: true });
const routes = [
  "",
  "about",
  "appointment",
  "contact",
  "privacy",
  "services",
  "visit",
  ...[
    ...fs
      .readFileSync("foundation/catalog.ts", "utf8")
      .split("] as const")[0]
      .matchAll(/"([a-z-]+)"/g),
  ].map((m) => "services/" + m[1]),
];
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const lang of ["en", "am"]) {
      const p = await browser.newPage({ reducedMotion: "reduce" });
      p.on("pageerror", (e) => console.log(e.message));
      const tiles = [];
      const titles = new Set();
      for (const [i, r] of routes.entries()) {
        const res = await p.goto(base + lang + (r ? "/" + r : ""), {
          waitUntil: "load",
        });
        if (res.status() != 200) throw Error(r);
        await p.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((img) => {
              img.loading = "eager";
              return img.decode();
            }),
          );
        });
        titles.add(await p.title());
        if (
          (await p.locator("h1").count()) !== 1 ||
          (await p.locator("link[rel=canonical]").count()) !== 1 ||
          (await p.locator("link[hreflang]").count()) !== 2
        )
          throw Error("metadata " + r);
        await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
        const issues = await p.evaluate(async () =>
          (await axe.run()).violations
            .filter((v) => ["serious", "critical"].includes(v.impact))
            .map((v) => [v.id, v.nodes[0].target]),
        );
        if (issues.length) console.log(lang, r, JSON.stringify(issues));
        for (const width of [320, 360, 390, 768, 1024, 1440]) {
          await p.setViewportSize({ width, height: width < 760 ? 844 : 900 });
          const audit = await p.evaluate(() => {
            const x = (q) =>
              document.querySelector(q).getBoundingClientRect().left;
            const edges = ["header>div", "main h1", "footer>div"].map(x);
            return [
              Math.max(...edges) - Math.min(...edges),
              Math.max(
                ...["main", "header", "footer"].map(
                  (q) => document.querySelector(q).scrollWidth - innerWidth,
                ),
              ),
              edges,
            ];
          });
          if (audit[0] > 1 || audit[1] > 1) console.log(lang, r, width, audit);
          if (width !== 320) {
            const file =
              dir +
              lang +
              "-" +
              (r.replace("/", "-") || "home") +
              "-" +
              width +
              ".jpg";
            const style = await p.addStyleTag({
              content:
                "main [data-home]{min-height:0!important;height:" +
                (await p
                  .locator("main [data-home]")
                  .evaluate((b) => b.offsetHeight)) +
                "px!important}body{height:auto!important;overflow:visible!important}body>div:first-child{overflow:visible!important;flex:none!important}",
            });
            await p.setViewportSize({
              width,
              height: await p.evaluate(() => document.body.scrollHeight),
            });
            await p.evaluate(
              () =>
                new Promise((resolve) =>
                  requestAnimationFrame(() => requestAnimationFrame(resolve)),
                ),
            );
            const buf = await p.screenshot({
              path: file,
              fullPage: false,
              type: "jpeg",
              quality: 78,
            });
            await style.evaluate((el) => el.remove());
            const w = [38, 40, 73, 95, 130][
              [360, 390, 768, 1024, 1440].indexOf(width)
            ];
            tiles.push({
              input: await sharp(buf)
                .resize(w, 460, { fit: "inside" })
                .png()
                .toBuffer(),
              left:
                (i % 3) * 385 +
                [0, 40, 82, 157, 254][
                  [360, 390, 768, 1024, 1440].indexOf(width)
                ],
              top: Math.floor(i / 3) * 465,
            });
          }
        }
      }
      await sharp({
        create: { width: 1155, height: 2325, channels: 3, background: "#aaa" },
      })
        .composite(tiles)
        .jpeg()
        .toFile(dir + lang + ".jpg");
      console.log(lang, routes.length, titles.size);
    }
    const p = await browser.newPage();
    for (const r of [
      "",
      "about",
      "contact",
      "gallery",
      "services",
      "departments",
      "doctors",
      "appointment",
      "visit",
      "privacy",
    ]) {
      await p.goto(base + r);
      console.log(r, p.url().slice(base.length));
    }
  } finally {
    await browser.close();
  }
})();
