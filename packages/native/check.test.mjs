import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { checkHtml, rules } from "./check.mjs";

const found = (html) => [...new Set(checkHtml(html).map((problem) => problem.rule))];
const page = (body) => `<!doctype html><html lang="en"><head><title>Test</title></head><body>${body}</body></html>`;
const main = (content) => page(`<main id="content"><h1>Test</h1>${content}</main>`);

/* For each rule: HTML that breaks it and nothing else, then close HTML that is fine. */
const cases = {
  class: {
    bad: ['<p class="lead">Hi</p>'],
    good: ['<pre><code class="language-js">1</code></pre>', '<svg class="icon" aria-hidden="true"><path class="a"/></svg>'],
  },
  style: { bad: ['<p style="color: red">Hi</p>'], good: ["<p>Hi</p>"] },
  layout: { bad: ['<div data-layout="grid"></div>'], good: ['<div data-layout="tabs"></div>'] },
  "script-only": {
    bad: [page('<noscript>Turn on JavaScript.</noscript><div id="root"></div><script src="/app.js"></script>')],
    good: [page('<main><h1>Hi</h1></main><script src="/app.js"></script>')],
  },
  main: {
    bad: [page("<h1>Hi</h1>"), page("<main><h1>Hi</h1></main><main></main>")],
    good: [main(""), "<p>A piece of a page</p>"],
  },
  "skip-link": {
    bad: [
      page('<nav><a href="/">Home</a></nav><main><h1>Hi</h1></main>'),
      page('<header><a href="#home">Acme</a><nav><a href="/">Home</a></nav></header><main><h1>Hi</h1></main>'),
      page('<a href="#content">Skip to content</a><nav><a href="/">Home</a></nav><main><h1>Hi</h1></main>'),
    ],
    good: [page('<a href="#content">Skip to content</a><nav><a href="/">Home</a></nav><main id="content"><h1>Hi</h1></main>')],
  },
  h1: {
    bad: [page("<main></main>"), main("<h1>Again</h1>")],
    good: [main('<dialog aria-label="More"><h1>Apart from the page</h1><button type="button">Close</button></dialog>')],
  },
  "heading-order": {
    bad: ["<h2>One</h2><h4>Two</h4>"],
    good: ["<h2>One</h2><h3>Two</h3><h2>Three</h2>", "<h3>A piece can start anywhere</h3>"],
  },
  name: {
    bad: [
      '<input name="email" placeholder="Email">',
      '<label></label><select name="role"></select>',
      '<label><select><option>Viewer</option></select></label>',
      '<button type="button"><svg aria-hidden="true"></svg></button>',
      '<a href="/"><img src="logo.png" alt=""></a>',
      '<dialog><button type="button">Close</button></dialog>',
      '<div role="region" tabindex="0"></div>',
    ],
    good: [
      '<label for="email">Email</label><input id="email">',
      '<label><input type="checkbox"> I agree</label>',
      '<input type="hidden" name="token">',
      '<button type="button" aria-label="Close"><svg aria-hidden="true"></svg></button>',
      '<button type="button"><svg><title>Close</title></svg></button>',
      '<a href="/"><img src="logo.png" alt="Acme"></a>',
    ],
  },
  "nav-name": {
    bad: ['<nav aria-label="Main"></nav><nav></nav>'],
    good: ["<nav></nav>", '<nav aria-label="Main"></nav><nav aria-label="Footer"></nav>'],
  },
  alt: { bad: ['<img src="a.png">'], good: ['<img src="a.png" alt="">'] },
  "field-group": {
    bad: [
      '<label><input type="radio" name="a"> One</label><label><input type="radio" name="a"> Two</label>',
      '<fieldset><label><input type="radio" name="a"> One</label></fieldset>',
    ],
    good: ['<fieldset><legend>Size</legend><label><input type="radio" name="a"> One</label></fieldset>'],
  },
  "field-error": {
    bad: ['<div><label for="a">A</label><input id="a" aria-invalid="true"></div>'],
    good: [
      '<div><label for="a">A</label><input id="a" aria-invalid="true"><small role="alert">Enter A.</small></div>',
      '<div><label for="a">A</label><input id="a" aria-invalid="false"></div>',
    ],
  },
  "button-type": {
    bad: [
      "<button>Copy</button>",
      '<form><button commandfor="a" command="show-modal">Help</button></form>',
      '<form method="post"><button>Cancel</button><button>Save changes</button></form>',
    ],
    good: ["<form><button>Save changes</button></form>", '<form method="dialog"><button>Cancel</button></form>', '<button form="edit">Save changes</button>'],
  },
  "button-element": {
    bad: ['<div role="button" tabindex="0">Copy</div>', '<a href="javascript:void(0)">Copy</a>', '<span onclick="copy()">Copy</span>'],
    good: ['<a href="/copy">Copy</a>'],
  },
  "button-text": {
    bad: [
      "<form><button>Submit</button></form>",
      '<form><button type="reset">Cancel</button></form>',
      '<dialog role="alertdialog" aria-label="Delete?"><form method="dialog"><button>Delete</button></form></dialog>',
    ],
    good: ['<form><button type="reset">Undo changes</button></form>', '<button type="button">OK</button>'],
  },
  "switch-in-form": {
    bad: [
      '<form><label><input type="checkbox" role="switch"> Sound</label><button>Save changes</button></form>',
      '<form id="f"><button>Save changes</button></form><label><input type="checkbox" role="switch" form="f"> Sound</label>',
    ],
    good: [
      '<label><input type="checkbox" role="switch"> Sound</label><form><button>Save changes</button></form>',
      '<form><label><input type="checkbox" role="switch"> Sound</label><button type="button">Play</button></form>',
      '<form><label><input type="checkbox"> Sound</label><button>Save changes</button></form>',
    ],
  },
  "dialog-close": {
    bad: [
      '<dialog id="a" aria-label="A"><p>Stuck</p></dialog>',
      '<dialog id="a" aria-label="A"><button type="button" commandfor="b" command="close">Close</button></dialog>',
      '<dialog id="a" aria-label="A"><form method="post"><button>Save changes</button></form></dialog>',
    ],
    good: [
      '<dialog id="a" aria-label="A"><button type="button" commandfor="a" command="close">Close</button></dialog>',
      '<dialog aria-label="A"><form method="dialog"><button>Done</button></form></dialog>',
      '<dialog aria-label="A"><form method="post"><button formmethod="dialog">Back</button></form></dialog>',
      '<dialog aria-label="A"><button type="button">A script closes it</button></dialog>',
    ],
  },
  "dialog-closedby": {
    bad: ['<dialog aria-label="A" closedby="any"><label>Name <input></label><button type="button">Close</button></dialog>'],
    good: [
      '<dialog aria-label="A" closedby="any"><button type="button">Close</button></dialog>',
      '<dialog aria-label="A" closedby="any"><label>Search <input type="search"></label><button type="button">Close</button></dialog>',
    ],
  },
  "role-repeated": {
    bad: ['<nav role="navigation"></nav>', '<a href="/" role="link">Home</a>'],
    good: ['<ul role="list"></ul>', '<section role="region" aria-label="A"></section>'],
  },
  "role-script": {
    bad: [main('<div role="toolbar" aria-label="Text"></div>')],
    good: [main('<div role="toolbar" aria-label="Text"></div><script src="/keys.js"></script>'), '<div role="menu"></div>'],
  },
  tabindex: { bad: ['<p tabindex="2">Hi</p>'], good: ['<p tabindex="0">Hi</p><p tabindex="-1">Hi</p>'] },
  id: {
    bad: ['<p id="a"></p><p id="a"></p>', main('<p aria-describedby="gone">Hi</p>')],
    good: ['<p aria-describedby="elsewhere">Hi</p>', main('<p id="a"></p><p aria-describedby="a">Hi</p>')],
  },
};

test("every rule has a case", () => assert.deepEqual(Object.keys(cases), Object.keys(rules)));

for (const [rule, { bad, good }] of Object.entries(cases)) {
  test(rule, () => {
    for (const html of bad) assert.deepEqual(found(html), [rule], html);
    for (const html of good) assert.deepEqual(found(html), [], html);
  });
}

test("the examples agents copy have no problems", () => {
  const folder = new URL("./examples/", import.meta.url);
  for (const file of readdirSync(folder)) {
    const html = readFileSync(new URL(file, folder), "utf8").match(/```html\n([\s\S]*?)```/)[1];
    assert.deepEqual(checkHtml(html), [], file);
  }
});

test("says where a problem is, and skips ignored rules", () => {
  const html = '<h2>Hi</h2>\n  <p class="a">Hi</p>';
  const [{ line, column }] = checkHtml(html);
  assert.deepEqual([line, column], [2, 3]);
  assert.deepEqual(checkHtml(html, { ignore: ["class"] }), []);
});
