// Renders post.md with marked's defaults (GitHub-flavored Markdown).
// Run it directly to print the HTML: node examples/markdown/render.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

export const source = readFileSync(new URL("./post.md", import.meta.url), "utf8");

export function render(markdown = source) {
  return marked.parse(markdown, { async: false });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.stdout.write(render());
}
