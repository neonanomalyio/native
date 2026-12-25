---
version: alpha
name: native
description: Semantic HTML, styled by one stylesheet. No classes, no components, no JavaScript.
---

# native

## Overview

This project styles its HTML with one stylesheet, `native.css` from `@neonanomaly/native`. It has no classes, components or variants. It styles elements, attributes, ARIA states and structure.

So don't recreate a look. Choose the element that says what a thing is, and the look follows. If a page looks wrong, fix the HTML before you write any CSS. This works in any framework that outputs the HTML below.

Setup: load `native.css` once, then `native-theme.css` if the project has one, then the project's own CSS.

## Accessibility

Accessibility drives the design here. native styles the same elements and attributes that screen readers announce, so correct semantics are what make a page look right.

- Use the HTML element first. Add ARIA only for what HTML can't say, and don't repeat a role the element already has.
- Keep ARIA true. Never add an attribute to get its look, and when a script changes a state, update the attribute with it.
- Give every control a visible `<label>`. A placeholder isn't one. Use `aria-label` only where there is no visible text, like an icon button.
- Name every dialog and scrolling region with `aria-labelledby`, and every `<nav>` with `aria-label` when there is more than one.
- Give every image an `alt` that says what it shows, or `alt=""` if it's decoration.
- Write the HTML in reading order. Tab follows it, so never use a `tabindex` above 0.
- Don't rely on color alone. Say it in words too.
- Don't add `role="menu"`, `role="tablist"` or `role="toolbar"` unless a script adds their arrow keys.

## Tokens

Colors, type, spacing, corners and motion are CSS custom properties, and the stylesheet already applies them. You need them only when you write your own CSS. See https://native.neonanomaly.io/tokens/ or `node_modules/@neonanomaly/native/src/01-tokens.css`, then `native-theme.css` if the project has one. Never put a color or a size in the HTML.

## Typography

Heading level sets the size. Choose it by the outline, never by how big it looks.

- One `h1` per page, naming the page. Don't skip levels on the way down.
- A heading with a subtitle goes in `<hgroup>`: the heading, then a `<p>`.
- Use `<small>` for hints and fine print, `<strong>` for importance, `<code>` for code and `<time datetime>` for dates.

## Layout

A page is a skip link, then `<header>`, `<main id="content">` and `<footer>`, straight inside `<body>`. The skip link comes first: `<a href="#content">Skip to content</a>`.

Structure makes the layout. Add a wrapper only where this file asks for one.

| Layout | Write |
| --- | --- |
| Column with one gap | `<form>` or `<figure>` |
| Wrapping row of buttons | `<div>` or `<footer>` holding only buttons |
| Title at one end, the rest at the other | `<header>` holding a `<nav>` or `<menu>` |
| Sidebar beside content | An element with two children: `<aside>`, then `<main>`, `<div>` or `<section>` |
| Grid of cards | `<ul>` whose `<li>`s each hold one `<article>` or `<figure>` |
| Table that can scroll sideways | `<div role="region" aria-labelledby="…" tabindex="0">` around the `<table>` |
| Tabs | `<div data-layout="tabs">` around `<details name="…">` |

## Components

### Pick the element

| It… | Write |
| --- | --- |
| goes somewhere | `<a href>` |
| does something | `<button type="button">` |
| sends a form | `<button>` inside `<form>` |
| needs an answer before going on | `<dialog>`, opened with `command="show-modal"` |
| asks before destroying something | `<dialog role="alertdialog">` |
| shows a few actions on click | `<div popover>` holding a `<ul>` |
| slides in from the side | `<dialog>` inside `<nav>` or `<header>` |
| hides detail until asked | `<details>`; share a `name` to keep one open |
| picks one of 2 to 5 | radios in a `<fieldset>` |
| picks one of many | `<select>`, or `<input list>` with `<datalist>` to type |
| turns a setting on or off right away, with nothing to save | `<input type="checkbox" role="switch">` |
| turns an option on or off in a form that gets sent | `<input type="checkbox">` |
| shows records, things to browse, or names with values | `<table>`, `<ul>` of `<article>`, or `<dl>` |
| shows progress, or a level in a range | `<progress>`, or `<meter>` |
| searches | `<search>` around the form |

### Emphasis and state

| You want | Write |
| --- | --- |
| Primary button | The first submit button in a form |
| Secondary button | `<button type="button">` |
| Danger button | The submit button in a `<dialog role="alertdialog">` |
| Icon button | `<button type="button" aria-label="Close"><svg aria-hidden="true">…</svg></button>` |
| Pressed | `aria-pressed="true"` |
| Current page or step | `aria-current="page"` or `"step"` |
| Sorted column | `<th aria-sort="ascending">` |
| Loading | `aria-busy="true"` |
| Invalid | `aria-invalid="true"`, with a `role="alert"` message after the field |
| Nothing to show | A `<section>` in place of the table or list, as in Empty state below |

