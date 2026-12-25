# native

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset=".github/readme/hero-still-dark.png">
  <source media="(prefers-reduced-motion: reduce)" srcset=".github/readme/hero-still-light.png">
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/hero-dark.webp">
  <img src=".github/readme/hero-light.webp" alt="HTML, finished. A round x-ray window moves over the page and shows the plain, unstyled HTML underneath the headline and a delete confirmation dialog." width="100%">
</picture>

**HTML, finished.** See it live at [native.neonanomaly.io](https://native.neonanomaly.io).

No classes, no JavaScript, no components to install. Just the elements you already know, styled and accessible.

> **Goal:** a non-scripted, accessible system that leans fully on native CSS, with no classes. Open the dev tools on a site built with native and you see plain HTML: no pile of classes overriding each other. Everything is styled from real HTML elements, attributes and ARIA states, and `data-*` is avoided wherever HTML or ARIA can say it.

native is a small, utilitarian stylesheet for the elements browsers already ship: `<dialog>`, `popover`, `<details>`, `<select>`, and forms with built-in validation.

Every pattern comes with an accessibility contract: what the browser gives you for free, what you still have to add, and what happens in browsers that don't support it yet.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/components-dark.png">
  <img src=".github/readme/components-light.png" alt="Six cards of real controls: a project form, a usage meter and table, notification settings, an invite form with an error, a checkout stepper and an accordion." width="100%">
</picture>

## The same dialog, minus the library

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/diff-dark.png">
  <img src=".github/readme/diff-light.png" alt="The same confirmation dialog twice. In a component library it takes two imports and seven components. In native it is a button and a dialog element." width="100%">
</picture>

This is all of it:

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

### For coding agents

[`packages/native/DESIGN.md`](packages/native/DESIGN.md) tells a coding agent what HTML to write: which element to use for what, how to lay out a page, example pages and a checklist. Read [how to add it to a project](https://native.neonanomaly.io/design/). The docs list every component's markup at [native.neonanomaly.io/llms.txt](https://native.neonanomaly.io/llms.txt) and [llms-full.txt](https://native.neonanomaly.io/llms-full.txt).

To find mistakes against those rules, run `npx @neonanomaly/native check` on a built file, a folder or a URL.

## Add-ons

`native.css` holds what most apps need. Everything else is its own small stylesheet, so an app loads only the ones it uses. Load them after native:

```js
import "@neonanomaly/native";
import "@neonanomaly/native/lightbox.css";
```

There is a gallery, lightbox, before and after slider, star rating, timeline, tree, table of contents and page transitions. The [components page](https://native.neonanomaly.io/components/) marks them "Add-on".

## Theming

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/themes-dark.png">
  <img src=".github/readme/themes-light.png" alt="Four themes on the same button and switch: Cobalt, Rose, Fern and Amber, each made by one init command." width="100%">
</picture>

Build a theme at [native.neonanomaly.io/themes](https://native.neonanomaly.io/themes/). Pick your brand color and a few options, and you get a theme hash. The CLI turns that hash into a stylesheet, converting your hex colors to OKLCH. It runs in Node only and adds nothing to the browser.

```sh
npx @neonanomaly/native init 71717a2563eb4rs   # writes ./native-theme.css (--out to change)
npx @neonanomaly/native theme 71717a2563eb4rs  # prints the CSS instead
npx @neonanomaly/native help                   # explains the hash
```

Load `native-theme.css` after `native.css`.

## Repository

| Path | What |
| --- | --- |
| `packages/native` | The library. Source in `src/`, one file per layer; `pnpm build` writes `dist/native.css`. Optional stylesheets are in `addons/`. |
| `packages/native-react` | React components that render native's HTML. |
| `apps/docs` | The docs site (Next.js, static export). It is styled only by native. |
| `examples` | Real-world pages (React, Next.js, Markdown, a CMS post, a server form) rendered with native.css alone. |

```sh
pnpm install
pnpm dev     # docs at http://localhost:3000
pnpm build   # library + static docs in apps/docs/out
pnpm check   # no classes, styles or stray data-*; W3C validator
pnpm audit:a11y   # axe, tab order, ARIA tree and reduced motion for every component (after a build)
pnpm graphics     # the pictures in this README (after a build; needs ffmpeg)
pnpm social-cards # the pictures shown when a docs link is shared (after a build)
```

## Principles

- **No classes.** Styles hook onto elements, native attributes (`required`, `open`, `disabled`, `inert`), pseudo-classes (`:default`, `:user-invalid`, `:checked`) and ARIA states (`aria-current`, `aria-pressed`, `aria-busy`). Layouts come from structure (a form stacks, an aside beside content is a sidebar, a dialog in a nav is a drawer). The one extra attribute is `data-layout="tabs"`, because HTML has no word for tabs.
- **No script.** The library ships zero JavaScript. Where a pattern truly needs script (ARIA tabs), it's opt-in and a no-script alternative comes first.
- **Accessible by construction.** The attribute that assistive tech needs is the same one that does the styling, so the accessible markup is the only markup that looks right.
- **Quietly polished.** A neutral oklch palette, Inter (falling back to the OS font), compact 32px controls and small radii, in the spirit of shadcn/ui, plus warning, danger and info status colors. Think reset.css, but componentized.
- **Platform first.** If the browser has an element for it, use the element.
- **Honest accessibility.** Each pattern says what is handled for you and what isn't.
- **Progressive by default.** New features sit behind `@supports`; older browsers get a working baseline.
- **Yours to override.** Everything is in `native.*` cascade layers and `--*` custom properties, so your own CSS wins.

## Checks

`pnpm check` scans every built docs page and fails on any `class`, `style` or inline event handler attribute, any `data-*` attribute other than `data-layout="tabs"`, and any HTML the W3C Nu validator rejects (needs Java). Build the docs first.

## Contributing

Bug reports, ideas and pull requests are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md). Everyone taking part follows the [code of conduct](CODE_OF_CONDUCT.md). Report security problems privately, as [SECURITY.md](SECURITY.md) describes.

## License

[MIT](LICENSE) © Neon Anomaly
