import type { Pattern } from "./patterns";

const placeholder =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20640%20360'%3E%3Crect%20width='640'%20height='360'%20fill='%23777'/%3E%3Cpath%20d='M0%20360%20L220%20150%20L360%20280%20L470%20190%20L640%20360Z'%20fill='%23999'/%3E%3Ccircle%20cx='500'%20cy='90'%20r='40'%20fill='%23bbb'/%3E%3C/svg%3E";

export const morePatterns: Pattern[] = [
  {
    slug: "description-list",
    group: "Content",
    title: "Description list",
    element: "<dl>",
    summary: "Terms and their details, like settings, specs or metadata.",
    html: `<dl>
  <dt>Version</dt>
  <dd>0.1.0</dd>
  <dt>License</dt>
  <dd>MIT</dd>
  <dt>Size</dt>
  <dd>About 17 KB minified</dd>
  <dt>Dependencies</dt>
  <dd>None</dd>
</dl>`,
    free: [
      "Screen readers announce it as a list and pair each term with its details.",
      "A term can have several dd elements, and they line up under it.",
    ],
    add: ["Use it for real term and detail pairs, not as a layout shortcut."],
    support: [],
  },
  {
    slug: "media",
    group: "Content",
    title: "Images and media",
    element: "<figure>, <img>, <video>",
    summary: "Images and video with captions, using the browser's own controls.",
    html: `<figure>
  <img src="${placeholder}" width="640" height="360" loading="lazy"
    alt="A gray placeholder landscape with hills and a pale sun">
  <figcaption>An image with a caption.</figcaption>
</figure>`,
    free: [
      "loading=\"lazy\" defers offscreen images. width and height reserve space so the page doesn't jump.",
      "srcset and picture let the browser pick the right size and format.",
      "video and audio with controls get keyboard support, a captions menu, fullscreen and picture-in-picture.",
    ],
    add: [
      "alt text that says what the image shows, or alt=\"\" if it's decoration.",
      "Captions for video: a track element with kind=\"captions\".",
      "Don't autoplay with sound.",
    ],
    support: [],
  },
  {
    slug: "audio",
    group: "Content",
    title: "Audio",
    element: "<audio controls>",
    summary: "A sound clip with the browser's own player, a caption and a transcript.",
    html: `<figure>
  <figcaption>Three rising tones (3 seconds)</figcaption>
  <audio controls preload="metadata" src="/media/tone.wav">
    <a href="/media/tone.wav" download>Download the audio (WAV)</a>
  </audio>
  <details>
    <summary>Transcript</summary>
    <p>No speech. Three tones play, one second each, rising in pitch: A, C sharp, E.</p>
  </details>
</figure>`,
    free: [
      "controls gives a keyboard-accessible player: play and pause, seek, volume and playback speed, each with a name screen readers announce.",
      "The player follows the page's color scheme.",
      "preload=\"metadata\" loads only the duration, not the whole file, until someone presses play.",
      "The link inside audio only shows in browsers that can't play it.",
    ],
    add: [
      "A transcript for anything with speech or meaningful sound (WCAG 1.2.1). A details below the player keeps it one click away.",
      "A caption that says what it is and how long it runs.",
      "Never autoplay. If you must, start muted and keep the controls.",
      "Several formats with source elements if you can't rely on one codec.",
    ],
    support: ["The player's look differs by browser and can't be styled, beyond its width and color scheme."],
  },
  {
    slug: "card",
    group: "Content",
    title: "Card",
    element: "<article>",
    summary: "A list of articles becomes a grid of cards.",
    html: `<ul>
  <li>
    <article>
      <h3>Dialog</h3>
      <p>Modal dialogs with no JavaScript.</p>
      <a href="#dialog-card" aria-label="Read more about dialog">Read more</a>
    </article>
  </li>
  <li>
    <article>
      <h3>Popover</h3>
      <p>Menus that close when you click away.</p>
      <a href="#popover-card" aria-label="Read more about popover">Read more</a>
    </article>
  </li>
  <li>
    <article>
      <h3>Details</h3>
      <p>Accordions that open with find-in-page.</p>
      <a href="#details-card" aria-label="Read more about details">Read more</a>
    </article>
  </li>
</ul>`,
    free: [
      "article marks a self-contained piece of content, and its heading names it.",
      "The list tells screen readers how many cards there are.",
    ],
    add: [
      "A heading in each card.",
      "Link text that makes sense alone. Three \"Read more\" links are ambiguous, so name the topic, visibly or with aria-label.",
      "Don't wrap a whole card in one link if it has other links inside.",
    ],
    support: [],
  },
  {
    slug: "carousel",
    group: "Content",
    title: "Carousel",
    element: "aria-roledescription=\"carousel\"",
    summary: "A swipeable row. Where supported, the browser adds buttons and dots with no script.",
    html: `<ul aria-roledescription="carousel" aria-label="Highlights" tabindex="0">
  <li aria-label="1 of 4"><h3>Platform first</h3><p>Use the element the browser already has.</p></li>
  <li aria-label="2 of 4"><h3>Honest accessibility</h3><p>Say what's handled and what isn't.</p></li>
  <li aria-label="3 of 4"><h3>Progressive</h3><p>New features layer on with @supports.</p></li>
  <li aria-label="4 of 4"><h3>Yours to override</h3><p>Layers and custom properties.</p></li>
</ul>`,
    free: [
      "Scroll snapping, touch swipe, trackpad and Shift-scroll everywhere.",
      "Where supported, ::scroll-button adds Previous and Next buttons and ::scroll-marker adds one dot per item. They're focusable and named, and the current dot is marked.",
    ],
    add: [
      "aria-roledescription=\"carousel\" on the list, so screen readers announce it as a carousel. native lays it out from that.",
      "An aria-label on the list and on each item. The item's label also names its dot.",
      "tabindex=\"0\" on the list so keyboard users can scroll it where scroll buttons aren't supported.",
      "Never auto-advance. If you must, add a pause button.",
    ],
    support: [
      "Without scroll buttons and markers (Firefox and Safari for now), the carousel is a plain swipeable row, which still works.",
    ],
  },
  {
    slug: "breadcrumbs",
    group: "Navigation",
    title: "Breadcrumbs",
    element: "<nav> with an <ol>",
    summary: "Where this page sits in the site, with a link to each level above it.",
    sections: [
      {
        id: "breadcrumb",
        title: "Default",
        html: `<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="#home">Home</a></li>
    <li><a href="#patterns">Patterns</a></li>
    <li><a href="#navigation" aria-current="page">Navigation</a></li>
  </ol>
</nav>`,
      },
      {
        id: "dividers",
        title: "Change the divider",
        intro: `<p>The divider is drawn before every item but the first. To use text instead of the arrow, set <code>content</code> and turn off the icon. The empty string after the slash keeps screen readers from reading it.</p>
<pre tabindex="0"><code>nav[aria-label^="Breadcrumb"] li + li::before {
  content: "/" / "";
  inline-size: auto;
  block-size: auto;
  background: none;
  mask: none;
  color: var(--muted);
}</code></pre>
<p>To use your own icon, change only the image. Its shape is filled with the divider's color, so a plain one-color SVG works best.</p>
<pre tabindex="0"><code>nav[aria-label^="Breadcrumb"] li + li::before {
  mask-image: url("/divider.svg");
}</code></pre>
<p>Put these in your own stylesheet, outside any <code>@layer</code>, so they win over native. They match any label that starts with "Breadcrumb", so change the selector if yours says something else. With the slash, it looks like this:</p>`,
        html: `<nav aria-label="Breadcrumbs with slashes">
  <ol>
    <li><a href="#home">Home</a></li>
    <li><a href="#patterns">Patterns</a></li>
    <li><a href="#navigation" aria-current="page">Navigation</a></li>
  </ol>
</nav>`,
      },
    ],
    free: [
      "nav is a landmark that screen reader users can jump to.",
      "An ordered list says how many levels there are, and in what order.",
      "aria-current=\"page\" announces the current page.",
      "The arrows between the links are CSS and aren't read aloud. They flip in right-to-left pages.",
    ],
    add: ["An aria-label on the nav, so it isn't confused with the page's other navs."],
    support: [],
  },
  {
    slug: "pagination",
    group: "Navigation",
    title: "Pagination",
    element: "<nav> with a <ul>",
    summary: "Links to the pages of a long list, with the current one marked.",
    html: `<nav aria-label="Pagination">
  <ul>
    <li><a href="#page-1" rel="prev">Previous</a></li>
    <li><a href="#page-1">1</a></li>
    <li><a href="#page-2" aria-current="page">2</a></li>
    <li><a href="#page-3">3</a></li>
    <li><a href="#page-3" rel="next">Next</a></li>
  </ul>
</nav>`,
    free: [
      "nav is a landmark that screen reader users can jump to.",
      "The list announces how many links it has.",
      "aria-current=\"page\" announces the current page.",
    ],
    add: [
      "An aria-label on the nav, so it isn't confused with the page's other navs.",
      "On the first page leave out Previous, and on the last page leave out Next.",
    ],
    support: [],
  },
  {
    slug: "search",
    group: "Navigation",
    title: "Search",
    element: "<search>",
    summary: "A search form wrapped in the search landmark.",
    html: `<search>
  <form action="#search">
    <div>
      <label for="site-q">Search the docs</label>
      <input id="site-q" name="q" type="search" enterkeyhint="search">
    </div>
    <button type="submit">Search</button>
  </form>
</search>`,
    free: [
      "search is a landmark, so people can jump straight to it.",
      "type=\"search\" gives a clear button in some browsers and a Search key on phones.",
    ],
    add: ["A label, even if you hide it visually."],
    support: ["Older browsers treat search as a plain div."],
  },
  {
    slug: "drawer",
    group: "Overlays",
    title: "Drawer",
    element: "<nav> or <header> > <dialog>",
    summary:
      "A modal dialog that belongs to a nav or a header slides in from the side. No attribute: where the dialog sits says what it is.",
    html: `<nav aria-label="Main">
  <button type="button" commandfor="site-menu" command="show-modal">Menu</button>
  <dialog id="site-menu" closedby="any" aria-labelledby="site-menu-title">
    <h2 id="site-menu-title">Menu</h2>
    <ul>
      <li><a href="#drawer" aria-current="page">Home</a></li>
      <li><a href="#drawer">Pricing</a></li>
      <li><a href="#drawer">Docs</a></li>
    </ul>
    <footer>
      <button type="button" commandfor="site-menu" command="close">Close</button>
    </footer>
  </dialog>
</nav>`,
    free: [
      "Everything a modal dialog gets: inert background that doesn't scroll, Escape, focus moving in and back out.",
      "closedby=\"any\" closes it when you click the backdrop.",
      "Inside a nav, the menu's links are still part of the navigation landmark.",
    ],
    add: [
      "The same as a dialog: a name, a deliberate first focus, and a visible way to close.",
      "Put it in a header for page tools, like filters. A dialog anywhere else stays a centered dialog.",
    ],
    support: ["Same as the dialog pattern. Without @starting-style, the drawer appears without sliding in."],
  },
  {
    slug: "tooltip",
    group: "Overlays",
    title: "Tooltip",
    element: "popover=\"hint\"",
    summary: "A short hint that appears on hover or focus, with no script.",
    html: `<button type="button" interestfor="save-tip" aria-describedby="save-tip">Save</button>
<button type="button" interestfor="share-tip" aria-describedby="share-tip">Share</button>
<div id="save-tip" popover="hint">Saves a copy to your drafts.</div>
<div id="share-tip" popover="hint">Anyone with the link can view.</div>`,
    free: [
      "interestfor opens the hint on hover, keyboard focus, or a long press on touch, and closes it when interest moves away.",
      "Hint popovers don't close other open popovers, like menus.",
      "Once one tooltip is open, the next one shows without a wait.",
    ],
    add: [
      "aria-describedby pointing at the hint, so its text is read in every browser.",
      "Only extra information. Anything people need must be visible without hovering.",
    ],
    support: [
      "Without interestfor (Firefox and Safari for now), the button still works and its description is still read, but nothing appears on hover.",
      "Flipping below the button when there is no room above uses anchored container queries (Chrome and Edge only). Elsewhere the tooltip always opens above.",
    ],
  },
  {
    slug: "toast",
    group: "Feedback",
    title: "Toast",
    element: "popover=\"manual\" role=\"status\"",
    summary: "A status message in the corner that stays until it's dismissed.",
    html: `<button type="button" commandfor="saved-toast" command="show-popover">Save</button>

<div id="saved-toast" popover="manual" role="status">
  <span>Changes saved.</span>
  <button type="button" commandfor="saved-toast" command="hide-popover"
    aria-label="Dismiss"><svg aria-hidden="true"><use href="/icons.svg#x"/></svg></button>
</div>`,
    free: [
      "A manual popover sits in the top layer and doesn't close when you click elsewhere.",
      "role=\"status\" makes it a polite live region.",
      "Invoker commands open and close it with no script.",
    ],
    add: [
      "Live regions are announced most reliably when their text changes while they're already on the page. If you show the same toast repeatedly, update its text from script.",
      "Auto-hiding needs a script and can give people too little time to read. Prefer a dismiss button.",
      "role=\"alert\" only for urgent errors.",
    ],
    support: [],
  },
  {
    slug: "error-summary",
    group: "Forms",
    title: "Error summary",
    element: "role=\"group\"",
    summary: "A list of what went wrong at the top of a form, with a link to each field.",
    sections: [
      {
        id: "list-the-errors",
        title: "List the errors",
        intro: "<p>Use it when the server sends a form back with errors, above all when the form is longer than the screen. Follow a link and the cursor lands in that field.</p>",
        html: `<form action="#error-summary" novalidate>
  <div role="group" aria-labelledby="signup-errors" tabindex="-1">
    <p id="signup-errors" role="alert">There are 2 problems with the form.</p>
    <ul>
      <li><a href="#signup-email">Enter an email address like name@example.com.</a></li>
      <li><a href="#signup-terms">Accept the terms to continue.</a></li>
    </ul>
  </div>
  <div>
    <label for="signup-email">Work email</label>
    <input id="signup-email" name="email" type="email" required autocomplete="email"
      value="alex@" aria-invalid="true" aria-describedby="signup-email-error">
    <small id="signup-email-error" role="alert">Enter an email address like name@example.com.</small>
  </div>
  <div>
    <label><input id="signup-terms" name="terms" type="checkbox" required
      aria-invalid="true" aria-describedby="signup-terms-error"> I accept the terms</label>
    <small id="signup-terms-error" role="alert">Accept the terms to continue.</small>
  </div>
  <button>Create account</button>
</form>`,
      },
      {
        id: "move-focus-to-it",
        title: "Move focus to it",
        intro: "<p>Focus should land on the summary, so people hear that something went wrong and the links are one Tab away. When the server renders the page, <code>autofocus</code> does that. When a script adds the summary, call <code>focus()</code> on it.</p>",
        html: `<!-- The server rendered the page again -->
<div role="group" aria-labelledby="signup-errors" tabindex="-1" autofocus>…</div>

<!-- A script added the summary -->
<script>
  document.querySelector('[aria-labelledby="signup-errors"]').focus();
</script>`,
        live: false,
      },
    ],
    free: [
      "A link to a field's id scrolls to the field and moves focus into it, with no script. native leaves room above the field so its label stays in view.",
      "role=\"group\" with aria-labelledby gives the summary a name, so screen readers say how many problems there are when focus lands on it.",
      "autofocus works on any element that can take focus, not only on fields. tabindex=\"-1\" lets the summary take focus without adding a tab stop.",
    ],
    add: [
      "One link per error, in the same order as the fields, pointing at the field's id. For a group of radios, point at the first one.",
      "The same words in the summary and next to the field, saying how to fix it.",
      "aria-invalid=\"true\" and a message on each field too. The summary doesn't replace them.",
      "The problem at the start of the page's title, like \"Fix the form: Create your account\". It's the first thing a screen reader says after a page load.",
      "Nothing for forms the browser checks: it stops the submit and focuses the first invalid field itself. The summary is for errors your server or your own script finds.",
    ],
    support: [
      "Browsers from before spring 2023 may ignore autofocus on a div, so focus starts at the top of the page. The summary and its links still work.",
    ],
  },
  {
    slug: "empty-state",
    group: "Feedback",
    title: "Empty state",
    element: "<section>",
    summary: "What to show in place of a table or list that has nothing in it.",
    sections: [
      {
        id: "nothing-yet",
        title: "Nothing yet",
        intro: "<p>Leave the table out and say what will appear here, then offer the action that adds the first one.</p>",
        html: `<section aria-labelledby="no-projects">
  <h3 id="no-projects">No projects yet</h3>
  <p>Projects you create show up here, with their address and last deploy.</p>
  <button type="button">Create a project</button>
</section>`,
      },
      {
        id: "no-results",
        title: "No results",
        intro: "<p>Keep the search and what was typed, repeat it in the heading, and give a way back to the full list.</p>",
        html: `<search>
  <form action="#no-results">
    <div>
      <label for="invoice-q">Search invoices</label>
      <input id="invoice-q" name="q" type="search" value="acme">
    </div>
    <button>Search</button>
  </form>
</search>

<section aria-labelledby="no-invoices">
  <h3 id="no-invoices">No invoices match “acme”</h3>
  <p>Check the spelling, or search by invoice number. <a href="#all-invoices">Show all invoices</a></p>
</section>`,
      },
    ],
    free: [
      "The heading lets screen reader users find the message where they expected the table.",
      "With no table on the page, nobody has to step through column headers that have no rows.",
    ],
    add: [
      "A heading at the level the table's own heading would have.",
      "Different words for the two cases. \"No projects yet\" is wrong when a filter is hiding them.",
      "One next step: create the first item, or clear the search.",
      "If a script updates the results in place, a role=\"status\" element that is on the page from the start, with the result count as its text. Then \"No results\" is announced too.",
      "A separate message when loading failed. An error isn't an empty list.",
    ],
    support: [],
  },
];
