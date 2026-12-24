/**
 * llms.txt and llms-full.txt (https://llmstxt.org): the site for agents.
 * The rules themselves are packages/native/DESIGN.md, which also ships in the npm
 * package, so agents read the same ones on the web and in node_modules.
 */
import { patternsByGroup, type Pattern } from "@/content/patterns";
import { examples } from "@/content/examples";
import { designMd } from "@/lib/design-md";
import { site } from "@/lib/site";

const install = `## Install

\`\`\`sh
npm install @neonanomaly/native
\`\`\`

Or link it with no install, from jsDelivr:

\`\`\`html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@neonanomaly/native@0/dist/native.css">
\`\`\``;

/** Which stylesheet to load as well, for the components native.css leaves out. */
const addOn = (p: Pattern) => (p.addOn ? ` Add-on: load \`@neonanomaly/native/${p.addOn}.css\` after native.css.` : "");

export function llms() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.tagline} ${site.description}`,
    "",
    "Write semantic HTML with the right ARIA states and native.css styles it. There are no classes or components to learn: the rules for agents are in DESIGN.md, linked below. Read it before you write any HTML.",
    "",
    install,
    "",
    "## Docs",
    "",
    `- [DESIGN.md](${site.url}/design.md): which element to use, how to lay out a page, example pages and a checklist`,
    `- [Full reference](${site.url}/llms-full.txt): DESIGN.md plus every component's markup in one file`,
    `- [Getting started](${site.url}/getting-started/)`,
    `- [Markup](${site.url}/markup/): what to write for each look, state and layout`,
    `- [Customizing](${site.url}/customizing/): tokens, layers and overrides`,
    `- [Themes](${site.url}/themes/): build a theme, then \`npx @neonanomaly/native init <hash>\``,
    "",
    "## Components",
    "",
    ...patternsByGroup().flatMap(({ group, items }) => [
      `### ${group}`,
      "",
      ...items.map((p) => `- [${p.title}](${site.url}/components/${p.slug}/): \`${p.element}\` ${p.summary}${addOn(p)}`),
      "",
    ]),
    "## Examples",
    "",
    ...examples.map((e) => `- [${e.title}](${site.url}/examples/${e.slug}/): ${e.summary}`),
    "",
  ];
  return lines.join("\n");
}

function markup(p: Pattern) {
  const blocks = p.sections
    ? p.sections.map((s) => `#### ${s.title}\n\n\`\`\`html\n${s.html.trim()}\n\`\`\``)
    : [`\`\`\`html\n${(p.html ?? "").trim()}\n\`\`\``];
  return blocks.join("\n\n");
}

export function llmsFull() {
  const sections = patternsByGroup().flatMap(({ group, items }) => [
    `## ${group}`,
    "",
    ...items.flatMap((p) => [
      `### ${p.title}`,
      "",
      `\`${p.element}\` ${p.summary}${addOn(p)}`,
      "",
      markup(p),
      "",
      "What you add:",
      "",
      ...p.add.map((a) => `- ${a}`),
      "",
    ]),
  ]);
  // Without its front matter, and titled by its file name.
  const design = designMd().replace(/^---\n[\s\S]*?\n---\n+/, "").replace(/^# .*$/m, "# DESIGN.md");
  return [`# ${site.name}: full reference`, "", `> ${site.tagline} ${site.description}`, "", install, "", design, "# Components", "", ...sections].join("\n");
}
