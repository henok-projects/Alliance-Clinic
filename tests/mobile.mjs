import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
for (const lang of ["en", "am"]) {
  const chrome = await launch({
    chromeFlags: ["--headless", "--disable-background-networking"],
  });
  try {
    const { lhr } = await lighthouse("http://127.0.0.1:3078/" + lang, {
      port: chrome.port,
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
      logLevel: "error",
    });
    const a = lhr.audits;
    console.log(
      a["network-requests"].details.items
        .map((x) => [x.url.slice(22, 85), x.transferSize])
        .filter((x) => x[1] > 18000),
    );
    console.log(
      lang,
      Object.values(lhr.categories).map((c) => c.score),
      a["largest-contentful-paint"].numericValue,
      a["cumulative-layout-shift"].numericValue,
      a["resource-summary"].details.items.filter((x) =>
        ["total", "script"].includes(x.resourceType),
      ),
      Object.values(a)
        .filter((v) => v.score === 0)
        .map((v) => v.id),
    );
  } finally {
    await chrome.kill();
  }
}
