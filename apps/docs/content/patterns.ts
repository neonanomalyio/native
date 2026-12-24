import { morePatterns } from "./patterns-more";
import { textPatterns } from "./patterns-text";
import { layoutPatterns } from "./patterns-layout";
import { addOnPatterns } from "./patterns-add-ons";
import { tabsScript } from "../lib/tabs-script";

export const groups = ["Text", "Layout", "Content", "Navigation", "Actions", "Forms", "Feedback", "Overlays"] as const;
export type Group = (typeof groups)[number];

export type Pattern = {
  slug: string;
  group: Group;
  title: string;
  element: string;
  summary: string;
  /** An optional stylesheet, loaded after native.css: packages/native/addons/<name>.css. */
  addOn?: string;
  /** Short labels shown beside the name, in the sidebar and the index. Add-ons get "Add-on" by themselves. */
  tags?: string[];
  /** The demo markup. It is rendered as-is and shown as the code sample, so the two never drift. */
  html?: string;
  /** Longer patterns split into sections, each with its own example. Used instead of html. */
  sections?: Section[];
  /** false shows the markup only, for examples that can't render inside a page (like a body). */
  live?: boolean;
  /** What the browser gives you for free. */
  free: string[];
  /** What you still have to add yourself. */
  add: string[];
  /** Browser support and what happens without it. */
  support: string[];
};

export type Section = {
  id: string;
  title: string;
  /** Docs text shown before the example. Trusted HTML from this repo. */
  intro?: string;
  html: string;
  /** false shows the markup only (for scripts). */
  live?: boolean;
};

