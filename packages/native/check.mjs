/*
 * The checks behind `native check`: the DESIGN.md rules a program can test for certain,
 * read from the parsed HTML. A rule that would have to guess is left out, so every
 * problem reported is worth fixing.
 *
 * Dev tooling only. Nothing here ships to the browser.
 */
import { parse, parseFragment } from "parse5";

/** Each rule's name, for --ignore, and what it looks for. */
export const rules = {
  class: "class attributes",
  style: "style attributes",
  layout: "data-layout values native doesn't have",
  "script-only": "a page whose HTML is added by a script, so it can't be checked",
  main: "a page without exactly one <main>",
  "skip-link": "a page with navigation before <main> and no skip link",
  h1: "a page without exactly one <h1>",
  "heading-order": "skipped heading levels",
  name: "controls, links, dialogs and regions with no name",
  "nav-name": "several <nav>s that aren't all named",
  alt: "images with no alt",
  "field-group": "radios with no <fieldset>, and <fieldset>s with no <legend>",
  "field-error": "invalid fields with no message",
  "button-type": 'buttons that should have type="button"',
  "button-element": "other elements made to act as buttons",
  "button-text": "buttons that don't say what they do",
  "switch-in-form": "switches in a form with a submit button",
  "dialog-close": "dialogs with no button that closes them",
  "dialog-closedby": 'closedby="any" on dialogs with fields',
  "role-repeated": "roles an element already has",
  "role-script": "roles that need a script, on a page with none",
  tabindex: "tabindex above 0",
  id: "ids used twice, or pointed to but missing",
};

const FIELD_TYPES_WITHOUT_LABEL = new Set(["hidden", "submit", "reset", "button", "image"]);
const VAGUE = /^(ok|okay|yes|no|submit|confirm)$/i;
const VAGUE_DANGER = /^(delete|remove|discard|erase|destroy|continue)$/i;

/* <ul role="list"> isn't here: Safari needs it once the bullets are removed. */
const OWN_ROLES = {
  article: "article",
  aside: "complementary",
  button: "button",
  dialog: "dialog",
  fieldset: "group",
  form: "form",
  h1: "heading",
  h2: "heading",
  h3: "heading",
  h4: "heading",
  h5: "heading",
  h6: "heading",
  hr: "separator",
  main: "main",
  meter: "meter",
  nav: "navigation",
  progress: "progressbar",
  search: "search",
  table: "table",
  textarea: "textbox",
};

/* Attributes that hold ids. aria-controls is left out, because scripts often add its target later. */
const REFERENCES = [
  "for",
  "form",
  "list",
  "commandfor",
  "popovertarget",
  "interestfor",
  "aria-labelledby",
  "aria-describedby",
  "aria-errormessage",
];

const attr = (el, name) => el.attrs.find((a) => a.name === name)?.value;
const has = (el, name) => attr(el, name) !== undefined;
const ids = (value) => (value ?? "").split(/\s+/).filter(Boolean);
const isElement = (node) => Boolean(node.tagName);
const inputType = (el) => (attr(el, "type") ?? "text").toLowerCase();

/** Every element under a node, in order. Leaves out <template> and the inside of <svg> and <math>. */
function* descendants(node) {
  for (const child of node.childNodes ?? []) {
    if (!isElement(child)) continue;
    yield child;
    if (child.tagName !== "svg" && child.tagName !== "math") yield* descendants(child);
  }
}

function closest(el, test) {
  for (let node = el.parentNode; node; node = node.parentNode) {
    if (isElement(node) && test(node)) return node;
  }
}

/** The text a screen reader gets from an element's content. */
function text(node) {
  if (node.nodeName === "#text") return node.value;
  if (isElement(node)) {
    if (attr(node, "aria-hidden") === "true" || ["script", "style", "noscript", "select", "textarea"].includes(node.tagName)) return "";
    if (attr(node, "aria-label")?.trim()) return attr(node, "aria-label");
    if (node.tagName === "img") return attr(node, "alt") ?? "";
  }
  return (node.childNodes ?? []).map(text).join(" ");
}

const label = (el) => text(el).replace(/\s+/g, " ").trim();

/** A name given by attribute. A labelledby with a missing target is the id rule's to report. */
const hasNameAttribute = (el) =>
  Boolean(attr(el, "aria-label")?.trim() || ids(attr(el, "aria-labelledby")).length || attr(el, "title")?.trim());

