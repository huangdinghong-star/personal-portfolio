const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright-core");
const outDir = path.join(process.cwd(), "docs", "recovery", "source-audit-mobile");
fs.mkdirSync(outDir, { recursive: true });
const edgePath = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: edgePath });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  const failures = [];
  page.on("response", (res) => { if (res.url().startsWith("http://127.0.0.1:5173") && res.status() >= 400) failures.push({ status: res.status(), url: res.url() }); });
  page.on("requestfailed", (req) => failures.push({ status: "failed", url: req.url(), error: req.failure()?.errorText }));
  await page.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle", timeout: 90000 });
  const samples = [0, .2, .4, .6, .8, 1];
  for (const p of samples) {
    await page.evaluate((progress) => { document.scrollingElement.scrollTop = (document.scrollingElement.scrollHeight - innerHeight) * progress; }, p);
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(outDir, `${String(Math.round(p*100)).padStart(3,"0")}.png`) });
  }
  fs.writeFileSync(path.join(outDir, "audit.json"), JSON.stringify({ failures }, null, 2));
  console.log(JSON.stringify({ failures: failures.length, screenshots: samples.length }, null, 2));
  await browser.close();
})();
