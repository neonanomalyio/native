---
version: alpha
name: native
description: Semantic HTML, styled by one stylesheet. No classes, no components, no JavaScript.
colors:
  light:
    primary: "oklch(0.205 0 0)"
    on-primary: "oklch(0.985 0 0)"
    background: "oklch(1 0 0)"
    on-background: "oklch(0.145 0 0)"
    surface: "oklch(0.97 0 0)"
    muted: "oklch(0.53 0 0)"
    border: "oklch(0.922 0 0)"
    border-strong: "oklch(0.66 0 0)"
    danger: "oklch(0.577 0.245 27.325)"
    warning: "#88703e"
    success: "#15803d"
  dark:
    primary: "oklch(0.922 0 0)"
    on-primary: "oklch(0.205 0 0)"
    background: "oklch(0.145 0 0)"
    on-background: "oklch(0.985 0 0)"
    surface: "oklch(0.269 0 0)"
    muted: "oklch(0.708 0 0)"
    border: "oklch(1 0 0 / 10%)"
    border-strong: "oklch(0.5 0 0)"
    danger: "oklch(0.704 0.191 22.216)"
    warning: "#ffc857"
    success: "#4ade80"
typography:
  h1:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: 2.25rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.02em
  h2:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: 1.6rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.02em
  body:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.6
spacing:
  2xs: 0.125rem
  xs: 0.25rem
  sm: 0.375rem
  md: 0.5rem
  lg: 0.75rem
  xl: 1rem
  2xl: 1.5rem
  3xl: 2rem
  control: 2rem
rounded:
  md: 0.375rem
motion:
  state-change:
    duration: 160ms
    delay: 0ms
    timingFunction: ease-out
---

# native

## Overview

This project styles its HTML with one stylesheet, `native.css` from `@neonanomaly/native`. It has no classes, components or variants. It styles elements, attributes, ARIA states and structure.

So don't recreate a look. Choose the element that says what a thing is, and the look follows. If a page looks wrong, fix the HTML before you write any CSS. This works in any framework that outputs the HTML below.

Setup: load `native.css` once, then `native-theme.css` if the project has one, then the project's own CSS.

## Colors

The values above come from the stylesheet. In your own CSS, use the custom properties, which switch between light and dark by themselves. `primary` is `--accent`, `on-primary` is `--accent-fg`, `background` is `--bg` and `on-background` is `--fg`. The rest keep their names, like `--muted` and `--border`.

Corners use `--radius`, gaps use `--space-xs` to `--space-3xl`, and motion uses `--duration`, which is 0 when someone prefers reduced motion. To rebrand, set these on `:root`. Never put a color in the HTML.

## Typography

Heading level sets the size. Choose it by the outline, never by how big it looks.

- One `h1` per page, naming the page. Don't skip levels on the way down.
- A heading with a subtitle goes in `<hgroup>`: the heading, then a `<p>`.
- Use `<small>` for hints and fine print, `<strong>` for importance, `<code>` for code and `<time datetime>` for dates.

## Layout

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
| turns a setting on or off | `<input type="checkbox" role="switch">` |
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

### Without a script

- **Menu:** `<button type="button" commandfor="more" command="toggle-popover">More</button>`, then `<div id="more" popover><ul><li><button type="button">Rename</button></li></ul></div>`.
- **Tooltip:** `<button type="button" interestfor="tip" aria-describedby="tip">`, then `<div id="tip" popover="hint">`.
- **Toast:** `<div popover="manual" role="status">`, with a button that closes it.

Every component, with its full HTML: https://native.neonanomaly.io/llms-full.txt

## Do's and Don'ts

- Do give every control a visible `<label>`. A placeholder isn't one.
- Do keep one primary action per form, named for what it does: "Save changes", not "Submit".
- Do say how to fix an error: "Enter a full email address."
- Don't write `class` or `style`, unless the app has its own class system built on top of native. Then follow that system.
- Don't add `role="menu"`, `role="tablist"` or `role="toolbar"` unless a script adds their arrow keys.
- Don't install a component library for something in the table above.

## Example pages

Start from the closest one. The first is a whole document, the others only `<main>`.

### Settings, in an app with a sidebar

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Settings</title>
<link rel="stylesheet" href="/native.css">
</head>
<body>
<a href="#content">Skip to content</a>
<header>
  <a href="/">Acme</a>
  <nav aria-label="Account">
    <ul><li><a href="/account">Account</a></li></ul>
  </nav>
</header>
<div>
  <aside>
    <nav aria-label="Main">
      <ul>
        <li><a href="/projects">Projects</a></li>
        <li><a href="/settings" aria-current="page">Settings</a></li>
      </ul>
    </nav>
  </aside>
  <main id="content">
    <h1>Settings</h1>
    <form method="post">
      <div>
        <label for="name">Project name</label>
        <input id="name" name="name" value="Website" required>
      </div>
      <fieldset>
        <legend>Who can see it</legend>
        <label><input type="radio" name="access" value="team" checked> Team</label>
        <label><input type="radio" name="access" value="public"> Anyone with the link</label>
      </fieldset>
      <label><input type="checkbox" role="switch" name="digest" checked> Send a weekly summary</label>
      <footer>
        <button>Save changes</button>
        <button type="reset">Undo changes</button>
      </footer>
    </form>
    <h2>Delete project</h2>
    <p>This removes the project and its history.</p>
    <button type="button" commandfor="delete" command="show-modal">Delete project…</button>
    <dialog id="delete" role="alertdialog" aria-labelledby="delete-title" aria-describedby="delete-text">
      <h2 id="delete-title">Delete this project?</h2>
      <p id="delete-text">You can't undo this.</p>
      <form method="post" action="/delete">
        <footer>
          <button type="button" commandfor="delete" command="close" autofocus>Cancel</button>
          <button>Delete project</button>
        </footer>
      </form>
    </dialog>
  </main>
</div>
</body>
</html>
```

### Sign in

```html
<main>
  <h1>Sign in</h1>
  <form method="post">
    <div>
      <label for="email">Email</label>
      <input id="email" name="email" type="email" autocomplete="username" required>
    </div>
    <div>
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required>
    </div>
    <button>Sign in</button>
    <p><a href="/reset">Forgot your password?</a></p>
  </form>
</main>
```

### A list of records

```html
<main>
  <h1>Invoices</h1>
  <search>
    <form>
      <div>
        <label for="q">Search invoices</label>
        <input id="q" name="q" type="search">
      </div>
      <button>Search</button>
    </form>
  </search>
  <div role="region" aria-labelledby="invoices" tabindex="0">
    <table>
      <caption id="invoices">Last 30 days</caption>
      <thead>
        <tr><th scope="col">Invoice</th><th scope="col" aria-sort="descending">Date</th><th scope="col">Amount</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row"><a href="/invoices/104">104</a></th><td><time datetime="2026-12-18">Dec 18</time></td><td>$240</td></tr>
      </tbody>
    </table>
  </div>
  <nav aria-label="Pagination">
    <ul>
      <li><a href="?page=1" aria-current="page">1</a></li>
      <li><a href="?page=2" rel="next">Next</a></li>
    </ul>
  </nav>
</main>
```

## Check your work

Before you finish, read your HTML and confirm:

1. There is no `class` or `style`, unless the app has its own class system built on top of native.
2. There is one `h1`, and no heading level is skipped.
3. Every input has a `<label>`, and every icon button has an `aria-label`.
4. Every button that shouldn't submit has `type="button"`.
5. Every dialog has a name and a visible way to close it.
6. Everything works with the keyboard alone, in light and dark.
