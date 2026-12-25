import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { Fragment } from "react";
import { comparisons } from "@/content/compare";
import { examples } from "@/content/examples";
import { Example } from "@/components/Example";
import { Code, Command } from "@/components/Guide";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta("/getting-started/", pageSeo.gettingStarted);

const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My app</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@neonanomaly/native@0/dist/native.css">
  </head>
  <body>
    <main>
      <h1>Hello</h1>
    </main>
  </body>
</html>`;

const form = `<form action="#write-html">
  <div>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required aria-describedby="email-hint">
    <small id="email-hint">We only use it to reply.</small>
  </div>
  <label><input type="checkbox" name="updates"> Send me product updates</label>
  <footer>
    <button type="button">Cancel</button>
    <button>Create account</button>
  </footer>
</form>`;

const brand = `/* Your CSS, after native */
:root {
  --accent: light-dark(#0b57d0, #a8c7fa);
  --radius: 0.75rem;
}`;

export default function GettingStarted() {
  return (
    <Shell
      current="/getting-started/"
      contents={[
        ["install", "Add the stylesheet"],
        ["write-html", "Write HTML"],
        ["make-it-yours", "Make it yours"],
        ["see-it", "See it on real pages"],
        ["agents", "Coding agents"],
      ]}
    >
      <hgroup>
        <h1>Getting started</h1>
        <p>native is one CSS file. Add it to a page and write normal HTML.</p>
      </hgroup>

      <h2 id="install">1. Add the stylesheet</h2>
      <p>Install it from npm:</p>
      <Command label="install">npm install @neonanomaly/native</Command>
      <p>Then import it once, in your root layout or entry file:</p>
      <Code label="import line">{`import "@neonanomaly/native";`}</Code>
      <p>No build step? Link it from a CDN instead. This is a whole page:</p>
      <Code>{page}</Code>

      <h2 id="write-html">2. Write HTML</h2>
      <p>
        There are no classes to learn. The submit button is dark because it is the form&apos;s default
        button, and the checkbox is a switch because its role says so. Submit it empty and the
        browser&apos;s own validation turns the field red.
      </p>
      <Example html={form} label="Sign-up form" />
      <p>
        <a href="/markup/">Markup</a> lists what to write for each look, and every{" "}
        <a href="/components/">component</a> has code to copy.
      </p>

      <h2 id="make-it-yours">3. Make it yours</h2>
      <p>Every value is a custom property. Set the ones you want to change in your own CSS:</p>
      <Code>{brand}</Code>
      <p>
        Or pick colors, corners and a font in the <a href="/themes/">theme builder</a>, which gives you
        one command to run. <a href="/customizing/">Customizing</a> covers everything else.
      </p>

      <h2 id="see-it">See it on real pages</h2>
      <p>The same stylesheet on pages made five different ways:</p>
      <ul>
        {examples.map((e) => (
          <li key={e.slug}>
            <a href={`/examples/${e.slug}/`}>{e.title}</a>: {e.summary}
          </li>
        ))}
      </ul>
      <p>
        Using a component library today? See how native compares with{" "}
        {comparisons.map((c, i) => (
          <Fragment key={c.slug}>
            {i > 0 && (i === comparisons.length - 1 ? " and " : ", ")}
            <a href={`/compare/${c.slug}/`}>{c.name}</a>
          </Fragment>
        ))}
        .
      </p>

      <h2 id="agents">Working with a coding agent?</h2>
      <p>
        Give it <a href="/design/">DESIGN.md</a>. It says which HTML to write, with example pages and a
        checklist. <a href="/llms.txt">llms.txt</a> links to everything else.
      </p>
    </Shell>
  );
}
