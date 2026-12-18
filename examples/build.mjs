#!/usr/bin/env node
// Renders every example to a static demo page that loads native.css and nothing else.
// Usage: node build.mjs <outdir>   (the docs run it with ../apps/docs/public/demos)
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
  writeFileSync(join(dir, "index.html"), html);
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

console.log(`examples: wrote 4 demos to ${out}`);
