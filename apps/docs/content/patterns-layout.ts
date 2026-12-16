import type { Pattern } from "./patterns";

export const layoutPatterns: Pattern[] = [
  {
    slug: "stack",
    group: "Layout",
    title: "Stack",
    element: "<form>, <figure>",
    summary:
      "Forms and figures put their children in a column with one even gap (8px, --space) instead of each element's own margins. No attribute needed.",
    html: `<form action="#stack">
  <h3>Account</h3>
  <p>A form stacks its fields, headings and button rows with one consistent gap.</p>
  <label>Email <input type="email" autocomplete="email"></label>
  <div>
    <button>Save</button>
    <button type="reset">Cancel</button>
  </div>
</form>`,
    free: [
      "Content keeps its reading order: the layout never moves things visually out of DOM order.",
      "A figure stacks its content and caption the same way, so a code sample, an image or a player sits evenly above its figcaption.",
      "Dialogs and popovers inside a stack keep their own positioning.",
    ],
    add: [
      "A different gap is your CSS: form { gap: var(--space-lg) }.",
      "Any other element (a section, a div) can opt in with data-layout=\"stack\".",
      "Nest freely: a row of buttons inside a form lays itself out as a cluster.",
    ],
    support: ["Flexbox gap is Baseline (2021)."],
  },
  {
    slug: "cluster",
    group: "Layout",
    title: "Cluster",
    element: "<div> of buttons",
    summary:
      "A row of buttons that wraps onto new lines when it runs out of room. Any div, footer or form holding only buttons gets it, with no attribute. Use a div, not a p: a row of buttons isn't a paragraph.",
    html: `<div>
  <button type="button">HTML</button>
  <button type="button">CSS</button>
  <button type="button">Accessibility</button>
  <button type="button">Forms</button>
  <button type="button">Dialogs</button>
  <button type="button">Popovers</button>
  <button type="button">Tables</button>
</div>`,
    free: [
      "Wrapping follows the reading direction, so right-to-left languages wrap from the right.",
      "No breakpoints: items wrap when they need to, at any width or zoom level.",
    ],
    add: [
      "For mixed content (a field next to its buttons), add data-layout=\"cluster\" to opt in.",
      "A list element (ul) when the items are a list, so screen readers announce the count.",
    ],
    support: ["Flexbox gap is Baseline (2021)."],
  },
  {
    slug: "spread",
    group: "Layout",
    title: "Spread",
    element: "<header> with <nav> or <menu>",
    summary:
      "A header with a nav or menu puts its title at one end and the rest at the other. Wraps when there isn't room.",
    html: `<header>
  <h3>Invoices</h3>
  <menu>
    <li><button type="button">Export</button></li>
    <li><button type="button">New invoice</button></li>
  </menu>
</header>`,
    free: ["When the row is too narrow, the second group wraps under the first instead of overflowing."],
    add: [
      "A menu for a header's actions (a list of commands) or a nav for its links.",
      "Anything other than a header can opt in with data-layout=\"spread\".",
    ],
    support: ["Flexbox gap is Baseline (2021)."],
  },
  {
    slug: "sidebar",
    group: "Layout",
    title: "Sidebar",
    element: "<aside> + content",
    summary:
      "An aside followed by one content element (main, a div, a section) sits side by side, and the aside moves above the content on narrow screens. No attribute needed.",
    html: `<div>
  <aside aria-label="Settings">
    <nav>
      <ul>
        <li><a href="#sidebar" aria-current="page">Profile</a></li>
        <li><a href="#sidebar">Billing</a></li>
        <li><a href="#sidebar">Team</a></li>
      </ul>
    </nav>
  </aside>
  <div>
    <h3>Profile</h3>
    <p>The main column takes the rest of the space. When it would get narrower than 60% of the row, the sidebar wraps above it.</p>
  </div>
</div>`,
    free: [
      "The switch happens from the space available, not a screen-size breakpoint, so it works inside any container.",
      "On wide screens the sidebar sticks while the main column scrolls.",
    ],
    add: [
      "The sidebar comes first in the DOM, so keyboard and screen reader users reach it first. Add a skip link if it's long.",
      "A label on the aside, so it stands apart from the page's other sidebars and landmarks.",
    ],
    support: ["Flexbox wrapping works everywhere; the sticky sidebar is Baseline."],
  },
  {
    slug: "grid",
    group: "Layout",
    title: "Grid",
    element: "<ul> of <article> or <figure>",
    summary:
      "A list of articles or figures becomes a grid: as many equal columns as fit, each at least 13rem wide. No breakpoints, no column count, no attribute.",
    html: `<ul>
  <li>
    <article>
      <h3>Starter</h3>
      <p>For one person trying things out.</p>
    </article>
  </li>
  <li>
    <article>
      <h3>Team</h3>
      <p>For small teams who share work.</p>
    </article>
  </li>
  <li>
    <article>
      <h3>Business</h3>
      <p>For companies with many teams.</p>
    </article>
  </li>
  <li>
    <article>
      <h3>Enterprise</h3>
      <p>For organizations with custom needs.</p>
    </article>
  </li>
</ul>`,
    free: [
      "The list announces how many items there are, and each article is drawn as a card.",
      "Columns drop one at a time as space runs out, down to a single column on phones.",
    ],
    add: [
      "A different minimum width is your CSS: :is(ul, ol):has(> li > article) { grid-template-columns: repeat(auto-fill, minmax(min(12rem, 100%), 1fr)) }.",
      "A heading in each article, so screen reader users can jump between cards.",
    ],
    support: ["CSS grid is Baseline (2017)."],
  },
];
