const fs = require("fs");
const path = require("path");

const root = process.cwd();
const captureDir = path.join(root, "recovered", "capture");
const publicDir = path.join(root, "public");
const manifest = JSON.parse(fs.readFileSync(path.join(captureDir, "manifest.json"), "utf8"));

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function decodeCfEmail(hex) {
  const key = parseInt(hex.slice(0, 2), 16);
  let email = "";
  for (let i = 2; i < hex.length; i += 2) {
    email += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ key);
  }
  return email;
}

function cleanHtml(html) {
  html = html.replace(
    /<script data-cfasync="false" src="\/cdn-cgi\/scripts\/[^"]+\/cloudflare-static\/email-decode\.min\.js"><\/script>/g,
    "",
  );
  html = html.replace(
    /<script>\(function\(\)\{function c\(\)[\s\S]*?document\.onreadystatechange=e,c\(\)\}\}\}\)\(\);<\/script>/g,
    "",
  );
  html = html.replace(
    /<script>\(function\(\)\{function c\(\)[\s\S]*?<\/script>/g,
    "",
  );
  html = html.replace(
    /<script defer src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js[\s\S]*?<\/script>/g,
    "",
  );
  html = html.replace(
    /<span class="__cf_email__" data-cfemail="([a-fA-F0-9]+)">\[email&#160;protected\]<\/span>/g,
    (_, hex) => decodeCfEmail(hex),
  );
  html = html.replace(/href="\/cdn-cgi\/l\/email-protection#([a-fA-F0-9]+)"/g, (_, hex) => {
    return `href="mailto:${decodeCfEmail(hex)}"`;
  });
  return html;
}

fs.rmSync(publicDir, { recursive: true, force: true });
fs.mkdirSync(publicDir, { recursive: true });

for (const item of manifest) {
  if (!item.filename || item.status < 200 || item.status >= 300) continue;
  const src = path.join(captureDir, item.filename);
  if (!fs.existsSync(src)) continue;

  const url = new URL(item.url);
  if (url.pathname.startsWith("/cdn-cgi/challenge-platform") || url.pathname.startsWith("/cdn-cgi/rum")) {
    continue;
  }
  let destPath = url.pathname === "/" ? "/index.html" : url.pathname;
  if (url.pathname === "/_payload.json") destPath = "/_payload.json";

  const dest = path.join(publicDir, destPath.replace(/^\/+/, ""));
  if (dest.endsWith(".html")) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, cleanHtml(fs.readFileSync(src, "utf8")), "utf8");
  } else {
    copyFile(src, dest);
  }
}

copyFile(path.join(captureDir, "screenshot.png"), path.join(root, "recovered", "screenshot.png"));
console.log(`Static snapshot written to ${publicDir}`);
