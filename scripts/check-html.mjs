#!/usr/bin/env node
/*
 * Guards the goal: open any built page and see plain HTML.
 *
 *   1. The rules `native check` gives everyone, from packages/native/check.mjs.
 *   2. No inline event handlers, and no data-* attributes except data-layout.
 *   3. Valid HTML, checked by the W3C Nu validator (needs Java).
 *
 * Pages under demos/ are real-world HTML (a CMS post, Markdown output) that keeps its
 * own classes on purpose, so they skip 1 and 2 but are still validated.
 *
 * Usage: node scripts/check-html.mjs [dir]   (default: apps/docs/out)
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { parse } from "parse5";
import { checkHtml } from "../packages/native/check.mjs";

const require = createRequire(import.meta.url);
const root = process.argv[2] ?? "apps/docs/out";

/* Where a docs page breaks a rule on purpose: [page, rule, message]. */
const ON_PURPOSE = [
  // The search is dismissed by clicking away or Escape, like a command palette.
  [/./, "dialog-close", /commandfor="site-search"/],
  // Examples that are right on their own, inside a page that has its own <h1> and <nav>s.
  [/^components\/typography\//, "h1", /./],
  [/^components\/sidebar\//, "nav-name", /./],
];

/* Validator messages about features newer than the validator itself. */
const VALIDATOR_KNOWN = [/Attribute “interestfor” not allowed/];

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* htmlFiles(path);
    else if (name.endsWith(".html")) yield path;
  }
}

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
  if (node.content) yield* elements(node.content); // <template>
}

const problems = [];
let pages = 0;

for (const file of htmlFiles(root)) {
  pages++;
  const page = relative(root, file);
  if (page.startsWith("demos/")) continue;
  const html = readFileSync(file, "utf8");
  for (const { rule, line, column, message } of checkHtml(html)) {
    if (ON_PURPOSE.some(([where, name, about]) => name === rule && where.test(page) && about.test(message))) continue;
    problems.push(`${page}:${line}:${column} ${message} (${rule})`);
  }
  const doc = parse(html, { sourceCodeLocationInfo: true });
  for (const el of elements(doc)) {
    for (const { name, value } of el.attrs ?? []) {
      const where = `${page}:${el.sourceCodeLocation?.startLine ?? "?"} <${el.tagName}>`;
      if (/^on[a-z]+$/.test(name)) problems.push(`${where} ${name}="${value}" (inline script)`);
      else if (name.startsWith("data-") && name !== "data-layout") problems.push(`${where} ${name}="${value}"`);
    }
  }
}

let validator = [];
try {
  const jar = require.resolve("vnu-jar/build/dist/vnu.jar");
  execFileSync("java", ["-jar", jar, "--skip-non-html", "--errors-only", "--format", "gnu", root], {
    stdio: ["ignore", "ignore", "pipe"],
  });
} catch (error) {
  if (error.code === "ENOENT") {
    console.warn("Java not found: skipped HTML validation.");
  } else {
    validator = String(error.stderr ?? "")
      .split("\n")
      .filter((line) => line.includes(": error: "))
      .filter((line) => !VALIDATOR_KNOWN.some((re) => re.test(line)))
      .map((line) => line.replace(/^"?file:[^"]*?\/out\//, "").replace(/^.*?\/out\//, ""));
  }
}

for (const p of problems) console.log(`rule       ${p}`);
for (const v of validator) console.log(`invalid    ${v}`);

const total = problems.length + validator.length;
console.log(`\n${pages} pages: ${problems.length} rule problems, ${validator.length} validation errors.`);
process.exit(total ? 1 : 0);
