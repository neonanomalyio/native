// The token block at the top of DESIGN.md (https://github.com/google-labs-code/design.md),
// read from the library's own CSS so the two can't disagree. The build fills in native's
// defaults; the CLI fills in a theme's. Node only: nothing here ships to the browser.
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

/** [name in DESIGN.md, custom property]. The first four use the format's own names. */
const colors = [
  ["primary", "--accent"],
  ["on-primary", "--accent-fg"],
  ["background", "--bg"],
  ["on-background", "--fg"],
  ["surface", "--surface"],
  ["muted", "--muted"],
  ["border", "--border"],
  ["border-strong", "--border-strong"],
  ["danger", "--danger"],
  ["warning", "--warning"],
  ["success", "--success"],
];

/** The front matter, with a theme's [property, value] pairs over native's defaults. */
export function frontMatter(theme = []) {
  const css = read("./src/01-tokens.css");
  const root = css.slice(css.indexOf(":root"), css.indexOf("@media"));
  const tokens = new Map([...root.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()]));
  for (const [k, v] of theme) tokens.set(k, v);
  const get = (name) => {
    if (!tokens.has(name)) throw new Error(`design: native has no ${name} token`);
    return tokens.get(name);
  };
  // light-dark(a, b), where a and b can hold parentheses but no commas.
  const side = (name, i) => {
    const pair = get(name).match(/^light-dark\(([^,]+), ([^,]+)\)$/);
    if (!pair) throw new Error(`design: ${name} is not a light-dark() pair`);
    return pair[i + 1];
  };

  const base = read("./src/02-base.css");
  const heading = base.match(/h1, h2, h3, h4, h5, h6 \{([^}]+)\}/)[1];
  const rule = (block, property) => block.match(new RegExp(`${property}:\\s*([^;]+);`))[1];
  const size = (h) => base.match(new RegExp(`^  ${h} \\{ font-size: ([^;]+);`, "m"))[1];
  const font = JSON.stringify(get("--font").replaceAll('"', "'"));
  const type = (name, fontSize, weight, lineHeight, spacing) => [
    `  ${name}:`,
    `    fontFamily: ${font}`,
    `    fontSize: ${fontSize}`,
    `    fontWeight: ${weight}`,
    `    lineHeight: ${lineHeight}`,
    ...(spacing ? [`    letterSpacing: ${spacing}`] : []),
  ];
  const scheme = (name, i) => [`  ${name}:`, ...colors.map(([k, v]) => `    ${k}: "${side(v, i)}"`)];

  return [
    "---",
    "version: alpha",
    "name: native",
    "description: Semantic HTML, styled by one stylesheet. No classes, no components, no JavaScript.",
    "colors:",
    ...scheme("light", 0),
    ...scheme("dark", 1),
    "typography:",
    ...["h1", "h2"].flatMap((h) => type(h, size(h), rule(heading, "font-weight"), rule(heading, "line-height"), rule(heading, "letter-spacing"))),
    ...type("body", "1rem", 400, 1.6),
    ...type("small", get("--small"), 400, 1.6),
    "spacing:",
    ...["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"].map((s) => `  ${s}: ${get(`--space-${s}`).replace(/\s.*/, "")}`),
    `  control: ${get("--control")}`,
    "rounded:",
    `  md: ${get("--radius")}`,
    "motion:",
    "  state-change:",
    `    duration: ${get("--duration")}`,
    "    delay: 0ms",
    "    timingFunction: ease-out",
    "---",
  ].join("\n");
}

/** DESIGN.md, with the tokens of a theme (or native's own). */
export const designMd = (theme) => read("./DESIGN.md").replace(/^---\n[\s\S]*?\n?---(?=\n)/, () => frontMatter(theme));
