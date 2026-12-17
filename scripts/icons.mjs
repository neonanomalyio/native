// Builds the docs' icon sprite from the vendored Phosphor SVGs (packages/native/icons, MIT).
// Only the icons the docs use are listed. Run: node scripts/icons.mjs
import { readFileSync, writeFileSync } from "node:fs";

const docsIcons = ["info", "dots-three", "x", "sun", "moon", "sparkle", "arrow-u-up-left", "copy", "check", "github-logo"];
const symbols = docsIcons.map((name) => {
  const svg = readFileSync(new URL(`../packages/native/icons/${name}.svg`, import.meta.url), "utf8");
  const inner = svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  return `<symbol id="${name}" viewBox="0 0 256 256">${inner}</symbol>`;
});
writeFileSync(
  new URL("../apps/docs/public/icons.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor">\n<!-- Phosphor Icons (regular), MIT License, https://phosphoricons.com -->\n${symbols.join("\n")}\n</svg>\n`,
);
console.log(`icons.svg: ${docsIcons.length} icons`);
