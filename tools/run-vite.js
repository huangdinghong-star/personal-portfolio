const { spawnSync } = require("node:child_process");
const path = require("node:path");

const vite = path.join(process.cwd(), "node_modules", "vite", "bin", "vite.js");
const args = process.argv.slice(2);
const result = spawnSync(process.execPath, [vite, ...args], {
  cwd: process.cwd(),
  stdio: "inherit",
  shell: false,
});

process.exit(result.status ?? 1);
