/**
 * llms.txt and llms-full.txt (https://llmstxt.org): the site for agents.
 * The contract itself is packages/native/AGENTS.md, which also ships in the npm
 * package, so agents read the same rules on the web and in node_modules.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { patternsByGroup, type Pattern } from "@/content/patterns";
import { examples } from "@/content/examples";
import { site } from "@/lib/site";

const agents = () => readFileSync(join(process.cwd(), "..", "..", "packages", "native", "AGENTS.md"), "utf8");

const install = `## Install

\`\`\`sh
npm install @neonanomaly/native
\`\`\`

Or link it with no install (from jsDelivr, once the package is on npm):

\`\`\`html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@neonanomaly/native@0/dist/native.css">
\`\`\``;

export function llms() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.tagline} ${site.description}`,
    "",
    "Write semantic HTML with the right ARIA states and native.css styles it. There are no classes or components to learn: the rules for agents are in AGENTS.md, linked below and shipped in the npm package at node_modules/@neonanomaly/native/AGENTS.md.",
    "",
    install,
    "",
    "## Docs",
    "",
    `- [AGENTS.md: the HTML contract](${site.github}/blob/main/packages/native/AGENTS.md): what to write so native can style it`,
    `- [Full reference](${site.url}/llms-full.txt): the contract plus every component's markup in one file`,
    `- [Getting started](${site.url}/getting-started/)`,
    `- [Customizing](${site.url}/customizing/): tokens, layers and overrides`,
    `- [Themes](${site.url}/themes/): build a theme, then \`npx @neonanomaly/native init <hash>\``,
    `- [Not native yet](${site.url}/not-native/): what still needs a script`,
    "",
    "## Components",
    "",
    ...patternsByGroup().flatMap(({ group, items }) => [
      `### ${group}`,
      "",
      ...items.map((p) => `- [${p.title}](${site.url}/components/${p.slug}/): \`${p.element}\` ${p.summary}`),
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
      `\`${p.element}\` ${p.summary}`,
      "",
      markup(p),
      "",
      "What you add:",
      "",
      ...p.add.map((a) => `- ${a}`),
      "",
    ]),
  ]);
  return [`# ${site.name}: full reference`, "", `> ${site.tagline} ${site.description}`, "", install, "", agents().replace(/^# .*\n/, "## AGENTS.md\n"), "# Components", "", ...sections].join("\n");
}
