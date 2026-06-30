const fs = require("fs");
const path = require("path");

const root = process.cwd();
const nuxtDir = path.join(root, "public", "_nuxt");
const outDir = path.join(root, "docs", "recovery", "shaders");
fs.mkdirSync(outDir, { recursive: true });

const files = fs.readdirSync(nuxtDir).filter((file) => file.endsWith(".js"));

function extractTemplateStrings(code) {
  const results = [];
  const re = /`([\s\S]*?)`/g;
  let match;
  while ((match = re.exec(code))) {
    const value = match[1];
    if (/void\s+main|uniform\s+|gl_FragColor|gl_Position|varying\s+/.test(value)) {
      results.push(value);
    }
  }
  return results;
}

function extractResources(code) {
  return [...code.matchAll(/\/images\/landing\/[^"'`),]+/g)].map((m) => m[0]);
}

function sceneSnippets(code) {
  const snippets = [];
  const terms = ["Landing1IntroWebGl", "Landing5NexusWebGl", "Landing7ConnectoryWebGl", "Landing9TestimonialsWebGl", "Landing2GetSeenWebGl"];
  for (const term of terms) {
    const index = code.indexOf(term);
    if (index >= 0) snippets.push({ term, snippet: code.slice(Math.max(0, index - 1200), index + 2600) });
  }
  return snippets;
}

let report = "# Shader And WebGL Extraction\n\nGenerated: 2026-06-30\n\n";
report += "## Extracted Shader Strings\n\n";

for (const file of files) {
  const code = fs.readFileSync(path.join(nuxtDir, file), "utf8");
  const shaders = extractTemplateStrings(code);
  if (!shaders.length) continue;
  report += `### ${file}\n\n`;
  shaders.forEach((shader, index) => {
    const shaderPath = path.join(outDir, `${file.replace(/\.js$/, "")}-${index + 1}.glsl`);
    fs.writeFileSync(shaderPath, shader, "utf8");
    report += `- ${path.basename(shaderPath)}\n`;
  });
  report += "\n";
}

report += "## Landing Resource References\n\n";
for (const file of files) {
  const code = fs.readFileSync(path.join(nuxtDir, file), "utf8");
  const resources = [...new Set(extractResources(code))];
  if (!resources.length) continue;
  report += `### ${file}\n\n`;
  for (const resource of resources) report += `- \`${resource}\`\n`;
  report += "\n";
}

report += "## Scene Snippets\n\n";
for (const file of files) {
  const code = fs.readFileSync(path.join(nuxtDir, file), "utf8");
  const snippets = sceneSnippets(code);
  if (!snippets.length) continue;
  report += `### ${file}\n\n`;
  for (const item of snippets) {
    const snippetPath = path.join(outDir, `${file.replace(/\.js$/, "")}-${item.term}.js.txt`);
    fs.writeFileSync(snippetPath, item.snippet, "utf8");
    report += `- ${item.term}: ${path.basename(snippetPath)}\n`;
  }
  report += "\n";
}

report += "## Interpretation\n\n";
report += "- The production chunks include readable shader template strings and Three.js scene setup code.\n";
report += "- The hero uses a Flow-style curve deformation with `spineTexture`, `pathOffset`, `pathSegment`, `spineOffset`, `spineLength`, and `flow` uniforms.\n";
report += "- Product/Connectory/Testimonial scenes use image planes with `progress`, `progressScale`, `offset`, and `radius` uniforms to bend/reveal images.\n";
report += "- Because Chrome DevTools MCP is unavailable, runtime `shaderSource` interception is not captured yet. Static extraction is sufficient for a first maintainable port, but final shader parity should be verified later with DevTools MCP or a WebGL interception script injected before app boot.\n";

fs.writeFileSync(path.join(root, "docs", "recovery", "03-webgl-shader-analysis.md"), report, "utf8");
console.log("Shader extraction complete");