const basePatterns: Pattern[] = [
  {
    slug: "dialog",
    group: "Overlays",
    title: "Dialog",
    element: "<dialog>",
    summary:
      "A modal dialog opened by a button with no JavaScript, using invoker commands.",
    sections: [
      {
        id: "confirm",
        title: "Confirm an action",
        intro: "<p>Ask before something that can't be undone. The title is the question, the text is the consequence, and the button says what it does.</p>",
        html: `<button type="button" commandfor="delete-dialog" command="show-modal">
  Delete project…
</button>

<dialog id="delete-dialog" role="alertdialog" closedby="any"
  aria-labelledby="delete-dialog-title" aria-describedby="delete-dialog-desc">
  <h2 id="delete-dialog-title">Delete this project?</h2>
  <p id="delete-dialog-desc">This removes the project and its history. You can't undo it.</p>
  <form method="dialog">
    <footer>
      <button type="button" commandfor="delete-dialog" command="close" autofocus>Cancel</button>
      <button value="delete">Delete project</button>
    </footer>
  </form>
</dialog>`,
      },
      {
        id: "form-in-a-dialog",
        title: "Form in a dialog",
        intro: "<p>For a short form that belongs to the page behind it. Leave out <code>closedby=\"any\"</code>, so a stray click outside can't close it mid-form. Escape and Cancel still do. To send the form to a server, use <code>method=\"post\"</code> instead of <code>method=\"dialog\"</code>.</p>",
        html: `<button type="button" commandfor="invite-dialog" command="show-modal">
  Invite member…
</button>

<dialog id="invite-dialog" aria-labelledby="invite-dialog-title">
  <h2 id="invite-dialog-title">Invite a member</h2>
  <form method="dialog">
    <div>
      <label for="invite-email">Email</label>
      <input id="invite-email" name="email" type="email" required
        autocomplete="off" autofocus aria-describedby="invite-email-error">
      <small id="invite-email-error" role="alert">Enter an email address like name@example.com.</small>
    </div>
    <div>
      <label for="invite-role">Role</label>
      <select id="invite-role" name="role">
        <option>Viewer</option>
        <option>Editor</option>
      </select>
    </div>
    <footer>
      <button type="button" commandfor="invite-dialog" command="close">Cancel</button>
      <button value="invite">Send invite</button>
    </footer>
  </form>
</dialog>`,
      },
    ],
    free: [
      "The dialog role and modal state are exposed to assistive tech.",
      "Everything behind the dialog becomes inert, so Tab can't leave it and screen readers can't wander out.",
      "Escape closes it. With closedby=\"any\", a click on the backdrop does too.",
      "Focus moves into the dialog on open and returns to the button that opened it on close.",
      "It renders in the top layer, so no z-index fights.",
      "A form with method=\"dialog\" closes it and sets dialog.returnValue to the button's value.",
    ],
    add: [
      "An accessible name: point aria-labelledby at the heading.",
      "Pick the first focus on purpose. Put autofocus on the least destructive action, or on the first field of a form.",
      "role=\"alertdialog\" when it asks to confirm something serious. native then draws its submit button in the danger color.",
      "A visible way to close it. Not everyone knows about Escape.",
    ],
    support: [
      "For browsers older than the ones in the table, add the invokers polyfill or a one-line showModal() handler.",
      "In browsers without closedby, a click on the backdrop does nothing. Escape still closes the dialog.",
      "The open and close animation uses @starting-style. Without it the dialog simply appears.",
    ],
  },
  {
    slug: "popover-menu",
    group: "Overlays",
    title: "Popover menu",
    element: "[popover]",
    summary:
      "A list of actions that opens next to its button and closes when you click away. Wrap it in <native-menu> for a true menu with arrow keys.",
    sections: [
      {
        id: "no-script",
        title: "No script",
        intro: "<p>A popover of links and buttons. You move through it with Tab, which is right for a disclosure.</p>",
        html: `<button type="button" commandfor="account-menu" command="toggle-popover">
  Account
</button>

<div id="account-menu" popover>
  <ul>
    <li><a href="#profile">Profile</a></li>
    <li><a href="#settings">Settings</a></li>
    <li><button type="button">Sign out</button></li>
  </ul>
</div>`,
      },
      {
        id: "with-script",
        title: "With native-elements",
        intro: "<p>The same markup inside <code>&lt;native-menu&gt;</code>, from <code>@neonanomaly/native-elements</code>. The script adds the menu and menuitem roles and the APG menu button keys: focus moves into the menu when it opens, Up and Down wrap, Home and End jump, and typing a letter jumps to the next item that starts with it. Opening, Escape and focus return stay the browser's.</p>",
        html: `<native-menu>
  <button type="button" commandfor="file-menu" command="toggle-popover">
    File
  </button>
  <div id="file-menu" popover>
    <ul>
      <li><button type="button">New</button></li>
      <li><button type="button">Open…</button></li>
      <li><button type="button">Save</button></li>
      <li><hr></li>
      <li><button type="button">Export</button></li>
    </ul>
  </div>
</native-menu>`,
      },
    ],
    free: [
      "Light dismiss: clicking outside or pressing Escape closes it.",
      "The button exposes its expanded or collapsed state to assistive tech. native gives it a caret that turns over while the popover is open.",
      "Tab moves from the button straight into the popover, even though it lives in the top layer.",
      "Focus goes back to the button when the popover closes while focus is inside it.",
      "Only one auto popover is open at a time, so menus close each other.",
    ],
    add: [
      "Without the script, don't add role=\"menu\". That role promises arrow-key navigation. Without it, this is a disclosure of links and buttons, and Tab is the right way to move through it.",
      "For arrow keys, wrap the button and popover in <native-menu> and load @neonanomaly/native-elements. It adds the roles itself.",
      "A text label on the button, or aria-label if it's icon-only.",
    ],
    support: [
      
      "Without CSS anchor positioning, the popover opens in the center of the screen and still works.",
    ],
  },
  {
    slug: "accordion",
    group: "Content",
    title: "Accordion",
    element: "<details name>",
    summary:
      "Disclosure panels. Give them the same name and only one stays open at a time.",
    html: `<details name="faq" open>
  <summary>What is native?</summary>
  <p>A design system where the HTML elements are the components.</p>
</details>
<details name="faq">
  <summary>Do I need JavaScript?</summary>
  <p>No. Every pattern works with HTML and CSS alone.</p>
</details>
<details name="faq">
  <summary>Does it work with React?</summary>
  <p>Yes. It styles elements, so it works with any framework or none.</p>
</details>`,
    free: [
      "summary is a button with expanded or collapsed state.",
      "Enter and Space toggle it.",
      "Find-in-page opens a closed panel that contains a match.",
      "A shared name makes the group exclusive, with no script.",
    ],
    add: [
      "summary has the button role, so a heading inside it may not be announced as a heading. If people need to jump between sections by heading, put a heading before the details instead.",
      "Don't nest interactive elements like links inside summary.",
    ],
    support: [
      
      "The open animation uses ::details-content and interpolate-size. Where those aren't supported, panels open instantly.",
    ],
  },
  {
    slug: "select",
    group: "Forms",
    title: "Select",
    element: "<select>",
    summary:
      "A regular select everywhere. Where supported, a fully styled one with rich options.",
    html: `<label for="theme">Theme</label>
<select id="theme" name="theme">
  <option value="system">System</option>
  <option value="light"><svg aria-hidden="true"><use href="/icons.svg#sun"/></svg> Light</option>
  <option value="dark"><svg aria-hidden="true"><use href="/icons.svg#moon"/></svg> Dark</option>
  <option value="neon"><svg aria-hidden="true"><use href="/icons.svg#sparkle"/></svg> Neon</option>
</select>`,
    free: [
      "Everything a native select already does: keyboard, type-ahead, form submission, and the OS picker on phones.",
      "With appearance: base-select, the button and picker are fully stylable and render in the top layer.",
      "The label is linked through for and id.",
    ],
    add: [
      "A real text label.",
      "Real text in every option. Icons go next to the text, never in place of it. That keeps it readable to screen readers and in browsers that fall back.",
      "To let people type to find an option, use the combobox (input list + datalist) instead.",
    ],
    support: [
      
      "Without customizable select (Firefox for now), it's the normal select, styled to match the other fields. The extra markup inside options is ignored.",
    ],
  },
  {
    slug: "validation",
    group: "Forms",
    title: "Form validation",
    element: ":user-invalid",
    summary:
      "Built-in constraint validation, styled only after someone has actually touched the field.",
    html: `<form action="#validation">
  <div>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required
      autocomplete="email" aria-describedby="email-hint">
    <small id="email-hint">We only use it to reply.</small>
    <small role="alert">Enter an email address like name@example.com.</small>
  </div>
  <div>
    <label for="invite">Invite code</label>
    <input id="invite" name="invite" required pattern="[A-Z]{3}-[0-9]{3}"
      placeholder="ABC-123" aria-describedby="invite-hint">
    <small id="invite-hint">Three capital letters, a dash, then three digits.</small>
    <small role="alert">That code doesn't match the format.</small>
  </div>
  <div>
    <label><input type="checkbox" name="terms" required> I agree to the terms</label>
  </div>
  <button type="submit">Request access</button>
</form>`,
    free: [
      "required, type, and pattern are checked for you, and an invalid form won't submit.",
      "On submit, focus jumps to the first invalid field and the browser shows and announces its message.",
      ":user-invalid only matches after someone edits a field or tries to submit, so a fresh form doesn't start out red.",
      "autocomplete lets password managers and autofill do their job.",
      "required puts a marker on the field's label (or the fieldset's legend). Screen readers already say \"required\", so the marker is silent.",
    ],
    add: [
      "A visible hint for any format rule, linked with aria-describedby.",
      "An error message after the field with role=\"alert\". native hides it until the field is invalid; when it appears, screen readers announce it.",
      "aria-invalid=\"true\" on fields the server rejected. native styles it exactly like :user-invalid and shows the alert, with no script.",
      "Group related checkboxes or radios in a fieldset with a legend.",
    ],
    support: [
      
      "The browser's own error bubbles can't be styled and their wording differs by browser.",
    ],
  },
  {
    slug: "typography",
    group: "Text",
    title: "Typography",
    element: "<h1>–<h6>, <p>, <ul>, <strong>…",
    summary:
      "Typefaces, the type scale, inline text, lists and quotes. Plain elements, a set scale and a readable line length.",
    sections: [
      {
        id: "typefaces",
        title: "Typefaces",
        intro: `<p>Inter, the typeface shadcn/ui uses, when it's installed or loaded (these docs load it). native ships no font files: without Inter, text falls back to the operating system's own font. Swap them with two custom properties.</p>`,
        html: `<dl>
  <dt><code>--font</code><br><small>Inter, then system-ui</small></dt>
  <dd>
    <p>Headings, body text and controls.</p>
    <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>0123456789 &amp; ? ! @ ( ) “ ”</p>
  </dd>
  <dt><code>--mono</code><br><small>ui-monospace</small></dt>
  <dd>
    <p>Code, keyboard keys and sample output.</p>
    <p><samp>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>0123456789 {} [] =&gt; !== &amp;&amp;</samp></p>
  </dd>
</dl>`,
      },
      {
        id: "headings",
        title: "Headings",
        intro: `<p>Six levels, all semibold with a 1.2 line height and slightly tightened letter spacing, each shown with the paragraph that follows it. Headings sit close to the text they introduce and further from the text above them, and balance their lines so a wrapped title doesn't leave one word alone.</p>`,
        html: `<dl>
  <dt><code>&lt;h1&gt;</code><br><small>36px · 1.2 · Semibold</small></dt>
  <dd>
    <h1>Write HTML. Get a design system.</h1>
    <p>Style the element, don't rebuild it. Every page starts from plain HTML that already works, then adds just enough CSS to look considered.</p>
  </dd>
  <dt><code>&lt;h2&gt;</code><br><small>25.6px · 1.2 · Semibold</small></dt>
  <dd>
    <h2>Write HTML. Get a design system.</h2>
    <p>Style the element, don't rebuild it. Every page starts from plain HTML that already works, then adds just enough CSS to look considered.</p>
  </dd>
  <dt><code>&lt;h3&gt;</code><br><small>20px · 1.2 · Semibold</small></dt>
  <dd>
    <h3>Write HTML. Get a design system.</h3>
    <p>Style the element, don't rebuild it. Every page starts from plain HTML that already works, then adds just enough CSS to look considered.</p>
  </dd>
  <dt><code>&lt;h4&gt;</code><br><small>18px · 1.2 · Semibold</small></dt>
  <dd>
    <h4>Write HTML. Get a design system.</h4>
    <p>Style the element, don't rebuild it. Every page starts from plain HTML that already works, then adds just enough CSS to look considered.</p>
  </dd>
  <dt><code>&lt;h5&gt;</code><br><small>16px · 1.2 · Semibold</small></dt>
  <dd>
    <h5>Write HTML. Get a design system.</h5>
    <p>Style the element, don't rebuild it. Every page starts from plain HTML that already works, then adds just enough CSS to look considered.</p>
  </dd>
  <dt><code>&lt;h6&gt;</code><br><small>14px · 1.2 · Semibold</small></dt>
  <dd>
    <h6>Write HTML. Get a design system.</h6>
    <p>Style the element, don't rebuild it. Every page starts from plain HTML that already works, then adds just enough CSS to look considered.</p>
  </dd>
</dl>`,
      },
      {
        id: "body",
        title: "Body text",
        intro: `<p>Body text follows the reader's browser font size (16px by default). Lines stop at about 70 characters (<code>--measure</code>), and <code>text-wrap: pretty</code> avoids a single word on the last line. Paragraphs are one <code>--space-xl</code> (16px) apart.</p>`,
        html: `<dl>
  <dt><code>&lt;p&gt;</code><br><small>16px · 1.6 · Regular</small></dt>
  <dd>
    <p>Style the element, don't rebuild it. Every page starts from plain HTML that already works, then adds just enough CSS to look considered.</p>
  </dd>
  <dt><code>&lt;small&gt;</code><br><small>14px · 1.6 · Regular</small></dt>
  <dd>
    <p><small>Small print for captions, hints and fine details.</small></p>
  </dd>
  <dt><code>&lt;figcaption&gt;</code><br><small>14px · 1.6 · Muted</small></dt>
  <dd>
    <figure>
      <figcaption>A caption describes the figure it belongs to.</figcaption>
    </figure>
  </dd>
</dl>`,
      },
      {
        id: "inline",
        title: "Inline text",
        intro: `<p>Each element says what the text <em>is</em>, not how it looks. Code, keyboard keys and quotes have their own pages: <a href="/components/code/">Code</a>, <a href="/components/quotes/">Quotes and citations</a>, <a href="/components/changes/">Changes</a> and <a href="/components/dates-and-data/">Dates and data</a>.</p>`,
        html: `<p>
  <a href="#inline">A link</a>,
  <strong>strong importance</strong>,
  <em>stress emphasis</em>,
  <b>bring attention</b>,
  <i>alternate voice</i>,
  <mark>a highlight</mark>,
  <s>no longer accurate</s>,
  <u>an unarticulated annotation</u>,
  <small>small print</small>,
  <abbr title="HyperText Markup Language">HTML</abbr>,
  <dfn>a defined term</dfn>,
  <q>an inline quote</q>,
  H<sub>2</sub>O and E = mc<sup>2</sup>.
</p>`,
      },
      {
        id: "lists",
        title: "Lists",
        intro: `<p>Unordered, ordered and nested lists. For term and description pairs, see <a href="/components/description-list/">Description list</a>.</p>`,
        html: `<ul>
  <li>An unordered list</li>
  <li>With a nested list
    <ul>
      <li>One level down</li>
    </ul>
  </li>
</ul>
<ol>
  <li>An ordered list</li>
  <li>Counts its items</li>
</ol>
<ol reversed>
  <li>Counting down with reversed</li>
  <li>Second</li>
  <li>Third</li>
</ol>`,
      },
      {
        id: "quotes",
        title: "Block quotes",
        intro: `<p>A <code>&lt;blockquote&gt;</code> is set off with an edge and muted text. To add attribution, see <a href="/components/quotes/">Quotes and citations</a>.</p>`,
        html: `<blockquote>
  <p>A quotation, set off from the text around it.</p>
</blockquote>`,
      },
      {
        id: "breaks",
        title: "Section breaks",
        intro: `<p>An <code>&lt;hr&gt;</code> is a thematic break: a change of topic inside a section. Screen readers announce it as a separator.</p>`,
        html: `<p>The end of one scene.</p>
<hr>
<p>The start of the next.</p>`,
      },
    ],
    free: [
      "Headings build the outline that screen reader users jump through.",
      "Lists announce how many items they have, and nesting level.",
      "strong and em can change how some screen readers speak; b, i, u and s are purely visual.",
      "abbr shows its expansion on hover, and some screen readers can read it.",
    ],
    add: [
      "One h1 per page, and headings in order without skipping levels.",
      "A lang attribute on <html> so text is pronounced in the right language.",
      "Link text that makes sense on its own. Avoid \"click here\".",
    ],
    support: [],
  },
  {
    slug: "table",
    group: "Content",
    title: "Table",
    element: "<table>",
    summary: "Data tables with real headers, scrolling sideways when they're too wide.",
    html: `<div role="region" aria-labelledby="plans-caption" tabindex="0">
  <table>
    <caption id="plans-caption">Plans</caption>
    <colgroup><col><col><col></colgroup>
    <thead>
      <tr><th scope="col">Plan</th><th scope="col">Seats</th><th scope="col" aria-sort="ascending">Price</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Solo</th><td>1</td><td>$0</td></tr>
      <tr><th scope="row">Team</th><td>10</td><td>$40</td></tr>
      <tr><th scope="row">Org</th><td>Unlimited</td><td>$200</td></tr>
    </tbody>
    <tfoot>
      <tr><th scope="row">Total</th><td>11+</td><td>$240</td></tr>
    </tfoot>
  </table>
</div>`,
    free: [
      "Screen readers announce the row and column headers as you move between cells.",
      "Table navigation commands let people move cell by cell.",
      "caption names the table.",
      "tfoot holds totals and stays at the bottom even if it comes earlier in the source.",
    ],
    add: [
      "th with scope for header cells, and a caption.",
      "aria-sort on the sorted column's header if the rows are sorted. native draws the arrow from it.",
      "If the table can be wider than the screen, wrap it in a region with a label and tabindex=\"0\" so keyboard users can scroll it.",
      "Don't use tables for layout.",
    ],
    support: ["Without :has(), a wide table overflows instead of scrolling inside its wrapper."],
  },
  {
    slug: "buttons",
    group: "Actions",
    title: "Buttons",
    element: "<button>",
    summary:
      "Actions. Emphasis comes from what the button is, not from an attribute: a form's default button is primary, an icon button drops its frame.",
    html: `<form action="#buttons">
  <div>
    <button>Save</button>
    <button type="button">Preview</button>
    <button type="reset">Reset</button>
    <button type="button" disabled>Publish</button>
    <button type="button" aria-label="More options"><svg aria-hidden="true"><use href="/icons.svg#dots-three"/></svg></button>
  </div>
  <div>
    <button type="button" aria-pressed="true">Bold</button>
    <button type="button" aria-pressed="false">Italic</button>
  </div>
</form>`,
    free: [
      "The button role, focus, and activation with Enter and Space.",
      "disabled takes it out of the tab order and announces it as unavailable.",
      "Inside a form, a button submits by default and sends its name and value. The first submit button is the form's default (:default), and native draws it as primary.",
      "aria-pressed makes a toggle button announce its on or off state.",
      "type=\"reset\" puts every field in its form back to its starting value.",
      "type=\"image\" submits the form with an image as the button, and needs alt text.",
    ],
    add: [
      "type=\"button\" on any button inside a form that shouldn't submit it.",
      "An aria-label on icon-only buttons, and aria-hidden on the icon. native draws those without a frame.",
      "role=\"alertdialog\" on a confirmation dialog to make its submit button the danger color. See Dialog.",
      "A small script to flip aria-pressed on toggle buttons.",
      "aria-disabled=\"true\" instead of disabled when the button should stay focusable and explain why it's unavailable. native styles both the same.",
      "Use a link, not a button, when it goes to another page.",
    ],
    support: [],
  },
  {
    slug: "text-fields",
    group: "Forms",
    title: "Text fields",
    element: "<input type=\"text | email | …\">",
    summary: "Single-line inputs. The type picks the right keyboard, autofill and validation.",
    html: `<div>
  <label for="tf-name">Name</label>
  <input id="tf-name" name="name" autocomplete="name">
</div>
<div>
  <label for="tf-email">Email</label>
  <input id="tf-email" name="email" type="email" autocomplete="email">
</div>
<div>
  <label for="tf-password">Password</label>
  <input id="tf-password" name="password" type="password" autocomplete="current-password">
</div>
<div>
  <label for="tf-search">Search</label>
  <input id="tf-search" name="q" type="search" enterkeyhint="search">
</div>
<div>
  <label for="tf-tel">Phone</label>
  <input id="tf-tel" name="tel" type="tel" autocomplete="tel">
</div>
<div>
  <label for="tf-url">Website</label>
  <input id="tf-url" name="url" type="url" placeholder="https://">
</div>
<div>
  <label for="tf-qty">Quantity</label>
  <input id="tf-qty" name="qty" type="number" min="1" max="99" value="1">
</div>
<div>
  <label for="tf-zip">ZIP code</label>
  <input id="tf-zip" name="zip" inputmode="numeric" autocomplete="postal-code">
</div>`,
    free: [
      "type and inputmode choose the on-screen keyboard on phones.",
      "autocomplete lets the browser and password managers fill the field.",
      "email and url check their format, and number checks min, max and step.",
      "number also gets arrow-key stepping.",
    ],
    add: [
      "A real label for every field. A placeholder is not a label.",
      "The right autocomplete token for anything about the person.",
      "Use inputmode=\"numeric\" rather than type=\"number\" for ZIP codes, card numbers and other digits that aren't quantities.",
    ],
    support: [],
  },
  {
    slug: "date-and-time",
    group: "Forms",
    title: "Date and time",
    element: "<input type=\"date | time | …\">",
    summary: "Native pickers in the user's own language and date format.",
    html: `<div>
  <label for="dt-date">Date</label>
  <input id="dt-date" name="date" type="date" min="2026-01-01">
</div>
<div>
  <label for="dt-time">Time</label>
  <input id="dt-time" name="time" type="time" step="900">
</div>
<div>
  <label for="dt-local">Date and time</label>
  <input id="dt-local" name="when" type="datetime-local">
</div>`,
    free: [
      "A picker and a typed format that follow the user's locale.",
      "Each part (day, month, year) can be typed or changed with the arrow keys.",
      "min, max and step are enforced.",
      "The value your code gets is always ISO (2026-12-15), whatever the display format.",
    ],
    add: [
      "A label. The picker's look can't be styled, so don't promise a custom one.",
      "For a date range, two fields with min on the second, updated by a small script.",
    ],
    support: [
      
      "month and week are left out here: they aren't supported in Safari or Firefox and fall back to a plain text box.",
    ],
  },
  {
    slug: "choices",
    group: "Forms",
    title: "Checkboxes and radios",
    element: "<input type=\"checkbox | radio\">",
    summary: "On/off and one-of-many choices, grouped with a fieldset.",
    html: `<fieldset>
  <legend>Notifications</legend>
  <label><input type="checkbox" name="notify" value="email" checked> Email</label>
  <label><input type="checkbox" name="notify" value="sms"> Text message</label>
</fieldset>

<fieldset>
  <legend>Plan</legend>
  <label><input type="radio" name="plan" value="solo" checked> Solo</label>
  <label><input type="radio" name="plan" value="team"> Team</label>
  <label><input type="radio" name="plan" value="org"> Org</label>
</fieldset>

<label><input type="checkbox" role="switch" name="dark"> Dark mode</label>`,
    free: [
      "Clicking the label toggles the control.",
      "Space toggles a checkbox. Arrow keys move between radios with the same name.",
      "fieldset and legend name the group, and screen readers announce it when you enter.",
      "role=\"switch\" makes screen readers say \"on\" or \"off\" instead of \"checked\". native draws it as a toggle in every browser, so the role is the whole API.",
    ],
    add: [
      "A fieldset and legend for every group.",
      "indeterminate (\"some selected\") can only be set from script.",
    ],
    support: [
      "The switch attribute is Safari only for now; other browsers show a regular checkbox.",
    ],
  },
  {
    slug: "textarea",
    group: "Forms",
    title: "Textarea",
    element: "<textarea>",
    summary: "Multi-line text that grows with its content.",
    html: `<div>
  <label for="ta-message">Message</label>
  <textarea id="ta-message" name="message" maxlength="500"
    aria-describedby="ta-hint"></textarea>
  <small id="ta-hint">Up to 500 characters.</small>
</div>`,
    free: [
      "Spellcheck, undo, and the OS's text editing shortcuts.",
      "maxlength stops input at the limit.",
      "field-sizing: content grows the box as you type, so there's no inner scrollbar.",
    ],
    add: [
      "A hint when there's a limit. maxlength doesn't announce how much is left.",
    ],
    support: [
      "In browsers without field-sizing, it keeps a fixed height of five lines and scrolls.",
    ],
  },
  {
    slug: "datalist",
    group: "Forms",
    title: "Combobox",
    element: "<input list> + <datalist>",
    summary: "A text field with suggestions. Native, the browser filters them as you type. Wrapped in <native-combobox>, they become a styled ARIA listbox that matches any part of the text.",
    sections: [
      {
        id: "no-script",
        title: "No script",
        intro: "<p>The browser's own combobox. Suggestions filter as you type, from the start of each word in most browsers, in a popup the browser draws.</p>",
        html: `<div>
  <label for="dl-browser">Favorite browser</label>
  <input id="dl-browser" name="browser" list="dl-browsers">
  <datalist id="dl-browsers">
    <option value="Chrome"></option>
    <option value="Edge"></option>
    <option value="Firefox"></option>
    <option value="Safari"></option>
  </datalist>
</div>`,
      },
      {
        id: "with-script",
        title: "With native-elements",
        intro: "<p>The same markup inside <code>&lt;native-combobox&gt;</code>, from <code>@neonanomaly/native-elements</code>. The script turns the datalist into an ARIA listbox (the APG list-autocomplete combobox) that native.css styles: it matches any part of the text, opens with a click or the arrow keys, and picks with Enter. Until the script loads, it's the native version above.</p>",
        html: `<native-combobox>
  <label for="nc-framework">Framework</label>
  <input id="nc-framework" name="framework" list="nc-frameworks">
  <datalist id="nc-frameworks">
    <option value="Angular"></option>
    <option value="Astro"></option>
    <option value="Eleventy"></option>
    <option value="Next.js"></option>
    <option value="Nuxt"></option>
    <option value="Remix"></option>
    <option value="SvelteKit"></option>
    <option value="Plain HTML"></option>
  </datalist>
</native-combobox>`,
      },
    ],
    free: [
      "Suggestions filter as you type and can be picked with the keyboard.",
      "It's still a free-text field, so any value can be entered.",
      "With the script: role=\"combobox\", aria-expanded, aria-controls and aria-activedescendant on the field, and aria-selected on the active option, so screen readers follow along.",
    ],
    add: [
      "Use a select instead if only the listed values are allowed.",
      "For the scripted version, wrap the field in <native-combobox> and load @neonanomaly/native-elements. Nothing else changes.",
    ],
    support: [
      "The native suggestion popup is browser UI: it can't be styled, and its look differs by browser (Chrome on macOS shows a dark bubble).",
      "native repaints Chromium's arrow to match the select's. Firefox and Safari show no arrow.",
      "The scripted popup is anchored to the field with CSS anchor positioning. In older browsers it opens in the middle of the screen instead.",
    ],
  },
  {
    slug: "range-color-file",
    group: "Forms",
    title: "Range, color and file",
    element: "<input type=\"range | color | file\">",
    summary: "Sliders, color pickers and file uploads, using the OS's own pickers.",
    html: `<form action="#range-color-file">
  <div>
    <label for="rcf-volume">Volume</label>
    <input id="rcf-volume" name="volume" type="range" min="0" max="100" value="60" list="rcf-ticks">
    <datalist id="rcf-ticks">
      <option value="0"></option><option value="25"></option><option value="50"></option><option value="75"></option><option value="100"></option>
    </datalist>
  </div>
  <div>
    <label for="rcf-color">Highlight color</label>
    <input id="rcf-color" name="color" type="color" value="#ffcc00">
  </div>
  <div>
    <label for="rcf-file">Attachment</label>
    <input id="rcf-file" name="file" type="file" accept="image/*,.pdf" multiple>
  </div>
</form>`,
    free: [
      "range: arrow keys, Page Up and Down, Home and End, with the value announced.",
      "color: the operating system's color picker.",
      "file: the OS file dialog, drag and drop onto the field, accept filters, and the camera on phones.",
    ],
    add: [
      "A list pointing at a datalist draws tick marks, with no script. A live number next to the slider (an output) needs a script, so native leaves it out.",
      "aria-valuetext on a range when the number alone isn't meaningful, like \"60 percent\".",
    ],
    support: ["The color and file pickers look different on each OS."],
  },
  {
    slug: "fieldset",
    group: "Forms",
    title: "Fieldset",
    element: "<fieldset>",
    summary: "Group related fields under a name, and disable them all at once.",
    html: `<fieldset>
  <legend>Shipping address</legend>
  <div>
    <label for="fs-street">Street</label>
    <input id="fs-street" name="street" autocomplete="address-line1">
  </div>
  <div>
    <label for="fs-city">City</label>
    <input id="fs-city" name="city" autocomplete="address-level2">
  </div>
</fieldset>

<fieldset disabled>
  <legend>Billing address (same as shipping)</legend>
  <div>
    <label for="fs-bstreet">Street</label>
    <input id="fs-bstreet" name="billing-street">
  </div>
</fieldset>

<section inert aria-labelledby="fs-team">
  <h3 id="fs-team">Team settings</h3>
  <p>Inert until you choose the Team plan.</p>
  <button type="button">Invite people</button>
</section>`,
    free: [
      "inert takes a whole region out of focus, clicks and the accessibility tree at once. native fades it so it looks unavailable too.",
      "legend names the group, and it's announced when focus enters.",
      "disabled on the fieldset disables every field inside it.",
    ],
    add: ["Keep legends short, since they're repeated for each field in some screen readers."],
    support: [],
  },
  {
    slug: "progress-and-meter",
    group: "Feedback",
    title: "Progress and meter",
    element: "<progress>, <meter>",
    summary: "How far along a task is, and where a value sits in a range.",
    html: `<p>
  <label for="pm-upload">Uploading</label>
  <progress id="pm-upload" max="100" value="70">70%</progress>
</p>
<p>
  <label for="pm-busy">Loading</label>
  <progress id="pm-busy">Loading…</progress>
</p>
<p>
  <label for="pm-disk">Disk usage</label>
  <meter id="pm-disk" min="0" max="100" low="70" high="90" optimum="10" value="82">82%</meter>
</p>
<p>
  <label for="pm-battery">Battery</label>
  <meter id="pm-battery" min="0" max="100" low="20" high="80" optimum="100" value="90">90%</meter>
</p>`,
    free: [
      "progress has the progressbar role and announces its value.",
      "A progress with no value is indeterminate, and the browser animates it.",
      "meter judges its value using low, high and optimum: native colors the good range success, the next warning, and the worst danger. A meter without them uses the accent.",
    ],
    add: [
      "A label for each.",
      "Don't use meter for task progress; that's what progress is for.",
      "Updating the value is a script's job.",
    ],
    support: ["Their look differs a little by browser."],
  },
  {
    slug: "tabs",
    group: "Navigation",
    title: "Tabs",
    element: '<details name> or role="tab"',
    summary:
      "Panels you switch between. With no script, exclusive details laid out as tabs. When you need true tab semantics, the ARIA roles plus a short script.",
    sections: [
      {
        id: "tabs-details",
        title: "No script",
        intro: `<p>Exclusive <code>&lt;details&gt;</code> that share a <code>name</code>, inside <code>data-layout="tabs"</code>. The browser opens one and closes the rest; CSS lines the summaries up as tabs and styles the open one from <code>details[open]</code>. Screen readers hear each tab as a disclosure (&ldquo;Overview, expanded&rdquo;), and find-in-page opens the panel that holds a match.</p>`,
        html: `<div data-layout="tabs">
  <details name="plan-tabs" open>
    <summary>Overview</summary>
    <p>Everything in the plan at a glance.</p>
  </details>
  <details name="plan-tabs">
    <summary>Pricing</summary>
    <p>One price per seat, billed monthly.</p>
  </details>
  <details name="plan-tabs">
    <summary>FAQ</summary>
    <p>Answers to common questions.</p>
  </details>
</div>`,
      },
      {
        id: "tabs-markup",
        title: "ARIA tabs",
        intro: `<p>When you need screen readers to hear &ldquo;tab, 1 of 3, selected&rdquo; and arrow keys to move between tabs. The roles and <code>aria-selected="true"</code> do the styling; the other panels are <code>hidden</code>. The script below does the switching.</p>`,
        html: `<div role="tablist" aria-label="Plan details">
  <button type="button" role="tab" id="tab-overview" aria-controls="panel-overview" aria-selected="true">Overview</button>
  <button type="button" role="tab" id="tab-pricing" aria-controls="panel-pricing" aria-selected="false" tabindex="-1">Pricing</button>
  <button type="button" role="tab" id="tab-faq" aria-controls="panel-faq" aria-selected="false" tabindex="-1">FAQ</button>
</div>
<div role="tabpanel" id="panel-overview" aria-labelledby="tab-overview" tabindex="0">
  <p>Everything in the plan at a glance.</p>
</div>
<div role="tabpanel" id="panel-pricing" aria-labelledby="tab-pricing" tabindex="0" hidden>
  <p>One price per seat, billed monthly.</p>
</div>
<div role="tabpanel" id="panel-faq" aria-labelledby="tab-faq" tabindex="0" hidden>
  <p>Answers to common questions.</p>
</div>`,
      },
      {
        id: "tabs-script",
        title: "ARIA tabs script",
        intro: `<p>ARIA tabs are the one pattern here that needs JavaScript: HTML has no element that switches panels and updates <code>aria-selected</code>. These lines handle clicks, arrow keys, Home and End for every tab list on the page. This page runs the same script.</p>`,
        html: `<script>
${tabsScript}
</script>`,
        live: false,
      },
    ],
    free: [
      "No script: the browser keeps one panel open, Tab and Enter work on every tab, and find-in-page opens the right panel.",
      "ARIA tabs: once the script runs, screen readers announce \"tab, 1 of 3, selected\" and arrow keys move between tabs.",
    ],
    add: [
      "No script: a shared name on every details, and open on the one that starts selected. Clicking the open tab closes it, leaving no panel shown.",
      "ARIA tabs: the script above (or your own) to keep aria-selected, tabindex and hidden in sync, plus aria-controls and aria-labelledby.",
    ],
    support: [
      "No script: in browsers without ::details-content, the tabs fall back to a stacked accordion.",
      "ARIA tabs: the roles work in every browser and screen reader.",
    ],
  },
];

