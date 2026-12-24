import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { Code } from "@/components/Guide";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/site";
import { token, tokens } from "@/lib/tokens";

export const metadata: Metadata = pageMeta("/tokens/", pageSeo.tokens);

const groups: { id: string; title: string; intro: string; rows: [name: string, use: string][] }[] = [
  {
    id: "space",
    title: "Space",
    intro: "From 2 to 32 pixels, in rem so they grow with the reader's font size.",
    rows: [
      ["--space-2xs", "Padding inside the smallest controls"],
      ["--space-xs", "A label and its field"],
      ["--space-sm", "Yours to use; native doesn't"],
      ["--space-md", "The default step"],
      ["--space-lg", "Padding inside controls, menus and code"],
      ["--space-xl", "After paragraphs, and around the page"],
      ["--space-2xl", "After a page's title"],
      ["--space-3xl", "Around rules, and above a linked heading"],
      ["--space", "The gap everything uses unless told otherwise"],
    ],
  },
  {
    id: "size",
    title: "Size and shape",
    intro: "Two numbers change the feel of a whole app: how tall controls are and how round corners are. The two icons native draws in more than one place are tokens too: --icon-caret and --icon-check.",
    rows: [
      ["--control", "Height of buttons, inputs and selects"],
      ["--radius", "Corners. Cards and dialogs scale up from it"],
      ["--shadow-popup", "Menus, tooltips and the select picker"],
      ["--shadow-dialog", "Dialogs and toasts"],
      ["--disabled-opacity", "Disabled controls"],
      ["--measure", "Longest line of running text"],
    ],
  },
  {
    id: "type",
    title: "Type",
    intro: "Body text follows the reader's own font size, so there is no token for it. On touch screens, --field-text keeps the text in fields at 16px or more, because iOS zooms in on anything smaller.",
    rows: [
      ["--font", "Everything but code. The OS font steps in when Inter isn't loaded"],
      ["--mono", "Code, keys and output"],
      ["--small", "Labels, controls and captions"],
    ],
  },
  {
    id: "motion",
    title: "Motion",
    intro: "Every transition is timed from --duration, which drops to 0ms for people who ask for reduced motion.",
    rows: [
      ["--duration", "Every transition. Dialogs take 1.5 times as long, drawers 2 and toasts 2.5"],
      ["--ease-out", "Things that open, close or get pressed"],
      ["--ease-in-out", "Things that move across the screen"],
      ["--ease-drawer", "Drawers"],
      ["--ease-spring", "Small parts that land with a little bounce, like a switch's knob"],
    ],
  },
  {
    id: "color",
    title: "Color",
    intro: "Each one holds a light and a dark value.",
    rows: [
      ["--bg", "Page background"],
      ["--fg", "Text"],
      ["--surface", "Code, hover and pressed fills"],
      ["--muted", "Secondary text"],
      ["--border", "Dividers, cards and table rows"],
      ["--border-strong", "Field outlines"],
      ["--link", "Links"],
      ["--accent", "Primary buttons"],
      ["--accent-fg", "Text on the accent"],
      ["--accent-hover", "What a primary button mixes toward on hover"],
      ["--control-bg", "Fields and buttons in dark mode"],
      ["--danger-fg", "Text on the danger color"],
      ["--danger", "Errors and destructive buttons"],
      ["--warning", "Meters past their limit"],
      ["--success", "Meters in their good range"],
      ["--info", "Yours to use; native doesn't"],
    ],
  },
];

/* A token added to native has to be described here before the docs build again. */
const described = new Set(groups.flatMap((g) => g.rows.map(([name]) => name)));
const missing = [...tokens.keys()].filter((name) => !described.has(name));
if (missing.length) throw new Error(`Tokens page: describe ${missing.join(", ")}`);

const pixels = (name: string) => {
  const rem = token(name).match(/^([\d.]+)rem$/);
  return rem ? Number(rem[1]) * 16 : null;
};

export default function Tokens() {
  return (
    <Shell
      current="/tokens/"
      contents={groups.map((g) => [g.id, g.title])}
    >
      <hgroup>
        <h1>Tokens</h1>
        <p>
          {tokens.size} custom properties on <code>:root</code>. Set any of them in your own CSS and
          everything that uses it follows.
        </p>
      </hgroup>
      <Code>{`:root {\n  --radius: 0.75rem;\n  --control: 2.5rem;\n}`}</Code>

      {groups.map((g) => (
        <section key={g.id} aria-labelledby={g.id}>
          <h2 id={g.id}>{g.title}</h2>
          <p>
            {g.intro}
            {g.id === "color" && (
              <>
                {" "}
                <a href="/colors/">Colors</a> shows them side by side.
              </>
            )}
          </p>
          <table aria-labelledby={g.id}>
            <thead>
              <tr>
                <th scope="col">Token</th>
                <th scope="col">Value</th>
                <th scope="col">Used for</th>
              </tr>
            </thead>
            <tbody>
              {g.rows.map(([name, use]) => {
                const px = pixels(name);
                return (
                  <tr key={name}>
                    <th scope="row">
                      <code>{name}</code>
                    </th>
                    <td>
                      <code>{tokens.get(name)}</code>
                      {px !== null && <small> {px}px</small>}
                      {g.id === "space" && px !== null && (
                        <svg width={px} height="12" aria-hidden="true" focusable="false">
                          <rect width={px} height="12" fill="currentColor" />
                        </svg>
                      )}
                    </td>
                    <td>{use}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      ))}
    </Shell>
  );
}
