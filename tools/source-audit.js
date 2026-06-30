const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright-core");

const outDir = path.join(process.cwd(), "docs", "recovery", "source-audit");
fs.mkdirSync(outDir, { recursive: true });

const edgePath = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const samples = [0, 0.12, 0.25, 0.38, 0.5, 0.64, 0.78, 0.9, 1];

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: edgePath });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });
  const failures = [];
  page.on("response", (res) => {
    if (res.url().startsWith("http://127.0.0.1:5173") && res.status() >= 400) {
      failures.push({ status: res.status(), url: res.url() });
    }
  });
  page.on("requestfailed", (req) => failures.push({ status: "failed", url: req.url(), error: req.failure()?.errorText }));
  await page.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle", timeout: 90000 });

  const audit = [];
  for (const progress of samples) {
    await page.evaluate((p) => {
      document.scrollingElement.scrollTop = (document.scrollingElement.scrollHeight - innerHeight) * p;
      window.dispatchEvent(new Event("scroll"));
    }, progress);
    await page.waitForTimeout(800);
    const label = String(Math.round(progress * 100)).padStart(3, "0");
    await page.screenshot({ path: path.join(outDir, `${label}.png`), fullPage: false });
    audit.push(await page.evaluate((p) => ({
      progress: p,
      title: document.title,
      scrollTop: document.scrollingElement.scrollTop,
      scrollHeight: document.scrollingElement.scrollHeight,
      text: document.body.innerText.replace(/\s+/g, " ").slice(0, 1000),
      canvases: Array.from(document.querySelectorAll("canvas")).map((canvas) => {
        const rect = canvas.getBoundingClientRect();
        return { width: canvas.width, height: canvas.height, top: Math.round(rect.top), left: Math.round(rect.left), clientWidth: Math.round(rect.width), clientHeight: Math.round(rect.height) };
      }),
    }), progress));
  }

  fs.writeFileSync(path.join(outDir, "audit.json"), JSON.stringify({ failures, audit }, null, 2));
  console.log(JSON.stringify({ failures: failures.length, screenshots: samples.length }, null, 2));
  await browser.close();
})();
