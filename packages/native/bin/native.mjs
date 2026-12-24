#!/usr/bin/env node
// native's CLI: writes a theme from a hash made at https://native.neonanomaly.io/themes/,
// and checks HTML against the rules in DESIGN.md.
// Dev tooling only. Nothing here ships to the browser.
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import { extname, join, resolve } from "node:path";
import { createInterface } from "node:readline/promises";
import { themeEngine } from "../theme.mjs";

const THEMES = "https://native.neonanomaly.io/themes/";
const E = themeEngine();

const help = `native: HTML, finished.

Usage
  npx @neonanomaly/native init [hash] [--out file]   Write a theme file (default ./native-theme.css)
      --design      Also write DESIGN.md, which tells coding agents what HTML to write
      --no-design   Don't ask about it
  npx @neonanomaly/native theme [hash]               Print a theme's CSS to stdout
  npx @neonanomaly/native check <where...>           Check HTML against the rules in DESIGN.md
      Where is a file, a folder of .html files, a URL, or - for stdin
      --ignore a,b  Skip these rules. The name of each is at the end of its message
  npx @neonanomaly/native help                       Show this help

A hash is 15 characters, in this order:
  base     6 hex digits, any color (it tints the neutrals). Try ${Object.keys(E.bases).join(", ")}
  accent   6 hex digits, your brand color. Try ${Object.keys(E.accents).join(", ")}
  radius   ${E.radii.map((r, i) => `${i} ${r}`).join(", ")}
  density  ${list(E.densities)}
  font     ${list(E.fonts)}

The default is ${E.encode(E.fallback)}. Build one by eye at ${THEMES}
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

/** --design or --no-design decides. Otherwise ask, but only where someone can answer. */
async function wantsDesign() {
  if (args.includes("--design")) return true;
  if (args.includes("--no-design")) return false;
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    process.stdout.write("\nUsing a coding agent? Add --design to write a DESIGN.md that tells it what HTML to write.\n");
    return false;
  }
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await prompt.question("\nWrite DESIGN.md too? It tells coding agents what HTML to write. (Y/n) ");
  prompt.close();
  return !/^n/i.test(answer.trim());
}

async function writeDesign() {
  const design = await readFile(new URL("../DESIGN.md", import.meta.url));
  try {
    // wx fails if the file exists, so a DESIGN.md someone wrote is never replaced.
    await writeFile(resolve("DESIGN.md"), design, { flag: "wx" });
    process.stdout.write("\nWrote DESIGN.md. Tell your agent to read it before it writes HTML.\n");
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    process.stdout.write("\nLeft DESIGN.md alone, because you already have one.\n");
  }
}

const SOURCE = new Set([".astro", ".js", ".jsx", ".md", ".mdx", ".mjs", ".svelte", ".ts", ".tsx", ".vue"]);
const REPEATS = 5; // Problems shown per rule and page. A page full of classes shouldn't hide the rest.

async function* htmlFiles(folder) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "node_modules" && !entry.name.startsWith(".")) yield* htmlFiles(path);
    } else if (/\.html?$/i.test(entry.name)) yield path;
  }
}

/** Turn one argument of `native check` into pages: [name, html] pairs. */
async function* pagesAt(where) {
  if (where === "-") {
    let html = "";
    process.stdin.setEncoding("utf8");
    for await (const chunk of process.stdin) html += chunk;
    yield ["stdin", html];
  } else if (/^https?:\/\//i.test(where)) {
    const response = await fetch(where).catch((error) => fail(`can't reach ${where} (${error.cause?.code ?? error.message}).`));
    if (!response.ok) fail(`${where} answered ${response.status}.`);
    if (!/html/i.test(response.headers.get("content-type") ?? "")) fail(`${where} isn't an HTML page.`);
    yield [where, await response.text()];
  } else {
    const info = await stat(where).catch(() => fail(`can't find ${where}. For a URL, start it with http:// or https://.`));
    if (info.isDirectory()) {
      let found = false;
      for await (const path of htmlFiles(where)) {
        found = true;
        yield [path, await readFile(path, "utf8")];
      }
      if (!found) fail(`there are no .html files in ${where}.`);
    } else if (SOURCE.has(extname(where).toLowerCase())) {
      fail(`${where} isn't HTML yet. Check the page it makes: a built .html file, or its URL while your dev server runs.`);
    } else yield [where, await readFile(where, "utf8")];
  }
}

async function check(argv) {
  const { checkHtml, rules } = await import("../check.mjs");
  const places = [];
  const ignore = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--ignore") ignore.push(...(argv[++i] ?? "").split(","));
    else if (argv[i].startsWith("--ignore=")) ignore.push(...argv[i].slice(9).split(","));
    else if (argv[i].startsWith("--")) fail(`unknown option "${argv[i]}". Run "native help".`);
    else places.push(argv[i]);
  }
  for (const rule of ignore) {
    if (!Object.hasOwn(rules, rule)) fail(`there is no rule "${rule}". The rules are ${Object.keys(rules).join(", ")}.`);
  }
  if (!places.length) fail("say what to check: a file, a folder, a URL, or - for stdin.");

  let pages = 0;
  let total = 0;
  let classes = false;
  for (const where of places) {
    for await (const [name, html] of pagesAt(where)) {
      pages++;
      const shown = {};
      for (const { rule, line, column, message } of checkHtml(html, { ignore })) {
        total++;
        classes ||= rule === "class";
        shown[rule] = (shown[rule] ?? 0) + 1;
        if (shown[rule] <= REPEATS) console.log(`${name}:${line}:${column} ${message} (${rule})`);
      }
      for (const [rule, count] of Object.entries(shown)) {
        if (count > REPEATS) console.log(`${name} has ${count - REPEATS} more like these. (${rule})`);
      }
    }
  }

  const checked = `${pages} ${pages === 1 ? "page" : "pages"}`;
  if (!total) {
    console.log(`No problems in ${checked}. Now go through "Check your work" in DESIGN.md for what a program can't see.`);
    return;
  }
  console.log(`\n${total} ${total === 1 ? "problem" : "problems"} in ${checked}.`);
  if (classes) console.log("If this project has its own class system on top of native, add --ignore class.");
  process.exitCode = 1;
}

const args = process.argv.slice(2);
const command = args[0];
const outAt = args.indexOf("--out");
const out = outAt === -1 ? "native-theme.css" : args[outAt + 1];
const rest = args.slice(1).filter((a, i) => !a.startsWith("--") && args[i] !== "--out");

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
  if (await wantsDesign()) await writeDesign();
} else if (command === "check") {
  await check(args.slice(1));
} else {
  fail(`unknown command "${command}". Run "native help".`);
}
