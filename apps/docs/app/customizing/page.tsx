import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { Code, Command, Contents } from "@/components/Guide";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Customizing",
  description: "Change native in your own app: a theme, a token, one area, your own rules, or opting an element out.",
  path: "/customizing/",
});

const tokens = `/* Your CSS is unlayered, so it beats every native layer. */
:root {
  --accent: light-dark(oklch(0.45 0.2 264), oklch(0.75 0.12 264));
  --radius: 0.5rem;
  --control: 2.25rem;
}`;

const scoped = `/* Tokens are inherited, so set them on any element to change one area. */
aside {
  --surface: transparent;
  --small: 0.8125rem;
}

/* A roomier checkout form, without touching the rest of the app. */
form[name="checkout"] {
  --control: 2.5rem;
  --space: var(--space-lg);
}`;

const scheme = `<!-- One scheme for the whole page -->
<meta name="color-scheme" content="dark">

<!-- A switch people can use, with no script -->
<select name="color-scheme" aria-label="Color scheme">
  <option value="system">System</option>
  <option value="light">Light</option>
  <option value="dark">Dark</option>
</select>`;

const schemeCss = `/* Or in CSS: force a scheme, or flip just one region. */
:root { color-scheme: light; }
footer { color-scheme: dark; }`;

const font = `@font-face {
  font-family: "Brand Sans";
  src: url("/fonts/brand-sans.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

:root {
  --font: "Brand Sans", system-ui, sans-serif;
  --mono: "Brand Mono", ui-monospace, monospace;
}`;

const selectors = `/* Style what an element is or says, not a class you invent. */
nav[aria-label="Primary"] a { font-weight: 600; }
button[aria-pressed="true"] { background: var(--accent); color: var(--accent-fg); }
table[aria-describedby] caption { font-weight: 600; }
main > article:first-of-type { font-size: 1.125rem; }`;

const layers = `/* native declares its layers in this order: */
@layer native.tokens, native.base, native.layout, native.forms, native.patterns;

/* Keep your own CSS layered too, after native: */
@layer native.tokens, native.base, native.layout, native.forms, native.patterns, app;
@layer app {
  dialog { inline-size: min(40rem, 100vw - 2rem); }
}

/* Or wrap all of native in one layer of your own: */
@import url("native.css") layer(vendor);`;

const optOut = `/* Back to the browser's own styles for one element and everything inside it. */
third-party-widget,
third-party-widget * {
  all: revert;
}

/* Undo a single property. */
details { border-block-end: none; }`;

const parts = `/* The package also ships its source, one file per area.
   00-layers.css must come first; 01-tokens.css is needed by all the rest. */
@import "@neonanomaly/native/src/00-layers.css";
@import "@neonanomaly/native/src/01-tokens.css";
@import "@neonanomaly/native/src/02-base.css";
@import "@neonanomaly/native/src/04-forms.css";
@import "@neonanomaly/native/src/05-dialog.css";`;

const prefs = `/* native already follows these. Change how it responds with your own queries. */
@media (prefers-reduced-motion: reduce) { :root { --duration: 0ms; } }
@media (prefers-contrast: more) { :root { --border: var(--fg); } }
@media (forced-colors: active) { /* system colors take over */ }`;

const script = `<!-- A script adds behavior by setting the same attributes native styles. -->
<button type="button" aria-expanded="false" aria-controls="filters">Filters</button>

// In your script:
button.setAttribute("aria-expanded", "true");
panel.hidden = false;`;

