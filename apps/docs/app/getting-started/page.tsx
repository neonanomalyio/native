import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { Example } from "@/components/Example";
import { Code, Command } from "@/components/Guide";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Getting started",
  description: "Add one stylesheet and write plain HTML. Install native from npm or link the CSS file directly.",
  path: "/getting-started/",
});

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
  <p>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required aria-describedby="email-hint">
    <small id="email-hint">We only use it to reply.</small>
  </p>
  <label><input type="checkbox" role="switch" name="updates"> Product updates</label>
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
    <Shell current="/getting-started/">
      <hgroup>
        <h1>Getting started</h1>
        <p>native is one CSS file. Add it to a page and write normal HTML.</p>
      </hgroup>

      <h2 id="install">1. Add the stylesheet</h2>
      <p>Install it from npm:</p>
      <Command label="install">npm install @neonanomaly/native</Command>
      <p>Then import it once, in your root layout or entry file:</p>
      <Code>{`import "@neonanomaly/native";`}</Code>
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

      <h2 id="agents">Working with a coding agent?</h2>
      <p>
        Point it at <a href="/llms.txt">llms.txt</a>, or at{" "}
        <code>node_modules/@neonanomaly/native/AGENTS.md</code> once the package is installed. Both
        spell out the HTML that native can style.
      </p>
    </Shell>
  );
}
