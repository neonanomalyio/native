import type { Pattern } from "./patterns";

export const textPatterns: Pattern[] = [
  {
    slug: "page-header",
    group: "Content",
    title: "Page header",
    element: "<hgroup>",
    summary: "A heading with a subtitle or tagline that belongs to it.",
    html: `<hgroup>
  <h2>Release notes</h2>
  <p>Everything that changed in native 0.1.</p>
</hgroup>`,
    free: ["hgroup ties the subtitle to the heading without making it a second heading."],
    add: [
      "Keep the subtitle a p, not another heading, so the outline stays clean.",
      "Use whatever heading level fits. On a page's own header that's the h1.",
    ],
    support: ["Works everywhere."],
  },
  {
    slug: "steps",
    group: "Content",
    title: "Steps",
    element: "<li aria-current=\"step\">",
    summary: "A numbered progress indicator for multi-step flows.",
    html: `<nav aria-label="Checkout progress">
  <ol>
    <li>Cart</li>
    <li>Shipping</li>
    <li aria-current="step">Payment</li>
    <li>Review</li>
  </ol>
</nav>`,
    free: [
      "An ordered list announces how many steps there are and which one you're on.",
      "aria-current=\"step\" marks the current step, and its presence is what makes the list a stepper. CSS marks earlier ones as done with :has().",
      "Done steps carry a hidden \"Completed\" label, so screen readers hear it too.",
    ],
    add: [
      "Move aria-current to the current step on each page.",
      "If the steps are links, make them real links to each step.",
    ],
    support: ["Works everywhere. The done styling uses :has(), Baseline (2023)."],
  },
  {
    slug: "embeds",
    group: "Content",
    title: "Embeds",
    element: "<iframe>",
    summary: "Embedded pages, maps and videos from other sites.",
    html: `<iframe title="Embedded greeting" loading="lazy" height="160"
  srcdoc="<meta name='color-scheme' content='light dark'><p style='font:16px system-ui;padding:1rem'>Hello from inside an iframe.</p>"></iframe>`,
    free: [
      "loading=\"lazy\" waits to load until it's near the screen.",
      "sandbox and allow limit what the embedded page can do.",
      "Without a height, native gives it a 16:9 shape.",
      "The embedded page picks its own colors. Give it a color-scheme so it matches dark mode.",
    ],
    add: [
      "A title on every iframe. Screen readers use it to name the frame.",
      "sandbox for anything you don't fully trust.",
    ],
    support: ["Works everywhere."],
  },
  {
    slug: "toolbar",
    group: "Actions",
    title: "Toolbar",
    element: "<menu>",
    summary: "A row of related commands.",
    html: `<menu aria-label="Formatting">
  <li><button type="button" aria-pressed="true">Bold</button></li>
  <li><button type="button" aria-pressed="false">Italic</button></li>
  <li><hr></li>
  <li><button type="button">Link</button></li>
  <li><button type="button">Quote</button></li>
</menu>`,
    free: [
      "menu is a list of commands, announced as a list with its item count.",
      "Every button is in the tab order.",
    ],
    add: [
      "An aria-label naming the group.",
      "Don't add role=\"toolbar\" unless you also script arrow-key movement, which that role promises. Without it, Tab through the buttons is correct.",
    ],
    support: ["Works everywhere."],
  },
  {
    slug: "listbox",
    group: "Forms",
    title: "Listbox",
    element: "<select multiple>",
    summary: "An always-open list, with multiple selection and option groups.",
    html: `<p>
  <label for="lb-tags">Tags</label>
  <select id="lb-tags" name="tags" multiple size="7" aria-describedby="lb-hint">
    <optgroup label="Elements">
      <option selected>dialog</option>
      <option>popover</option>
      <option>details</option>
    </optgroup>
    <optgroup label="Forms">
      <option>validation</option>
      <option>select</option>
    </optgroup>
  </select>
  <small id="lb-hint">Hold Ctrl or Cmd to pick more than one.</small>
</p>`,
    free: [
      "The listbox role, with selected state on each option.",
      "Arrow keys move, Shift extends the selection, Ctrl or Cmd toggles, and type-ahead jumps.",
      "optgroup labels are announced as you move into each group.",
      "On phones it becomes the OS's multi-pick sheet.",
    ],
    add: [
      "A hint about Ctrl and Cmd. Many people don't know multiple selection exists.",
      "For a handful of options, checkboxes are easier to use.",
      "A single choice you can type into is the combobox (input list + datalist). Typing into a multi-select, like tags, needs script.",
    ],
    support: ["Works everywhere. It's left out of the customizable select styling, which only covers the dropdown."],
  },
  {
    slug: "quotes",
    group: "Text",
    title: "Quotes and citations",
    element: "<blockquote>, <q>, <cite>",
    summary: "Block and inline quotations with attribution.",
    html: `<figure>
  <blockquote cite="https://www.w3.org/WAI/fundamentals/accessibility-intro/">
    <p>The Web is fundamentally designed to work for all people.</p>
  </blockquote>
  <figcaption>W3C, <cite>Introduction to Web Accessibility</cite></figcaption>
</figure>
<p>As the spec puts it, <q>authors should use elements for their semantics</q>.</p>`,
    free: [
      "q adds the right quotation marks for the page's language.",
      "blockquote is announced as a quote.",
    ],
    add: [
      "A figcaption for attribution. The cite attribute isn't shown or announced.",
      "cite is for the title of a work, not the person's name.",
    ],
    support: ["Works everywhere."],
  },
  {
    slug: "code",
    group: "Text",
    title: "Code",
    element: "<pre>, <code>, <samp>, <var>, <kbd>",
    summary: "Code, program output, variables and keys.",
    html: `<p>Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to stop the server. Set <var>port</var> to change it.</p>
<pre tabindex="0"><code>pnpm dev --port 3000</code></pre>
<pre tabindex="0"><samp>ready - started server on http://localhost:3000</samp></pre>`,
    free: ["Each element says what it holds: code, output, a variable, or keyboard input."],
    add: [
      "tabindex=\"0\" on any pre that can scroll, so keyboard users can scroll it. To name it, put it in a figure with a figcaption (aria-label isn't allowed on pre).",
      "A copy button needs a script.",
    ],
    support: ["Works everywhere."],
  },
  {
    slug: "changes",
    group: "Text",
    title: "Changes",
    element: "<ins>, <del>",
    summary: "Show what was added and removed, like a diff or a price drop.",
    html: `<p>Price: <del>$40</del> <ins>$32</ins> per month.</p>
<p>The default spacing is <del>4px</del> <ins>8px</ins>.</p>`,
    free: [
      "Most screen readers ignore ins and del. native adds hidden \"inserted\" and \"deleted\" text with CSS, so the change is spoken.",
      "datetime records when the change was made.",
    ],
    add: [
      "Don't rely on color alone. The underline and strikethrough stay.",
    ],
    support: ["Works everywhere."],
  },
  {
    slug: "footnotes",
    group: "Text",
    title: "Footnotes",
    element: "<sup>",
    summary: "Numbered notes that jump to the list and back, with no script.",
    html: `<p>native has no JavaScript<sup><a href="#fn-1" id="ref-1" aria-label="Footnote 1">1</a></sup>
and no dependencies<sup><a href="#fn-2" id="ref-2" aria-label="Footnote 2">2</a></sup>.</p>

<section aria-label="Footnotes">
  <ol>
    <li id="fn-1">The docs use two inline scripts to remember your color scheme. <a href="#ref-1" aria-label="Back to reference 1"><svg aria-hidden="true"><use href="/icons.svg#arrow-u-up-left"/></svg></a></li>
    <li id="fn-2">Not even a build step for the CSS itself. <a href="#ref-2" aria-label="Back to reference 2"><svg aria-hidden="true"><use href="/icons.svg#arrow-u-up-left"/></svg></a></li>
  </ol>
</section>`,
    free: [
      "Plain in-page links: they move focus and scroll, and the back button returns you.",
      "The note you jump to is highlighted with :target.",
    ],
    add: ["aria-labels on the numbers and back links, since \"1\" and an arrow mean nothing alone."],
    support: ["Works everywhere."],
  },
  {
    slug: "dates-and-data",
    group: "Text",
    title: "Dates and data",
    element: "<time>, <data>, <address>",
    summary: "Machine-readable dates, values and contact details next to the human text.",
    html: `<p>Released <time datetime="2026-12-15">December 15, 2026</time>.
The build is <data value="17408">17 KB</data>.</p>

<address>
  Neon Anomaly<br>
  <a href="mailto:hello@example.com">hello@example.com</a>
</address>

<table>
  <caption>December 2026</caption>
  <thead>
    <tr><th scope="col" abbr="Sunday">S</th><th scope="col" abbr="Monday">M</th><th scope="col" abbr="Tuesday">T</th><th scope="col" abbr="Wednesday">W</th><th scope="col" abbr="Thursday">T</th><th scope="col" abbr="Friday">F</th><th scope="col" abbr="Saturday">S</th></tr>
  </thead>
  <tbody>
    <tr><td></td><td></td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
    <tr><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td></tr>
    <tr><td>13</td><td>14</td><td>15</td><td aria-current="date"><time datetime="2026-12-16">16</time></td><td>17</td><td>18</td><td>19</td></tr>
    <tr><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td><td>25</td><td>26</td></tr>
    <tr><td>27</td><td>28</td><td>29</td><td>30</td><td>31</td><td></td><td></td></tr>
  </tbody>
</table>`,
    free: [
      "datetime and value give search engines, scripts and extensions an exact value.",
      "address marks contact details for the page or article it's in.",
      "aria-current=\"date\" tells screen readers which day is today, and native rings it.",
    ],
    add: ["Only use address for contact details, not every postal address on the page."],
    support: ["Works everywhere."],
  },
  {
    slug: "math",
    group: "Text",
    title: "Math",
    element: "<math>",
    summary: "Formulas rendered by the browser with MathML. No library.",
    html: `<p>The area of a circle is
  <math><mi>A</mi><mo>=</mo><mi>π</mi><msup><mi>r</mi><mn>2</mn></msup></math>.</p>

<math display="block">
  <mi>x</mi><mo>=</mo>
  <mfrac>
    <mrow><mo>−</mo><mi>b</mi><mo>±</mo><msqrt><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi></msqrt></mrow>
    <mrow><mn>2</mn><mi>a</mi></mrow>
  </mfrac>
</math>`,
    free: [
      "Real typeset math that scales with the text and can be selected and copied.",
      "Screen readers with math support read it as math.",
    ],
    add: ["Write MathML by hand or export it from a tool. Don't put formulas in images."],
    support: ["MathML Core is Baseline (2023)."],
  },
  {
    slug: "ruby",
    group: "Text",
    title: "Ruby",
    element: "<ruby>",
    summary: "Small annotations above text, for pronunciation or translation.",
    html: `<p lang="ja"><ruby>漢<rp>(</rp><rt>かん</rt><rp>)</rp>字<rp>(</rp><rt>じ</rt><rp>)</rp></ruby></p>`,
    free: [
      "The annotation sits above the base text and wraps with it.",
      "rp shows parentheses in the rare browser that can't render ruby.",
    ],
    add: ["A lang attribute so the text is pronounced correctly."],
    support: ["Works everywhere."],
  },
];