### Field

Group each label with its control, hint and error in a `<div>`. The attributes connect them: `for` ties the label to the control, and `aria-describedby` ties the hint and error to it.

```html
<div>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required
    aria-invalid="true" aria-describedby="email-hint email-error">
  <small id="email-hint">We only use it to reply.</small>
  <small id="email-error" role="alert">Enter a full email address.</small>
</div>
```

Leave out `aria-invalid` until there is an error, and the message stays hidden. `required`, `type` and `pattern` mark a field by themselves once someone has used it.

A checkbox or radio goes inside its label: `<label><input type="checkbox" name="terms"> I agree</label>`.

### Error summary

When the server or your script rejects a form, list the errors at the top of it, in field order, and link each one to its field's `id`. Keep the message on each field too.

```html
<div role="group" aria-labelledby="errors" tabindex="-1" autofocus>
  <p id="errors" role="alert">There are 2 problems with the form.</p>
  <ul>
    <li><a href="#email">Enter a full email address.</a></li>
    <li><a href="#terms">Accept the terms to continue.</a></li>
  </ul>
</div>
```

`autofocus` moves focus there on a page load. If a script adds the summary, call `focus()` on it. Leave the summary out while there are no errors.

### Empty state

When a table or list has no rows, leave it out and write this in its place:

```html
<section aria-labelledby="empty">
  <h2 id="empty">No projects yet</h2>
  <p>Projects you create show up here.</p>
  <button type="button">Create a project</button>
</section>
```

When a search or filter hides everything, keep the search form, name what was searched ("No invoices match “acme”") and link back to the full list.

### Without a script

- **Menu:** `<button type="button" commandfor="more" command="toggle-popover">More</button>`, then `<div id="more" popover><ul><li><button type="button">Rename</button></li></ul></div>`.
- **Tooltip:** `<button type="button" interestfor="tip" aria-describedby="tip">`, then `<div id="tip" popover="hint">`.
- **Toast:** `<div popover="manual" role="status">`, with a button that closes it.

Every component, with its full HTML: https://native.neonanomaly.io/llms-full.txt

### Add-ons

These need one more stylesheet, loaded after `native.css`: `import "@neonanomaly/native/lightbox.css"`. Check that the project loads it before you use the markup, and don't add one nobody asked for.

| You want | Write | Load |
| --- | --- | --- |
| Gallery of images or cards | `<ul aria-roledescription="gallery carousel">` | `gallery.css` |
| Lightbox | `<button>` holding only an `<img>`, opening a `<dialog>` that starts with a `<figure>` | `lightbox.css` |
| Before and after | `<figure>` with two `<img>`, then `<input type="range">` | `compare.css` |
| Star rating | Radios with `name="rating"` in a `<fieldset>` | `rating.css` |
| Timeline | `<ol>` whose `<li>`s each start with a `<time>` | `timeline.css` |
| File tree | `<ul>` whose `<li>`s hold `<details>` with a `<ul>` | `tree.css` |
| Links that follow the reader | `<nav>` of `#` links in an `<aside>` | `contents.css` |

`page-transitions.css` cross-fades between the pages of a site and needs no markup.

## Do's and Don'ts

- Do keep one primary action per form, named for what it does: "Save changes", not "Submit".
- Do say how to fix an error: "Enter a full email address."
- Do name the object on a danger button: "Delete project", not "Delete".
- Don't put a switch in a form with a submit button. A switch takes effect at once, so use a plain checkbox there.
- Don't put `closedby="any"` on a dialog with fields. One stray click outside would close it mid-form. Escape still works without it.
- Don't call a reset button "Cancel". It clears edits and goes nowhere, so write "Undo changes".
- Don't write `class` or `style`, unless the app has its own class system built on top of native. Then follow that system.
- Don't install a component library for something in the table above.

## Example pages

Building one of these? Open the closest one first. They are also in `node_modules/@neonanomaly/native/examples/`.

- App page with a sidebar, form and delete dialog: https://native.neonanomaly.io/design/settings.md
- Sign-in form: https://native.neonanomaly.io/design/sign-in.md
- Search, table and pagination: https://native.neonanomaly.io/design/list.md

## Check your work

Before you finish, run the checker on a built file, a folder or a page of your running app, and fix what it reports:

```sh
npx @neonanomaly/native check http://localhost:3000
```

It can't judge everything, so then read your HTML and confirm:

1. There is no `class` or `style`, unless the app has its own class system built on top of native.
2. There is one `h1`, and no heading level is skipped.
3. Every control has a name, every image has an `alt`, and every ARIA attribute is true.
4. Every button that shouldn't submit has `type="button"`.
5. Every dialog has a name and a visible way to close it.
6. Everything works with the keyboard alone, in light and dark.
