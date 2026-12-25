// Renders the components on the server and holds the HTML to native's own rules.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { checkHtml } from "../../native/check.mjs";
import * as N from "../dist/index.js";

const img = (alt) => h("img", { src: "/a.png", alt });
const close = h("footer", null, h(N.DialogClose, null, "Close"));

const cases = {
  Button: h(N.Button, null, "Preview"),
  IconButton: h(N.IconButton, { label: "More" }, h("svg")),
  ToggleButton: h(N.ToggleButton, { defaultPressed: true }, "Bold"),
  SubmitButton: h("form", null, h(N.SubmitButton, null, "Save changes")),
  Dialog: h(N.Dialog, null, h(N.DialogTrigger, null, "Open"), h(N.DialogContent, { title: "Title", description: "More" }, close)),
  AlertDialogContent: h(N.Dialog, null, h(N.DialogTrigger, null, "Delete…"), h(N.AlertDialogContent, { title: "Delete it?", confirmLabel: "Delete project" })),
  Drawer: h(N.Drawer, { label: "Main" }, h(N.DialogTrigger, null, "Menu"), h(N.DialogContent, { title: "Menu" }, close)),
  Lightbox: h(N.Lightbox, { thumbnail: img("Open photo: Dawn"), image: img("Pink dawn"), caption: "Dawn" }),
  Popover: h(N.Popover, null, h(N.PopoverTrigger, null, "Info"), h(N.PopoverContent, null, "Text")),
  Menu: h(N.Menu, null, h(N.MenuTrigger, null, "More"), h(N.MenuContent, null, h(N.Button, null, "Rename"), h("a", { href: "/x" }, "Open"))),
  Tooltip: h(N.Tooltip, { content: "Saves a copy" }, h(N.Button, null, "Save")),
  Toaster: h(N.Toaster),
  Tabs: h(N.Tabs, { defaultValue: "a b" }, h(N.TabList, { label: "Plan" }, h(N.Tab, { value: "a b" }, "A"), h(N.Tab, { value: "c" }, "C")), h(N.TabPanel, { value: "a b" }, "A"), h(N.TabPanel, { value: "c" }, "C")),
  Accordion: h(N.Accordion, null, h(N.AccordionItem, { title: "One", defaultOpen: true }, h("p", null, "1")), h(N.AccordionItem, { title: "Two" }, h("p", null, "2"))),
  TextField: h(N.TextField, { label: "Email", type: "email", hint: "Hint", error: "Wrong" }),
  TextArea: h(N.TextArea, { label: "Message", invalidMessage: "Write something." }),
  Select: h(N.Select, { label: "Role" }, h("option", null, "Viewer")),
  Combobox: h(N.Combobox, { label: "Browser", options: ["Chrome", "Safari"] }),
  Slider: h(N.Slider, { label: "Volume" }),
  ColorField: h(N.ColorField, { label: "Color" }),
  FileField: h(N.FileField, { label: "Attachment" }),
  Checkbox: h(N.Checkbox, { label: "I agree", hint: "Hint", error: "Accept the terms." }),
  Switch: h(N.Switch, { label: "Dark mode" }),
  RadioGroup: h(N.RadioGroup, { legend: "Plan", name: "plan", defaultValue: "solo", error: "Pick one.", options: [{ value: "solo", label: "Solo" }, { value: "team", label: "Team" }] }),
  Rating: h(N.Rating, { legend: "How was it?", defaultValue: 4 }),
  Fieldset: h(N.Fieldset, { legend: "Notifications" }, h(N.Checkbox, { label: "Email" })),
  ErrorSummary: h(Fragment, null, h(N.ErrorSummary, { errors: [{ id: "email", message: "Enter an email." }] }), h(N.TextField, { id: "email", label: "Email", error: "Enter an email." })),
  Progress: h(N.Progress, { label: "Uploading", value: 70, max: 100 }),
  Meter: h(N.Meter, { label: "Disk", value: 82, max: 100 }),
  EmptyState: h(N.EmptyState, { title: "No projects yet" }, h("p", null, "They show up here.")),
  SkipLink: h(Fragment, null, h(N.SkipLink), h("main", { id: "content" })),
  Breadcrumbs: h(N.Breadcrumbs, null, h("a", { href: "/" }, "Home"), h("a", { href: "/a", "aria-current": "page" }, "A")),
  Pagination: h(N.Pagination, { page: 5, count: 10, href: (n) => `?page=${n}` }),
  Steps: h(N.Steps, { label: "Checkout", current: 2 }, "Cart", "Pay"),
  Contents: h(Fragment, null, h(N.Contents, { links: [{ id: "route", label: "Route" }] }), h("h2", { id: "route" }, "Route")),
  SearchForm: h(N.SearchForm, { label: "Search the docs" }),
  Toolbar: h(N.Toolbar, { label: "Formatting" }, h(N.Button, null, "Link"), h("hr")),
  PageHeader: h(N.PageHeader, { title: "Team", description: "Invite people." }),
  Table: h(N.Table, { caption: "Plans" }, h("tbody", null, h("tr", null, h("td", null, "1")))),
  DescriptionList: h(N.DescriptionList, { items: [{ term: "License", details: "MIT" }] }),
  CardGrid: h(N.CardGrid, null, h(N.Card, { title: "Dialog" }, h("p", null, "Text"))),
  Carousel: h(N.Carousel, { label: "Highlights" }, h("p", null, "1"), h("p", null, "2")),
  Gallery: h(N.Gallery, { label: "Photos" }, h("figure", null, img("Dawn"))),
  Compare: h(N.Compare, { before: img("Noon"), after: img("Night"), sliderLabel: "Show more of noon" }),
  Timeline: h(N.Timeline, null, h(N.TimelineItem, { time: "9:30 AM", dateTime: "09:30", title: "Left", current: true })),
  Tree: h(N.Tree, { items: [{ label: "app", defaultOpen: true, items: [{ label: "page.tsx" }] }] }),
};
// Parts of the cases above, or a base the others are built on.
const covered = ["AccordionItem", "Card", "DialogClose", "DialogContent", "DialogTrigger", "Field", "MenuContent", "MenuTrigger", "PopoverContent", "PopoverTrigger", "Tab", "TabList", "TabPanel", "TimelineItem", "toast"];

