# native: notes for coding agents

This project styles its HTML with **native** (`@neonanomaly/native`). native has
no classes, no components and no JavaScript. It styles real elements,
attributes and ARIA states. If the markup is right, the page looks right. If
the page looks wrong, fix the markup, not the CSS.

Docs: https://native.neonanomaly.io. Every component, with its markup:
https://native.neonanomaly.io/llms-full.txt

## Setup

- Load `native.css` once, before your own CSS. A generated `native-theme.css`
  (from `npx @neonanomaly/native init <hash>`) goes right after it.
- Everything native does lives in `native.*` cascade layers, so any unlayered
  CSS you write wins. Change the look through the custom properties on
  `:root` (`--bg`, `--fg`, `--accent`, `--radius`, `--font`, `--space`…), not
  by overriding selectors.

## The contract

1. **No `class`, no `style`, no `on*` attributes.** native ignores classes, so
   they do nothing for the look. Use them only if your own code needs them.
2. **No `data-*` attributes**, with one exception: `data-layout`. Use
   `data-layout="tabs"` around exclusive `<details>`, and use
   `stack | cluster | spread | sidebar | grid` only when the structure below
   doesn't already give you the layout.
3. **Use the element that means what you want.** `<button>` for actions, `<a href>`
   for navigation, `<dialog>`, `[popover]`, `<details>`, `<select>`, the right
   `<input type>`, `<table>` for tables, `<nav>`, `<header>`, `<main>`,
   `<aside>`, `<footer>`.
4. **Every control has a visible `<label>`.** A placeholder is not a label.
5. **State is ARIA or HTML, never a class.** native draws it from the attribute.

## Fields

```html
<p>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required aria-describedby="email-hint">
  <small id="email-hint">We only use it to reply.</small>
</p>
```

- A field is a `p` (or `div`) holding a label, a control, then optional `small` hints.
- Errors: add `aria-invalid="true"` to the control and a
  `<small id="…" role="alert">` after it, listed in `aria-describedby`.
  Without a server, `required`, `type` and `pattern` give `:user-invalid`
  styling for free.
- Group radios and checkboxes in `<fieldset>` with a `<legend>`. A checkbox
  goes inside its label: `<label><input type="checkbox" name="terms"> I agree</label>`.
- A switch is `<input type="checkbox" role="switch">`.

## Emphasis comes from what a thing is

| You want | Write |
| --- | --- |
| Primary button | The form's first submit button (it's `:default`) |
| Secondary button | `<button type="button">` |
| Danger button | The submit button inside `<dialog role="alertdialog">` |
| Icon-only button | `<button aria-label="Close"><svg aria-hidden="true">…</svg></button>` |
| Toggle button | `<button type="button" aria-pressed="false">` |
| Current page link | `aria-current="page"` |
| Current step | `<nav aria-label="…"><ol><li aria-current="step">` |
| Loading region | `aria-busy="true"` |
| Sorted column | `<th aria-sort="ascending">` |

## Layout comes from structure

| Layout | Comes from |
| --- | --- |
| Stack (column, one gap) | A `form` or a `figure` |
| Cluster (wrapping row) | A `div`, `footer` or `form` holding only buttons |
| Spread (both ends) | A `header` with a `nav` or `menu` |
| Sidebar | An `aside` followed by one content element |
| Grid of cards | A `ul`/`ol` whose items each hold an `article` or `figure` |
| Drawer | A `dialog` inside a `nav` or `header` |

## Patterns without JavaScript

- **Dialog**: `<button type="button" commandfor="d" command="show-modal">` opens
  `<dialog id="d" closedby="any" aria-labelledby="d-title">`. Close with
  `command="close"` or a `<form method="dialog">`.
- **Menu**: `<button type="button" commandfor="m" command="toggle-popover">` and
  `<div id="m" popover><ul><li><a href>…</a></li></ul></div>`. Don't add
  `role="menu"`: that role promises arrow keys, which need a script.
- **Tooltip**: `<button interestfor="t" aria-describedby="t">` and
  `<div id="t" popover="hint">`.
- **Toast**: `<div popover="manual" role="status">` with a dismiss button.
- **Accordion**: `<details name="group">`. **Tabs**: the same inside
  `<div data-layout="tabs">`.
- **Carousel**: `<ul aria-roledescription="carousel" aria-label="…" tabindex="0">`
  with `<li aria-label="1 of 4">` items.
- **Wide table**: `<div role="region" aria-labelledby="caption-id" tabindex="0"><table><caption id="caption-id">`.
- **Combobox**: `<input list="x">` + `<datalist id="x">`.

## Don't

- Don't build a button or a link from a `div` or `span`.
- Don't add `role="toolbar"`, `role="menu"` or `role="tablist"` unless a script
  also adds the arrow-key behavior those roles promise.
- Don't add wrapper `div`s for spacing or alignment. native spaces elements
  by their structure.
- Don't hard-code colors or fonts in the markup. Set the custom properties.
