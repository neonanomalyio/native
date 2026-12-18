import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Getting started",
  description: "Add one stylesheet and write plain HTML. Install native from npm or link the CSS file directly.",
  path: "/getting-started/",
});

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="native.css">
  </head>
  <body>
    <header>…</header>
    <main>…</main>
    <footer>…</footer>
  </body>
</html>`;

const override = `/* Your CSS is unlayered, so it beats every native layer. */
:root {
  --accent: light-dark(#0b57d0, #a8c7fa);
  --radius: 0;
}

/* Force one color scheme instead of following the OS. */
:root { color-scheme: dark; }`;

export default function GettingStarted() {
  return (
    <Shell current="/getting-started/">
      <h1>Getting started</h1>
      <p>native is one CSS file. Add it to a page and write normal HTML.</p>

      <h2>Install</h2>
      <p>
        The npm package isn't published yet. Until it is, copy{" "}
        <code>packages/native/dist/native.css</code> from the repository after running{" "}
        <code>pnpm build</code>. Once it's on npm:
      </p>
      <pre tabIndex={0}>
        <code>npm install @neonanomaly/native</code>
      </pre>
      <p>Then import it once, for example in a Next.js root layout:</p>
      <pre tabIndex={0}>
        <code>{`import "@neonanomaly/native";`}</code>
      </pre>

      <h3>No install</h3>
      <p>Or skip npm and link the file from a CDN. This works once the package is published.</p>
      <pre tabIndex={0}>
        <code>{`<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@neonanomaly/native@0/dist/native.css">`}</code>
      </pre>

      <h3>For coding agents</h3>
      <p>
        native&apos;s rules fit in one file. Point your agent at{" "}
        <a href="/llms.txt">llms.txt</a>, or at <code>node_modules/@neonanomaly/native/AGENTS.md</code>{" "}
        once the package is installed. It spells out the markup native expects, so agents write HTML that
        native can style.
      </p>

      <h2>Plain HTML</h2>
      <pre tabIndex={0}>
        <code>{html}</code>
      </pre>

      <h2>Customize</h2>
      <p>
        Every value is a custom property on <code>:root</code>, and every rule lives in a{" "}
        <code>native.*</code> cascade layer. See <a href="/customizing/">Customizing</a> for every way to change it, and <a href="/tokens/">Tokens</a> for the full list.
      </p>
      <pre tabIndex={0}>
        <code>{override}</code>
      </pre>

      <h2>Layout comes from structure</h2>
      <p>
        Layouts follow from the HTML you already write. See the Layout patterns.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Layout</th>
            <th scope="col">Comes from</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Stack: a column with one even gap</td>
            <td>A form or a figure</td>
          </tr>
          <tr>
            <td>Cluster: a wrapping row</td>
            <td>A div, footer or form holding only buttons</td>
          </tr>
          <tr>
            <td>Spread: both ends of a row</td>
            <td>A header with a nav or menu</td>
          </tr>
          <tr>
            <td>Sidebar</td>
            <td>An aside followed by one content element</td>
          </tr>
          <tr>
            <td>Grid of cards</td>
            <td>A list whose items hold an article or figure</td>
          </tr>
          <tr>
            <td>Drawer</td>
            <td>A dialog inside a nav or header</td>
          </tr>
        </tbody>
      </table>

      <h2>One attribute: data-layout</h2>
      <p>
        HTML has no way to say &ldquo;show these as tabs&rdquo;, so tabs are the one layout that
        needs an attribute: <code>data-layout=&quot;tabs&quot;</code> around exclusive details. It
        takes no settings. The same attribute also lets any other element opt in to{" "}
        <code>stack</code>, <code>cluster</code>, <code>spread</code>, <code>sidebar</code> or{" "}
        <code>grid</code> when its structure doesn&apos;t already imply one.
      </p>

      <h2>Everything else is HTML and ARIA</h2>
      <p>
        Styles hook onto what an element already is or says, so there are no variant attributes to
        learn and the markup stays accessible by default.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Look</th>
            <th scope="col">Comes from</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Primary button</td>
            <td>A form's default button (the first submit button, matched by :default)</td>
          </tr>
          <tr>
            <td>Danger button</td>
            <td>The default button inside role=&quot;alertdialog&quot;</td>
          </tr>
          <tr>
            <td>Icon button</td>
            <td>aria-label on the button and aria-hidden on its only child</td>
          </tr>
          <tr>
            <td>Error message</td>
            <td>role=&quot;alert&quot; after the field; shown when the field is invalid</td>
          </tr>
          <tr>
            <td>Invalid field</td>
            <td>:user-invalid, or aria-invalid=&quot;true&quot; from the server</td>
          </tr>
          <tr>
            <td>Pressed, current, sorted, busy</td>
            <td>aria-pressed, aria-current, aria-sort, aria-busy</td>
          </tr>
          <tr>
            <td>Stepper</td>
            <td>An ol with aria-current=&quot;step&quot; on one item</td>
          </tr>
          <tr>
            <td>Carousel</td>
            <td>A list with aria-roledescription=&quot;carousel&quot;</td>
          </tr>
          <tr>
            <td>Color scheme switch</td>
            <td>A select with name=&quot;color-scheme&quot;; restore a saved choice with style=&quot;color-scheme: dark&quot; on html</td>
          </tr>
          <tr>
            <td>Switch</td>
            <td>A checkbox with role=&quot;switch&quot;</td>
          </tr>
          <tr>
            <td>Required marker</td>
            <td>required or aria-required=&quot;true&quot; on the field</td>
          </tr>
          <tr>
            <td>Menu caret</td>
            <td>aria-haspopup, command=&quot;toggle-popover&quot; or popovertarget on a button; turns over with aria-expanded or an open popover</td>
          </tr>
          <tr>
            <td>Busy region</td>
            <td>aria-busy=&quot;true&quot; on any element</td>
          </tr>
          <tr>
            <td>Disabled</td>
            <td>disabled, or aria-disabled=&quot;true&quot; to stay focusable</td>
          </tr>
        </tbody>
      </table>
    </Shell>
  );
}