/** Every id an attribute points at is on the page. */
function missingIds(html) {
  const found = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  return [...html.matchAll(/\s(?:for|list|commandfor|popovertarget|interestfor|aria-(?:labelledby|describedby|controls))="([^"]+)"/g)]
    .flatMap((m) => m[1].split(" "))
    .filter((id) => !found.has(id));
}

test("every component has a case here", () => {
  assert.deepEqual(Object.keys(N).filter((name) => !(name in cases) && !covered.includes(name)), []);
});

for (const [name, element] of Object.entries(cases)) {
  test(`${name} follows DESIGN.md`, () => {
    const html = renderToStaticMarkup(element);
    // Tabs bring the script their roles need, and a piece of a page has no whole-page rules.
    assert.deepEqual(checkHtml(html).map((p) => p.message), [], html);
    assert.deepEqual(missingIds(html), [], html);
  });
}

const pages = (page, count) =>
  [...renderToStaticMarkup(h(N.Pagination, { page, count, href: String })).matchAll(/<li>(?:<a[^>]*>)?([^<]+)/g)].map((m) => m[1]).join(" ");

test("Pagination shows the ends, the pages around the current one, and no gap of one", () => {
  assert.equal(pages(1, 1), "1");
  assert.equal(pages(1, 10), "1 2 … 10 Next");
  assert.equal(pages(4, 10), "Previous 1 2 3 4 5 … 10 Next");
  assert.equal(pages(5, 10), "Previous 1 … 4 5 6 … 10 Next");
  assert.equal(pages(10, 10), "Previous 1 … 9 10");
});

test("lists give each item in a fragment its own <li>", () => {
  const html = renderToStaticMarkup(h(N.Breadcrumbs, null, h(Fragment, null, h("a", { href: "/" }, "A"), h("a", { href: "/b" }, "B")), false, h("a", { href: "/c" }, "C")));
  assert.equal(html.match(/<li>/g).length, 3);
});

test("a prop of your own wins, and descriptions add up", () => {
  const html = renderToStaticMarkup(h(N.TextField, { label: "Email", id: "e", hint: "Hint", error: "Wrong", "aria-describedby": "more" }));
  assert.match(html, /aria-describedby="more e-hint e-error"/);
  assert.match(html, /aria-invalid="true"/);
});
