# native

**Write HTML. Get a design system.**

No classes, no JavaScript, no components to install. Just the elements you already know, styled and accessible.

> **Goal:** a non-scripted, accessible system that leans fully on native CSS, with no classes. Open the dev tools on a site built with native and you see plain HTML: no pile of classes overriding each other. Everything is styled from real HTML elements, attributes and ARIA states, and `data-*` is avoided wherever HTML or ARIA can say it.

native is a small, utilitarian stylesheet for the elements browsers already ship: `<dialog>`, `popover`, `<details>`, `<select>`, and forms with built-in validation.

Every pattern comes with an accessibility contract: what the browser gives you for free, what you still have to add, and what happens in browsers that don't support it yet.

```html
<button type="button" commandfor="confirm" command="show-modal">Delete…</button>

<dialog id="confirm" role="alertdialog" closedby="any" aria-labelledby="confirm-title">
  <h2 id="confirm-title">Delete this project?</h2>
  <form method="dialog">
    <footer>
      <button type="button" commandfor="confirm" command="close" autofocus>Cancel</button>
      <button value="delete">Delete</button>
    </footer>
  </form>
</dialog>
```

## Repository

| Path | What |
| --- | --- |
| `packages/native` | The library. Source in `src/`, one file per layer; `pnpm build` writes `dist/native.css`. |
| `apps/docs` | The docs site (Next.js, static export). It is styled only by native. |

```sh
pnpm install
pnpm dev     # docs at http://localhost:3000
pnpm build   # library + static docs in apps/docs/out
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

MIT © Neon Anomaly

## Checks

`pnpm check` scans every built docs page and fails on any `class`, `style` or inline event handler attribute, any `data-*` attribute other than `data-layout="tabs"`, and any HTML the W3C Nu validator rejects (needs Java). Build the docs first.
