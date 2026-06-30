const fs = require("fs");
const path = require("path");

const root = process.cwd();
const nuxtDir = path.join(root, "public", "_nuxt");
const outPath = path.join(root, "docs", "recovery", "02-bundle-analysis.md");

const jsFiles = fs.readdirSync(nuxtDir).filter((file) => file.endsWith(".js"));
const cssFiles = fs.readdirSync(nuxtDir).filter((file) => file.endsWith(".css"));

const interestingTerms = [
  "Landing",
  "Intro",
  "WebGl",
  "section-",
  "three",
  "Shader",
  "fragment",
  "vertex",
  "uniform",
  "PerspectiveCamera",
  "WebGLRenderer",
  "gsap",
  "lenis",
  "FOLLOW.ART",
  "CONNECTORY",
  "TESTIMONIALS",
  "CENTRA",
  "AUDIENCE",
];

function size(file) {
  return fs.statSync(path.join(nuxtDir, file)).size;
}

function imports(code) {
  return [...code.matchAll(/from["']\.\/([^"']+)["']|import\(["']\.\/([^"']+)["']\)/g)]
    .map((m) => m[1] || m[2])
    .filter(Boolean);
}

function terms(code) {
  return interestingTerms.filter((term) => code.includes(term));
}

function extractStrings(code) {
  const strings = [...code.matchAll(/"([^"\\]{8,120})"|'([^'\\]{8,120})'|`([^`\\]{8,160})`/g)]
    .map((m) => m[1] || m[2] || m[3])
    .filter((s) => /FOLLOW|ART|CURATOR|ARTIST|CONNECTORY|TESTIMONIAL|CENTRA|SUPPORT|Card|Join|landing|section-|images\//i.test(s));
  return [...new Set(strings)].slice(0, 60);
}

function cssClasses(css) {
  return [...css.matchAll(/\.([a-zA-Z][\w-]*(?:__[a-zA-Z][\w-]*)?(?:--[\w-]+)?)/g)]
    .map((m) => m[1])
    .filter((value, index, arr) => arr.indexOf(value) === index)
    .slice(0, 80);
}

let md = "# Nuxt Bundle Analysis\n\nGenerated: 2026-06-30\n\n";
md += "## JavaScript Chunks\n\n";
md += "| File | Size | Imports | Signals |\n|---|---:|---|---|\n";

const jsDetails = [];
for (const file of jsFiles.sort((a, b) => size(b) - size(a))) {
  const code = fs.readFileSync(path.join(nuxtDir, file), "utf8");
  const detail = {
    file,
    size: code.length,
    imports: imports(code),
    terms: terms(code),
    strings: extractStrings(code),
  };
  jsDetails.push(detail);
  md += `| ${file} | ${code.length} | ${detail.imports.slice(0, 8).join("<br>")} | ${detail.terms.join(", ")} |\n`;
}

md += "\n## CSS Chunks\n\n";
md += "| File | Size | Representative Classes |\n|---|---:|---|\n";
for (const file of cssFiles.sort()) {
  const css = fs.readFileSync(path.join(nuxtDir, file), "utf8");
  md += `| ${file} | ${css.length} | ${cssClasses(css).slice(0, 18).join(", ")} |\n`;
}

md += "\n## Key Text / Asset Strings By Chunk\n\n";
for (const detail of jsDetails.filter((d) => d.strings.length || d.terms.length)) {
  md += `### ${detail.file}\n\n`;
  md += `Signals: ${detail.terms.join(", ") || "none"}\n\n`;
  for (const value of detail.strings.slice(0, 30)) {
    md += `- \`${value.replace(/`/g, "\\`")}\`\n`;
  }
  md += "\n";
}

md += "## Initial Interpretation\n\n";
md += "- The app is a Nuxt production build with several lazy WebGL chunks and section-specific CSS chunks.\n";
md += "- The CSS filenames preserve original component names such as `Landing1IntroWebGl`, `Landing2GetSeenWebGl`, `Landing5NexusWebGl`, `Landing7ConnectoryWebGl`, and `Landing9TestimonialsWebGl`.\n";
md += "- Large JS chunks `DJ9DjCKf.js` and `DDeLs8Pd.js` likely contain framework/runtime/vendor code and major landing page logic.\n";
md += "- Smaller lazy chunks likely map to individual WebGL scenes and should be analyzed next for Three.js/shader code.\n";

fs.writeFileSync(outPath, md, "utf8");
console.log(`Bundle analysis written to ${outPath}`);
