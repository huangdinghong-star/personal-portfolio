const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright-core");
const outDir = path.join(process.cwd(), "docs", "recovery", "video-reference", "hero-audit");
fs.mkdirSync(outDir, { recursive: true });
const edgePath = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: edgePath });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const failures = [];
  page.on("response", (res) => { if (res.url().startsWith("http://127.0.0.1:5173") && res.status() >= 400) failures.push({ status: res.status(), url: res.url() }); });
  page.on("requestfailed", (req) => failures.push({ status: "failed", url: req.url(), error: req.failure()?.errorText }));
  await page.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle", timeout: 90000 });
  for (let i = 0; i < 6; i += 1) {
    await page.mouse.move(420 + i * 90, 240 + Math.sin(i) * 80);
    await page.waitForTimeout(650);
    await page.screenshot({ path: path.join(outDir, `hero-${String(i + 1).padStart(2, "0")}.png`), fullPage: false });
  }
  fs.writeFileSync(path.join(outDir, "audit.json"), JSON.stringify({ failures }, null, 2));
  console.log(JSON.stringify({ failures: failures.length, screenshots: 6 }, null, 2));
  await browser.close();
})();
