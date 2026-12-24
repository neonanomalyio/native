#!/usr/bin/env node
// Renders every example to a static demo page that loads native.css and nothing else.
// Usage: node build.mjs <outdir>   (the docs run it with ../apps/docs/public/demos)
import { spawn, spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";
import { themeEngine } from "@neonanomaly/native/theme";
import { render as renderMarkdown } from "./markdown/render.mjs";
import { renderPage as renderForm, validate } from "./server-form/server.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.argv[2] ?? "demos");

// Not part of the examples: applies a ?theme= hash from the docs' theme builder, if the URL has one.
const themeScript = `<script>
(() => {
  const hash = new URLSearchParams(location.search).get("theme");
  if (!hash) return;
  const E = (${themeEngine.toString()})();
  const sheet = new CSSStyleSheet();
  sheet.replaceSync("@layer native.tokens { :root {" + E.tokens(E.decode(hash)).map(([k, v]) => k + ": " + v).join("; ") + "} }");
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
})();
</script>`;

const page = (title, body) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="stylesheet" href="/native.css">
</head>
<body>
${body}
${themeScript}
</body>
</html>
`;

function write(slug, html, assets = []) {
  const dir = join(out, slug);
  mkdirSync(dir, { recursive: true });
  // In the docs' frame, autofocus would pull focus away from the page around it.
  html = html.replace(/(<div\b[^>]*) autofocus(?:="")?/g, "$1");
  // The docs show each demo in a frame. Search engines should list the docs page, not the frame.
  const head = html.indexOf("</head>");
  if (head < 0) throw new Error(`examples: ${slug} has no </head>`);
  writeFileSync(join(dir, "index.html"), `${html.slice(0, head)}<meta name="robots" content="noindex">\n${html.slice(head)}`);
  for (const asset of assets) copyFileSync(join(here, slug, asset), join(dir, asset));
}

// React: compile the TSX with TypeScript (no bundler), then server-render it.
async function renderReact() {
  const tmp = join(here, "react", ".build");
  mkdirSync(tmp, { recursive: true });
  for (const name of ["App", "render"]) {
    const source = readFileSync(join(here, "react", `${name}.tsx`), "utf8");
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    });
    writeFileSync(join(tmp, `${name}.mjs`), outputText.replace(/from "\.\/App"/, 'from "./App.mjs"'));
  }
  const { render } = await import(pathToFileURL(join(tmp, "render.mjs")).href);
  const html = render();
  rmSync(tmp, { recursive: true, force: true });
  return html;
}

// Next.js: build the real app, start it, and submit the form the way a browser with no
// JavaScript would. The demo is the HTML the server sends back, with Next's scripts removed.
async function snapshotNext() {
  const app = join(here, "nextjs");
  const next = join(app, "node_modules", ".bin", "next");
  const built = spawnSync(next, ["build"], { cwd: app, encoding: "utf8" });
  if (built.status !== 0) throw new Error(`examples: next build failed\n${built.stdout}${built.stderr}`);

  const port = 4400 + Math.floor(Math.random() * 500);
  const server = spawn(next, ["start", "-p", String(port)], { cwd: app, stdio: "ignore" });
  const url = `http://127.0.0.1:${port}/`;
  try {
    let first;
    for (let i = 0; i < 100 && !first; i++) {
      first = await fetch(url).then((r) => r.text()).catch(() => new Promise((r) => setTimeout(r, 100)));
    }
    if (!first) throw new Error("examples: next start didn't answer");

    // The hidden fields React renders so the Server Action works without JavaScript.
    const form = new FormData();
    for (const [, name, value = ""] of first.matchAll(/<input type="hidden" name="([^"]+)"(?: value="([^"]*)")?\/>/g)) {
      form.append(name, value.replaceAll("&quot;", '"').replaceAll("&amp;", "&"));
    }
    for (const [k, v] of Object.entries({ name: "Billing", slug: "docs", framework: "", visibility: "private" })) form.append(k, v);
    const html = await fetch(url, { method: "POST", body: form }).then((r) => r.text());

    return html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
      .replace(/<link rel="preload" as="script"[^>]*\/>/g, "")
      // React writes action="" on Server Action forms. It's invalid HTML and means the same as no action.
      .replace(/(<form[^>]*) action=""/g, "$1")
      .replace(/<link rel="stylesheet" href="\/_next\/[^"]+"[^>]*\/>/, '<link rel="stylesheet" href="/native.css"/>')
      .replace("</body>", `${themeScript}\n</body>`);
  } finally {
    server.kill();
  }
}

rmSync(out, { recursive: true, force: true });

write("markdown", page("Release notes: 2.4", `<main>\n<article>\n${renderMarkdown()}</article>\n</main>`));

write(
  "cms",
  page("What we learned shipping a design system with no classes", `<main>\n${readFileSync(join(here, "cms", "post.html"), "utf8")}</main>`),
  ["cover.svg", "chart.svg"],
);

// The form as it comes back from the server after a submit with two mistakes.
const values = { name: "Alex Rivera", email: "alex@", plan: "Pro", billing: "yearly", about: "" };
write("server-form", renderForm({ values, errors: validate(values) }).replace("</body>", `${themeScript}\n</body>`));

write("react", page("Team settings", await renderReact()));

write("nextjs", await snapshotNext());

console.log(`examples: wrote 5 demos to ${out}`);