export default function Customizing() {
  return (
    <Shell current="/customizing/">
      <hgroup>
        <h1>Customizing</h1>
        <p>It&apos;s one stylesheet, so customizing it is just CSS. Start at the top: most apps never need more than the first two.</p>
      </hgroup>
      <Contents
        items={[
          ["theme", "Theme"],
          ["tokens", "Tokens"],
          ["scoped", "One area"],
          ["fonts", "Fonts"],
          ["scheme", "Light and dark"],
          ["selectors", "Your own rules"],
          ["layers", "Layers"],
          ["behavior", "Behavior"],
          ["preferences", "Reader preferences"],
          ["parts", "Only some parts"],
          ["opt-out", "Opting out"],
        ]}
      />

      <h2 id="theme">Start with a theme</h2>
      <p>
        Pick your brand color, corners, density and font in the <a href="/themes/">theme builder</a>.
        It gives you a short code, and one command turns that into a stylesheet:
      </p>
      <Command label="theme">npx @neonanomaly/native init 7373732563eb2di</Command>
      <p>
        That writes <code>native-theme.css</code>. Load it right after <code>native.css</code>.
      </p>

      <h2 id="tokens">Set tokens</h2>
      <p>
        Every value is a custom property on <code>:root</code>. Change one in your own CSS and
        everything that uses it follows. <a href="/tokens/">Tokens</a> lists them all.
      </p>
      <Code>{tokens}</Code>

      <h2 id="scoped">Change one area</h2>
      <p>
        Custom properties inherit, so setting a token on any element changes it for everything
        inside. Pick the element by what it is, not by a class.
      </p>
      <Code>{scoped}</Code>

      <h2 id="fonts">Use your fonts</h2>
      <p>
        native names Inter first and falls back to the operating system&apos;s font. It ships no font
        files: load the fonts you want and point <code>--font</code> and <code>--mono</code> at them.
      </p>
      <Code>{font}</Code>

      <h2 id="scheme">Choose light or dark</h2>
      <p>
        native follows the operating system&apos;s light or dark setting by default. To choose one,
        use a meta tag, offer a switch, or set <code>color-scheme</code> in CSS. The tokens flip
        wherever <code>color-scheme</code> changes, including inside a single element.
      </p>
      <Code>{scheme}</Code>
      <Code>{schemeCss}</Code>
      <p>
        The switch works with no script. To remember the choice between visits, save it and set{" "}
        <code>style=&quot;color-scheme: dark&quot;</code> on <code>&lt;html&gt;</code> before the
        page paints.
      </p>

      <h2 id="selectors">Write your own rules</h2>
      <p>
        Write normal CSS against elements, attributes and ARIA states, the same hooks native uses.
        If the markup is accessible, there is always something meaningful to select.
      </p>
      <Code>{selectors}</Code>

      <h2 id="layers">Work with layers</h2>
      <p>
        Every native rule lives in a <code>native.*</code> layer. Unlayered CSS always beats layered
        CSS, so your styles win without fighting specificity. If you use layers yourself, declare
        yours after native&apos;s, or import native into a layer of your own.
      </p>
      <Code>{layers}</Code>

      <h2 id="behavior">Add behavior</h2>
      <p>
        native has no JavaScript. When a component needs script (a filtering combobox, a tree
        view), the script sets the same attributes native already styles, such as{" "}
        <code>aria-expanded</code>, <code>aria-selected</code>, <code>aria-current</code> and{" "}
        <code>hidden</code>. The look comes for free, and the page still works before the script
        loads.
      </p>
      <Code>{script}</Code>

      <h2 id="preferences">Respect reader preferences</h2>
      <p>
        native already responds to reduced motion, higher contrast and forced colors (Windows High
        Contrast). You can tune what happens in each, but keep the response.
      </p>
      <Code>{prefs}</Code>

      <h2 id="parts">Load only some parts</h2>
      <p>
        If you only want some areas, import the source files you need instead of the whole
        stylesheet.
      </p>
      <Code>{parts}</Code>
      <table>
        <thead>
          <tr>
            <th scope="col">File</th>
            <th scope="col">Covers</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["00-layers.css", "Layer order (required, first)"],
            ["01-tokens.css", "Tokens and the color scheme switch (required)"],
            ["02-base.css", "Box sizing, text, code, media, tables, description lists"],
            ["03-layout.css", "Landmarks, stack, cluster, spread, sidebar, grid, cards, carousel"],
            ["04-forms.css", "Labels, fields, buttons, validation, switch, busy and ARIA states"],
            ["05-dialog.css", "Dialog and drawer"],
            ["06-popover.css", "Popover menus, tooltips and toasts"],
            ["07-details.css", "Accordion and no-script tabs"],
            ["08-select.css", "Customizable select"],
            ["09-text.css", "Quotes, changes, steps, toolbar, ARIA tabs and other text patterns"],
            ["10-print.css", "How pages print"],
          ].map(([file, covers]) => (
            <tr key={file}>
              <th scope="row"><code>{file}</code></th>
              <td>{covers}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 id="opt-out">Opt out</h2>
      <p>
        To hand an element back to the browser&apos;s defaults, for example a third-party widget,
        use <code>all: revert</code>. To undo one property, set it again in your CSS.
      </p>
      <Code>{optOut}</Code>
    </Shell>
  );
}
