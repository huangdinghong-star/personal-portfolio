const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright-core");

const root = process.cwd();
const outRoot = path.join(root, "docs", "recovery", "visual-audit");
const edgePath = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";

const targets = [
  { name: "live", url: "https://follow.art/" },
  { name: "local", url: "http://localhost:4173/" },
];

const viewport = { width: 1440, height: 1200 };
const samples = [0, 0.12, 0.25, 0.38, 0.5, 0.64, 0.78, 0.9, 1];

function ensure(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

async function inspectPage(page) {
  return page.evaluate(() => {
    const area =
      document.querySelector(".scrollable__area") ||
      document.scrollingElement ||
      document.documentElement;
    const sections = Array.from(document.querySelectorAll("section, [class*='section-'], .intro")).map((el) => {
      const rect = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(),
        className: String(el.className || ""),
        text: (el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 180),
        top: Math.round(rect.top),
        height: Math.round(rect.height),
      };
    });
    const canvases = Array.from(document.querySelectorAll("canvas")).map((el) => {
      const rect = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return {
        width: el.width,
        height: el.height,
        clientWidth: Math.round(rect.width),
        clientHeight: Math.round(rect.height),
        top: Math.round(rect.top),
        left: Math.round(rect.left),
        zIndex: style.zIndex,
        className: String(el.className || ""),
      };
    });
    const visibleText = (document.body.innerText || "").replace(/\s+/g, " ").trim().slice(0, 2000);
    return {
      title: document.title,
      url: location.href,
      scrollTop: area.scrollTop,
      scrollHeight: area.scrollHeight,
      clientHeight: area.clientHeight,
      sections,
      canvases,
      visibleText,
      nuxt: Boolean(window.__NUXT__),
      threeRevision: window.THREE && window.THREE.REVISION,
    };
  });
}

async function setProgress(page, progress) {
  await page.evaluate((p) => {
    const area =
      document.querySelector(".scrollable__area") ||
      document.scrollingElement ||
      document.documentElement;
    area.scrollTop = Math.max(0, (area.scrollHeight - area.clientHeight) * p);
    area.dispatchEvent(new Event("scroll", { bubbles: true }));
    window.dispatchEvent(new Event("scroll"));
  }, progress);
  await page.waitForTimeout(1800);
}

(async () => {
  ensure(outRoot);
  const browser = await chromium.launch({ headless: true, executablePath: edgePath });

  for (const target of targets) {
    const dir = path.join(outRoot, target.name);
    ensure(dir);
    const page = await browser.newPage({ viewport });
    const requests = [];
    page.on("response", (res) => {
      const url = res.url();
      if (url.includes("follow.art") || url.includes("localhost:4173")) {
        requests.push({
          status: res.status(),
          type: res.headers()["content-type"] || "",
          url,
        });
      }
    });
    await page.goto(target.url, { waitUntil: "domcontentloaded", timeout: 90000 });
    await page.waitForLoadState("networkidle", { timeout: 90000 }).catch(() => {});
    await page.waitForTimeout(5000);

    const audit = [];
    for (const progress of samples) {
      await setProgress(page, progress);
      const label = String(Math.round(progress * 100)).padStart(3, "0");
      await page.screenshot({ path: path.join(dir, `${label}.png`), fullPage: false });
      audit.push({ progress, ...(await inspectPage(page)) });
    }
    fs.writeFileSync(path.join(dir, "audit.json"), JSON.stringify(audit, null, 2), "utf8");
    fs.writeFileSync(path.join(dir, "requests.json"), JSON.stringify(requests, null, 2), "utf8");
    await page.close();
  }

  await browser.close();
  console.log(`Visual audit written to ${outRoot}`);
})();
