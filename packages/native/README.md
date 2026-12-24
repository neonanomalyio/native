# native

**HTML, finished.**

One stylesheet for any HTML, whatever renders it: static pages, server-rendered apps, React, Markdown or a CMS. No classes, no JavaScript, no components to install. Just the elements you already know, styled and accessible.

Docs: [native.neonanomaly.io](https://native.neonanomaly.io)

## Install

```sh
npm install @neonanomaly/native
```

```js
import "@neonanomaly/native"; // once, in your root layout or entry file
```

Or link it with no install:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@neonanomaly/native@0/dist/native.css">
```

Then write plain HTML:

```html
<button type="button" commandfor="confirm" command="show-modal">Delete project…</button>

<dialog id="confirm" role="alertdialog" closedby="any" aria-labelledby="confirm-title">
  <h2 id="confirm-title">Delete this project?</h2>
  <form method="dialog">
    <footer>
      <button type="button" commandfor="confirm" command="close" autofocus>Cancel</button>
      <button value="delete">Delete project</button>
    </footer>
  </form>
</dialog>
```

## Add-ons

`native.css` holds what most apps need. Everything else is its own small stylesheet, so an app loads only the ones it uses. Load them after native:

```js
import "@neonanomaly/native";
import "@neonanomaly/native/lightbox.css";
```

There is a gallery, lightbox, before and after slider, star rating, timeline, tree, table of contents, gliding highlights, animated controls, scroll hints and page transitions. The [components page](https://native.neonanomaly.io/components/) marks them "Add-on".

## Theming

Build a theme at [native.neonanomaly.io/themes](https://native.neonanomaly.io/themes/), then turn its hash into a stylesheet:

```sh
npx @neonanomaly/native init <hash>   # writes ./native-theme.css (--out to change)
npx @neonanomaly/native theme <hash>  # prints the CSS instead
```

Load `native-theme.css` after `native.css`. The CLI runs in Node only and adds nothing to the browser.

## For coding agents

`DESIGN.md` in this package tells a coding agent what HTML to write: which element to use for what, how to lay out a page, example pages and a checklist. Copy it to the root of your project:

```sh
npx @neonanomaly/native init <hash> --design
```

It never replaces a `DESIGN.md` you already have. The docs also serve [llms.txt](https://native.neonanomaly.io/llms.txt) and [llms-full.txt](https://native.neonanomaly.io/llms-full.txt).

## Check your HTML

`check` finds mistakes against the rules in `DESIGN.md`, such as a field with no label, a dialog that can't be closed, or a switch in a form with a submit button:

```sh
npx @neonanomaly/native check dist                   # a folder of built pages
npx @neonanomaly/native check http://localhost:3000  # a page of your running app
```

It reads HTML, so for React or a template language check the page it makes. Each problem comes with its line, a fix and the rule's name. Skip rules with `--ignore class,style`. It exits with an error when it finds something, so it can run in CI.

## License

MIT
