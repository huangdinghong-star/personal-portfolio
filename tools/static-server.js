const fs = require("fs");
const http = require("http");
const path = require("path");

const publicDir = path.join(process.cwd(), "public");
const port = Number(process.env.PORT || 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".otf": "font/otf",
};

function resolveFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const safePath = path.normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  let file = path.join(publicDir, safePath);
  if (decoded === "/" || !path.extname(file)) file = path.join(publicDir, "index.html");
  return file;
}

http
  .createServer((req, res) => {
    const file = resolveFile(req.url || "/");
    if (!file.startsWith(publicDir) || !fs.existsSync(file)) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { "content-type": types[ext] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  })
  .listen(port, () => {
    console.log(`FOLLOW.ART snapshot running at http://localhost:${port}`);
  });
