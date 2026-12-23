#!/usr/bin/env node
/**
 * Runs after next build. No page here has a client component, so React's runtime would load,
 * walk the page and change nothing. This takes it out: the site ships the HTML, native.css,
 * and the few small scripts it uses itself.
 *
 * If a page ever needs "use client", this script has to go (or skip that page). It fails the
 * build when it finds one, or when anything still points at /_next/.
 */
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const out = join(root, "out");

for (const dir of ["app", "components", "lib", "content"]) {
  for (const name of readdirSync(join(root, dir), { recursive: true })) {
    if (!/\.tsx?$/.test(name)) continue;
    if (/^\s*["']use client["']/m.test(readFileSync(join(root, dir, name), "utf8")))
      throw new Error(`strip-runtime: ${dir}/${name} is a client component, which needs the runtime this script removes`);
  }
}

let pages = 0;
for (const name of readdirSync(out, { recursive: true })) {
  const file = join(out, name);
  // Data for Next's client-side navigation. The site uses plain links.
  if (/(^|\/)(index|404|_not-found|__next\.[^/]*)\.txt$/.test(name)) {
    rmSync(file);
    continue;
  }
  if (!name.endsWith(".html") || name.startsWith("demos/")) continue;

  const html = readFileSync(file, "utf8")
    // The runtime, the page data it reads, and the preloads for both.
    .replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/g, (script, attributes, code) =>
      /\ssrc="\/_next\//.test(attributes) || /^\(?(self\.__next_|globalThis\["TURBOPACK"\]|globalThis\.TURBOPACK)/.test(code) ? "" : script,
    )
    .replace(/<link\b[^>]*\shref="\/_next\/[^>]*>/g, "")
    // React's own markers.
    .replace(/<!--(?: |\$|\/\$)-->/g, "")
    .replace('<div hidden=""></div>', "");
  if (/\/_next\/|__next_f/.test(html)) throw new Error(`strip-runtime: ${relative(out, file)} still uses Next's runtime`);
  writeFileSync(file, html);
  pages++;
}
rmSync(join(out, "_next"), { recursive: true, force: true });
console.log(`strip-runtime: ${pages} pages are plain HTML`);