const isField = (el) =>
  el.tagName === "select" ||
  el.tagName === "textarea" ||
  (el.tagName === "input" && !FIELD_TYPES_WITHOUT_LABEL.has(inputType(el)));

const isDialog = (el) => el.tagName === "dialog" || ["dialog", "alertdialog"].includes(attr(el, "role"));

const actsOnTarget = (el) => has(el, "commandfor") || has(el, "popovertarget");

const isSubmit = (el) =>
  el.tagName === "button"
    ? !["button", "reset"].includes(attr(el, "type")?.toLowerCase()) && !(actsOnTarget(el) && !has(el, "type"))
    : el.tagName === "input" && ["submit", "image"].includes(inputType(el));

/**
 * Check one HTML document, or a piece of one. Rules about the whole page are skipped for a
 * piece, because what they look for may be somewhere else.
 *
 * @param {string} html
 * @param {{ ignore?: string[] }} [options] Names of rules to skip.
 * @returns {{ rule: string, line: number, column: number, message: string }[]}
 */
export function checkHtml(html, { ignore = [] } = {}) {
  const isPage = /<(!doctype|html|body)[\s>]/i.test(html.replace(/<!--[\s\S]*?-->/g, ""));
  const root = (isPage ? parse : parseFragment)(html, { sourceCodeLocationInfo: true });
  const all = [...descendants(root)];
  const byTag = (...names) => all.filter((el) => names.includes(el.tagName));

  const byId = new Map();
  for (const el of all) {
    const id = attr(el, "id");
    if (id && !byId.has(id)) byId.set(id, el);
  }
  const body = byTag("body")[0];
  if (body && byTag("script").length && !label(body) && !all.some(isField)) {
    return ignore.includes("script-only")
      ? []
      : [{ rule: "script-only", line: 1, column: 1, message: "A script adds this page's HTML in the browser, so there is nothing to check here. Save the HTML the browser ends up with, and check that file." }];
  }

  const labelled = new Set(byTag("label").map((el) => attr(el, "for")));
  const formOf = (el) =>
    has(el, "form") ? byId.get(attr(el, "form")) : closest(el, (node) => node.tagName === "form");

  const problems = [];
  const report = (rule, el, message) => {
    if (ignore.includes(rule)) return;
    const at = el?.sourceCodeLocation;
    problems.push({ rule, line: at?.startLine ?? 1, column: at?.startCol ?? 1, message });
  };

  /* Attributes any element can have */
  const seen = new Set();
  for (const el of all) {
    const tag = `<${el.tagName}>`;
    const role = attr(el, "role")?.trim().toLowerCase();

    if (el.tagName !== "svg" && el.tagName !== "math") {
      // Markdown renderers add language-* to code for syntax highlighters.
      if (has(el, "class") && !(el.tagName === "code" && /^language-\S+$/.test(attr(el, "class")))) report("class", el, `Remove class="${attr(el, "class")}" from ${tag}. native styles the element itself.`);
      if (has(el, "style")) report("style", el, `Remove the style attribute from ${tag}. Put your own CSS in a stylesheet.`);
    }
    for (const value of ids(attr(el, "data-layout"))) {
      if (value !== "tabs") report("layout", el, `data-layout="${value}" does nothing. The only value is "tabs"; other layouts come from the elements.`);
    }
    if (Number(attr(el, "tabindex")) > 0) {
      report("tabindex", el, `Remove tabindex="${attr(el, "tabindex")}" from ${tag}, and put the HTML in the order people should reach it.`);
    }

    if (role && (OWN_ROLES[el.tagName] === role || (role === "link" && el.tagName === "a" && has(el, "href")))) {
      report("role-repeated", el, `Remove role="${role}". ${tag} already has it.`);
    }

    const id = attr(el, "id");
    if (id && seen.has(id)) report("id", el, `id="${id}" is already used on this page. Give ${tag} its own.`);
    seen.add(id);
    if (isPage) {
      for (const name of REFERENCES) {
        for (const target of ids(attr(el, name))) {
          if (!byId.has(target)) report("id", el, `${name}="${target}" on ${tag} points to nothing. Add id="${target}" to its target.`);
        }
      }
    }
  }

  /* The page */
  if (isPage) {
    const mains = byTag("main").filter((el) => !has(el, "hidden"));
    if (mains.length !== 1) {
      report("main", mains[1], mains.length ? "Keep one <main> per page." : "Put the page's content in a <main>.");
    }
    const beforeMain = mains[0] ? all.slice(0, all.indexOf(mains[0])) : [];
    const firstLink = beforeMain.find((el) => el.tagName === "a" && has(el, "href"));
    const skips =
      firstLink && /^#./.test(attr(firstLink, "href")) && !closest(firstLink, (node) => ["header", "nav"].includes(node.tagName));
    if (beforeMain.some((el) => el.tagName === "nav") && !skips) {
      report("skip-link", firstLink ?? mains[0], 'Start <body> with a skip link: <a href="#content">Skip to content</a>, and give <main> id="content".');
    }
    if (skips && !byId.has(attr(firstLink, "href").slice(1))) {
      report("skip-link", firstLink, `The skip link points to nothing. Give <main> id="${attr(firstLink, "href").slice(1)}".`);
    }
  }

  /* Headings. A dialog or popover is apart from the page, so its headings are too. */
  const headings = byTag("h1", "h2", "h3", "h4", "h5", "h6").filter(
    (el) => !closest(el, (node) => isDialog(node) || has(node, "popover")),
  );
  const h1s = headings.filter((el) => el.tagName === "h1");
  if (isPage && !h1s.length) report("h1", undefined, "Add an <h1> that names the page.");
  for (const el of h1s.slice(1)) report("h1", el, "Keep one <h1> per page. Use <h2> for this one.");
  headings.forEach((el, i) => {
    const level = Number(el.tagName[1]);
    const before = i && Number(headings[i - 1].tagName[1]);
    if (before && level > before + 1) {
      report("heading-order", el, `<h${level}> comes after <h${before}>. Use <h${before + 1}>, and don't choose a level for its size.`);
    }
  });

  /* Names */
  for (const el of all) {
    const tag = `<${el.tagName}>`;
    if (hasNameAttribute(el)) continue;
    if (isField(el)) {
      const wrapper = closest(el, (node) => node.tagName === "label");
      if (!(wrapper && label(wrapper)) && !(attr(el, "id") && labelled.has(attr(el, "id")))) {
        report("name", el, `${tag} has no <label>.${has(el, "placeholder") ? " A placeholder isn't one." : ""}`);
      }
    } else if (el.tagName === "button" || el.tagName === "summary" || (el.tagName === "a" && has(el, "href"))) {
      const labelFor = closest(el, (node) => node.tagName === "label") || labelled.has(attr(el, "id"));
      if (!label(el) && !svgTitle(el) && !labelFor) report("name", el, `${tag} has no text. Add some, or aria-label if it only shows an icon.`);
    } else if (isDialog(el)) {
      report("name", el, `${tag} has no name. Point aria-labelledby at its heading.`);
    } else if (attr(el, "role") === "region") {
      report("name", el, `${tag} has role="region" and no name. Add aria-labelledby.`);
    }
  }
  const navs = byTag("nav");
  if (navs.length > 1) {
    for (const el of navs.filter((nav) => !hasNameAttribute(nav))) {
      report("nav-name", el, "Add an aria-label to this <nav>, because there is more than one.");
    }
  }
  for (const el of all) {
    if ((el.tagName === "img" || (el.tagName === "input" && inputType(el) === "image")) && !has(el, "alt")) {
      report("alt", el, `<${el.tagName}> has no alt. Say what it shows, or write alt="" if it's decoration.`);
    }
  }

  /* Forms */
  const radioGroups = new Set();
  for (const el of all.filter(isField)) {
    if (el.tagName === "input" && inputType(el) === "radio") {
      const grouped = closest(el, (node) => node.tagName === "fieldset" || attr(node, "role") === "radiogroup");
      if (!grouped && !radioGroups.has(attr(el, "name"))) {
        report("field-group", el, "Put these radios in a <fieldset> with a <legend> that asks the question.");
      }
      radioGroups.add(attr(el, "name"));
    }
    if (attr(el, "aria-invalid") === "true" && !has(el, "aria-describedby") && !has(el, "aria-errormessage")) {
      const group = closest(el, (node) => node.tagName !== "label");
      if (!group || ![...descendants(group)].some((node) => attr(node, "role") === "alert")) {
        report("field-error", el, 'This field is invalid and doesn\'t say why. Add <small role="alert"> after it, and point aria-describedby at that.');
      }
    }
    if (attr(el, "role") === "switch") {
      const form = formOf(el);
      if (form && all.some((node) => isSubmit(node) && formOf(node) === form)) {
        report("switch-in-form", el, 'A switch takes effect at once, but this form has a submit button. Remove role="switch" to make it a checkbox.');
      }
    }
  }
  for (const el of byTag("fieldset")) {
    if (!hasNameAttribute(el) && !el.childNodes.some((node) => node.tagName === "legend" && label(node))) {
      report("field-group", el, "Start this <fieldset> with a <legend> that names the group.");
    }
  }

  /* Buttons */
  for (const el of all) {
    const role = attr(el, "role");
    const href = attr(el, "href") ?? "";
    if (
      (role === "button" && !["button", "input", "summary"].includes(el.tagName)) ||
      /^\s*javascript:/i.test(href) ||
      (has(el, "onclick") && ["div", "span", "p", "li", "img"].includes(el.tagName))
    ) {
      report("button-element", el, `Use <button type="button"> instead of <${el.tagName}>. It works with the keyboard by itself.`);
    }
    if (el.tagName !== "button") continue;

    const name = label(el);
    const form = formOf(el);
    if (!has(el, "type") && !has(el, "form")) {
      if (!form) report("button-type", el, 'Add type="button". This button isn\'t in a form.');
      else if (actsOnTarget(el)) report("button-type", el, 'Add type="button". This button opens or closes something, and doesn\'t send the form.');
      else if (
        /^(cancel|close)$/i.test(name) &&
        attr(form, "method")?.toLowerCase() !== "dialog" &&
        !["name", "value", "formaction", "formmethod"].some((key) => has(el, key))
      ) {
        report("button-type", el, `Add type="button". "${name}" sends the form without it.`);
      }
    }
    if (attr(el, "type")?.toLowerCase() === "reset" && /^cancel$/i.test(name)) {
      report("button-text", el, 'This button clears the form and goes nowhere. Call it "Undo changes".');
    } else if (isSubmit(el) && VAGUE.test(name)) {
      report("button-text", el, `"${name}" doesn't say what happens. Name the action, like "Save changes".`);
    } else if (isSubmit(el) && VAGUE_DANGER.test(name) && closest(el, (node) => attr(node, "role") === "alertdialog")) {
      report("button-text", el, `"${name}" doesn't say what it acts on. Name it, like "Delete project".`);
    }
  }

  /* Dialogs */
  for (const el of byTag("dialog")) {
    const inside = [...descendants(el)];
    const canClose = inside.some((node) => {
      if (node.tagName !== "button" && node.tagName !== "input") return false;
      if (has(node, "commandfor")) {
        return attr(node, "commandfor") === attr(el, "id") && /^(request-)?close$|^--/.test(attr(node, "command") ?? "");
      }
      if (isSubmit(node)) return (attr(node, "formmethod") ?? attr(formOf(node) ?? node, "method"))?.toLowerCase() === "dialog";
      return node.tagName === "button" && !has(node, "popovertarget"); // A script may close it.
    });
    if (!canClose) {
      report("dialog-close", el, `Add a button that closes this dialog: <button type="button" commandfor="${attr(el, "id") ?? "…"}" command="close">Close</button>.`);
    }
    // Losing a search is harmless. Losing a half-filled form isn't.
    if (attr(el, "closedby") === "any" && inside.some((node) => isField(node) && inputType(node) !== "search")) {
      report("dialog-closedby", el, 'Remove closedby="any". One click outside would close this dialog and lose what was typed.');
    }
  }

  /* Whether a script adds the arrow keys can't be seen, but a page with no script can't have them. */
  if (isPage && !byTag("script").length) {
    for (const el of all) {
      const role = attr(el, "role");
      if (["menu", "menubar", "tablist", "toolbar"].includes(role)) {
        report("role-script", el, `Remove role="${role}". It promises arrow keys, and this page has no script to add them.`);
      }
    }
  }

  return problems.sort((a, b) => a.line - b.line || a.column - b.column);
}

/** An <svg> with a <title> names the control around it. */
function svgTitle(el) {
  return [...descendants(el)].some(
    (node) =>
      node.tagName === "svg" &&
      attr(node, "aria-hidden") !== "true" &&
      (attr(node, "aria-label") || node.childNodes.some((child) => child.tagName === "title" && label(child))),
  );
}
