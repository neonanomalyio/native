#!/usr/bin/env node
// native's CLI: writes a theme from a hash made at https://native.neonanomaly.io/themes/.
// Dev tooling only. Nothing here ships to the browser.
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { themeEngine } from "../theme.mjs";

const URL = "https://native.neonanomaly.io/themes/";
const E = themeEngine();

const help = `native: HTML, finished.

Usage
  npx @neonanomaly/native init [hash] [--out file]   Write a theme file (default ./native-theme.css)
  npx @neonanomaly/native theme [hash]               Print a theme's CSS to stdout
  npx @neonanomaly/native help                       Show this help

A hash is 15 characters, in this order:
  base     6 hex digits, any color (it tints the neutrals). Try ${Object.keys(E.bases).join(", ")}
  accent   6 hex digits, your brand color. Try ${Object.keys(E.accents).join(", ")}
  radius   ${E.radii.map((r, i) => `${i} ${r}`).join(", ")}
  density  ${list(E.densities)}
  font     ${list(E.fonts)}

The default is ${E.encode(E.fallback)}. Build one by eye at ${URL}
`;

function list(choices) {
  return Object.entries(choices).map(([k, v]) => `${k} ${v.label}`).join(", ");
}

function parse(hash) {
  if (hash === undefined) return E.fallback;
  const theme = E.decode(hash);
  const legacy = /^[a-z][a-z0-9][0-5][a-z][a-z]$/.test(hash);
  if (!legacy && E.encode(theme) !== hash.toLowerCase()) {
    fail(`"${hash}" is not a theme hash. It needs 15 characters, like ${E.encode(E.fallback)}. Run "native help".`);
  }
  if (legacy && !/^[nszgl][nbvgor][0-5][cdr][isem]$/.test(hash)) fail(`"${hash}" has a character native doesn't know.`);
  return theme;
}

function fail(message) {
  process.stderr.write(`native: ${message}\n`);
  process.exit(1);
}

const args = process.argv.slice(2);
const command = args[0];
const outAt = args.indexOf("--out");
const out = outAt === -1 ? "native-theme.css" : args[outAt + 1];
const rest = args.slice(1).filter((a, i) => a !== "--out" && args[i] !== "--out");

if (!command || ["help", "--help", "-h"].includes(command)) {
  process.stdout.write(help);
} else if (command === "theme") {
  process.stdout.write(E.css(parse(rest[0])) + "\n");
} else if (command === "init") {
  if (!out) fail("--out needs a file name.");
  const theme = parse(rest[0]);
  const file = resolve(out);
  await writeFile(file, E.css(theme) + "\n");
  process.stdout.write(
    `Wrote theme ${E.encode(theme)} to ${out}\n\n` +
      `Load it after native.css:\n` +
      `  <link rel="stylesheet" href="native.css">\n` +
      `  <link rel="stylesheet" href="${out}">\n`,
  );
} else {
  fail(`unknown command "${command}". Run "native help".`);
}