export const patterns: Pattern[] = [...basePatterns, ...morePatterns, ...textPatterns, ...layoutPatterns, ...addOnPatterns];

export const tagsOf = (p: Pattern) => [...(p.addOn ? ["Add-on"] : []), ...(p.tags ?? [])];

export function getPattern(slug: string) {
  return patterns.find((p) => p.slug === slug);
}

const order = [
  "typography", "quotes", "code", "changes", "footnotes", "dates-and-data", "math", "ruby",
  "stack", "cluster", "spread", "sidebar", "grid",
  "page-header", "description-list", "media", "audio", "embeds", "table", "card", "steps", "accordion", "carousel",
  "gallery", "compare", "timeline", "tree", "scroll-hints",
  "breadcrumbs", "pagination", "search", "tabs", "contents", "glide", "page-transitions",
  "buttons", "toolbar",
  "text-fields", "textarea", "select", "listbox", "datalist", "date-and-time", "choices", "range-color-file", "fieldset", "validation",
  "rating", "controls",
  "progress-and-meter", "toast",
  "dialog", "lightbox", "drawer", "popover-menu", "tooltip",
];

/** Patterns in sidebar order: grouped, in the order the groups are listed. */
export function patternsByGroup() {
  return groups.map((group) => ({
    group,
    items: patterns
      .filter((p) => p.group === group)
      .sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug)),
  }));
}
