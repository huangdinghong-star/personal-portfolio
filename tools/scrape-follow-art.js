const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { chromium } = require("playwright-core");

const root = process.cwd();
const outDir = path.join(root, "recovered", "capture");
const resourceDir = path.join(outDir, "resources");
fs.mkdirSync(resourceDir, { recursive: true });

function safeName(url, contentType = "") {
  const parsed = new URL(url);
  const base = parsed.pathname.split("/").filter(Boolean).pop() || "index";
  const extFromType =
    contentType.includes("javascript") ? ".js" :
    contentType.includes("css") ? ".css" :
    contentType.includes("html") ? ".html" :
    contentType.includes("json") ? ".json" :
    contentType.includes("svg") ? ".svg" :
    contentType.includes("png") ? ".png" :
    contentType.includes("jpeg") ? ".jpg" :
    contentType.includes("webp") ? ".webp" : "";
  const ext = path.extname(base) || extFromType || ".bin";
  const name = base.replace(/[^\w.-]+/g, "_").slice(0, 80);
  const hash = crypto.createHash("sha1").update(url).digest("hex").slice(0, 8);
  return `${name}-${hash}${ext}`;
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 1200 },
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
  });

  const page = await context.newPage();
  const manifest = [];

  page.on("response", async (response) => {
    try {
      const url = response.url();
      if (!url.startsWith("https://follow.art/")) return;
      const headers = response.headers();
      const contentType = headers["content-type"] || "";
      const body = await response.body();
      const filename = safeName(url, contentType);
      fs.writeFileSync(path.join(resourceDir, filename), body);
      manifest.push({
        url,
        status: response.status(),
        contentType,
        filename: path.join("resources", filename).replace(/\\/g, "/"),
      });
    } catch (error) {
      manifest.push({ url: response.url(), status: response.status(), error: error.message });
    }
  });

  await page.goto("https://follow.art/", { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForLoadState("networkidle", { timeout: 90000 }).catch(() => {});
  await page.waitForTimeout(8000);

  fs.writeFileSync(path.join(outDir, "live.html"), await page.content(), "utf8");
  fs.writeFileSync(path.join(outDir, "title.txt"), await page.title(), "utf8");
  await page.screenshot({ path: path.join(outDir, "screenshot.png"), fullPage: true });
  fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2), "utf8");

  console.log(`title=${await page.title()}`);
  console.log(`captured=${manifest.length}`);
  console.log(`out=${outDir}`);

  await browser.close();
})();
