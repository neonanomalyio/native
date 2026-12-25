#!/usr/bin/env node
/**
 * Automated accessibility results for every component page, written to
 * apps/docs/content/a11y.json and shown on each page under "Test results".
 *
 * For each example it records, in Chromium:
 *   - axe-core violations, in light and in dark mode
 *   - the keyboard tab stops, in order, with their role and name
 *   - the accessibility tree, as Playwright's ARIA snapshot
 *   - whether anything still moves by itself with prefers-reduced-motion: reduce
 *     (what only follows the scroll position or a slider doesn't count)
 *
 * Screen reader passes (VoiceOver, NVDA) can't be automated. They live in
 * apps/docs/content/a11y-manual.json, filled in by hand.
 *
 * Usage: pnpm --filter docs build && pnpm audit:a11y
 */
import { createServer } from "node:http";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { extname, join, resolve } from "node:path";
import { chromium } from "playwright";

const root = resolve(import.meta.dirname, "..");
const out = join(root, "apps/docs/out");
const require = createRequire(import.meta.url);
const axeSource = await readFile(require.resolve("axe-core/axe.min.js"), "utf8");
const axeVersion = require("axe-core/package.json").version;

const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".wav": "audio/wav" };
const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (path.endsWith("/")) path += "index.html";
  try {
    const body = await readFile(join(out, path));
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

// Old addresses that only send people on to another page, like components/navigation.
const redirects = new Set(await readdir("apps/docs/public/components").catch(() => []));

// Every built component page: apps/docs/out/components/<slug>/index.html.
const slugs = (await readdir(join(out, "components"), { withFileTypes: true }).catch(() => []))
  .filter((d) => d.isDirectory() && !d.name.startsWith("_") && !redirects.has(d.name))
  .map((d) => d.name)
  .sort();
if (!slugs.length) throw new Error("Build the docs first: pnpm --filter docs build");

// Element.computedRole and computedName are behind this flag in Chromium.
const browser = await chromium.launch({ args: ["--enable-blink-features=ComputedAccessibilityInfo"] });
const results = {};
const examples = '[role="group"][aria-label$=" example"]';

for (const slug of slugs) {
  const url = `${base}/components/${slug}/`;
  const entry = { axe: {}, keyboard: [], tree: [], motion: [] };

  for (const scheme of ["light", "dark"]) {
    const page = await browser.newPage({ colorScheme: scheme });
    await page.goto(url);
    await page.addScriptTag({ content: axeSource });
    const found = await page.evaluate(
      (sel) => document.querySelector(sel) ? axe.run({ include: [...document.querySelectorAll(sel)] }, { resultTypes: ["violations"] }) : { violations: [] },
      examples,
    );
    entry.axe[scheme] = found.violations.map((v) => `${v.id} (${v.nodes.length})`);
    await page.close();
  }

  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto(url);
  const groups = page.locator(examples);
  for (let i = 0; i < (await groups.count()); i++) {
    const group = groups.nth(i);
    entry.tree.push({ label: await group.getAttribute("aria-label"), snapshot: await group.ariaSnapshot() });

    // Real Tab presses, starting just before the example, until focus leaves it.
    await group.evaluate((el) => {
      el.tabIndex = -1;
      el.focus();
    });
    const stops = [];
    for (let n = 0; n < 40; n++) {
      await page.keyboard.press("Tab");
      const stop = await page.evaluate((sel) => {
        const el = document.activeElement;
        if (!el?.closest(sel)) return null;
        return `${el.computedRole || el.localName}${el.computedName ? ` "${el.computedName}"` : ""}`;
      }, examples);
      if (!stop) break;
      stops.push(stop);
    }
    await group.evaluate((el) => el.removeAttribute("tabindex"));
    entry.keyboard.push(...stops);

    entry.motion.push(
      ...(await group.evaluate((el) =>
        [el, ...el.querySelectorAll("*")]
          .filter((e) => e.getAnimations().some((a) => a.playState === "running" && a.timeline instanceof DocumentTimeline))
          .map((e) => e.localName),
      )),
    );
  }
  await page.close();
  results[slug] = entry;
  process.stdout.write(".");
}

const version = browser.version();
await browser.close();
server.close();

const report = {
  date: new Date().toISOString().slice(0, 10),
  browser: `Chromium ${version.split(".")[0]}`,
  axe: axeVersion,
  patterns: results,
};
await writeFile(join(root, "apps/docs/content/a11y.json"), JSON.stringify(report, null, 2) + "\n");
const failing = Object.entries(results).filter(([, r]) => r.axe.light.length || r.axe.dark.length || r.motion.length);
console.log(`\n${slugs.length} patterns, ${failing.length} with problems${failing.length ? ": " + failing.map(([s]) => s).join(", ") : ""}`);
process.exit(failing.length ? 1 : 0);
