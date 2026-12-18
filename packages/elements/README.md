# @neonanomaly/native-elements

[native](https://native.neonanomaly.io) is CSS only. A few patterns still need a
script, because HTML has no element for them yet. This package holds those
scripts, as custom elements that wrap markup which already works without them:

| Element | Wraps | Adds |
| --- | --- | --- |
| `<native-combobox>` | `<input list>` + `<datalist>` | An ARIA listbox that filters on any part of the text, with arrow keys, Enter and Escape |
| `<native-menu>` | A button + `[popover]` list of links and buttons | ARIA menu roles, focus on open, arrow keys, Home and End, type-ahead |

Before the script loads, or if it never does, people get the native version.
native.css styles both states. There are no classes, options or attributes
to learn.

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@neonanomaly/native-elements@0"></script>

<native-combobox>
  <label for="fw">Framework</label>
  <input id="fw" name="framework" list="fw-list">
  <datalist id="fw-list">
    <option value="Next.js"></option>
    <option value="Astro"></option>
  </datalist>
</native-combobox>
```

Or `npm install @neonanomaly/native-elements` and `import "@neonanomaly/native-elements"`.
Import `@neonanomaly/native-elements/combobox` or `/menu` to get one class
without defining anything.
