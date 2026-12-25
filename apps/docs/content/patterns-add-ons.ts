import type { Pattern } from "./patterns";

/** Components in their own optional stylesheets: packages/native/addons/. */
export const addOnPatterns: Pattern[] = [
  {
    slug: "gallery",
    addOn: "gallery",
    group: "Content",
    title: "Gallery",
    element: "aria-roledescription=\"gallery carousel\"",
    summary: "Cards or images on a stage: the one in the middle faces you, and its neighbors turn away.",
    sections: [
      {
        id: "images",
        title: "Images",
        html: `<ul aria-roledescription="gallery carousel" aria-label="Landscapes" tabindex="0">
  <li aria-label="1 of 5">
    <figure>
      <img src="/media/dawn.svg" width="960" height="720" alt="Pink dawn over layered blue ridges">
      <figcaption>Dawn over the ridge</figcaption>
    </figure>
  </li>
  <li aria-label="2 of 5">
    <figure>
      <img src="/media/noon.svg" width="960" height="720" alt="Bright noon sky over green hills">
      <figcaption>Noon on the plateau</figcaption>
    </figure>
  </li>
  <li aria-label="3 of 5">
    <figure>
      <img src="/media/desert.svg" width="960" height="720" alt="A low sun over red desert dunes">
      <figcaption>Red desert</figcaption>
    </figure>
  </li>
  <li aria-label="4 of 5">
    <figure>
      <img src="/media/winter.svg" width="960" height="720" alt="A pale sun over snowy blue mountains">
      <figcaption>Winter light</figcaption>
    </figure>
  </li>
  <li aria-label="5 of 5">
    <figure>
      <img src="/media/moonrise.svg" width="960" height="720" alt="A full moon and stars over dark hills">
      <figcaption>Moonrise</figcaption>
    </figure>
  </li>
</ul>`,
      },
      {
        id: "cards",
        title: "Cards",
        html: `<ul aria-roledescription="gallery carousel" aria-label="Plan a trip" tabindex="0">
  <li aria-label="1 of 4">
    <article>
      <h3>Trail map</h3>
      <p>Forty marked routes, with the steep ones left in.</p>
      <a href="#trail-map">Open the trail map</a>
    </article>
  </li>
  <li aria-label="2 of 4">
    <article>
      <h3>Weather</h3>
      <p>Wind and cloud for the next three mornings.</p>
      <a href="#weather">See the weather</a>
    </article>
  </li>
  <li aria-label="3 of 4">
    <article>
      <h3>Huts</h3>
      <p>Which ones have a stove, and which have a view.</p>
      <a href="#huts">Compare the huts</a>
    </article>
  </li>
  <li aria-label="4 of 4">
    <article>
      <h3>Gear list</h3>
      <p>Everything you need, and two things you don't.</p>
      <a href="#gear">Open the gear list</a>
    </article>
  </li>
</ul>`,
      },
    ],
    free: [
      "It is the carousel, so swiping, snapping, arrows and dots come with it.",
      "The turn follows the scroll position, so it moves exactly as fast as your finger.",
      "With reduced motion on, the items stay flat.",
    ],
    add: [
      "Both words in aria-roledescription: \"carousel\" brings the swiping, \"gallery\" adds the stage. Screen readers announce them.",
      "An aria-label on the list and on each item. The item's label also names its dot.",
      "tabindex=\"0\" on the list, so the keyboard can scroll it where there are no arrows.",
      "alt text for every image.",
    ],
    support: [
      "Without scroll-driven animations, and on right-to-left pages, the neighbors stay flat.",
      "Without scroll buttons and markers, it's a swipeable row.",
    ],
  },
  {
    slug: "lightbox",
    addOn: "lightbox",
    group: "Overlays",
    title: "Lightbox",
    element: "<button> with an <img>",
    summary: "Thumbnails that open a large picture. A button holding only an image is the thumbnail, and a dialog that starts with a figure is the lightbox.",
    html: `<ul>
  <li>
    <button type="button" commandfor="photo-dawn" command="show-modal">
      <img src="/media/dawn.svg" width="960" height="720" alt="Open photo: Dawn over the ridge">
    </button>
  </li>
  <li>
    <button type="button" commandfor="photo-noon" command="show-modal">
      <img src="/media/noon.svg" width="960" height="720" alt="Open photo: Noon on the plateau">
    </button>
  </li>
  <li>
    <button type="button" commandfor="photo-desert" command="show-modal">
      <img src="/media/desert.svg" width="960" height="720" alt="Open photo: Red desert">
    </button>
  </li>
</ul>

<dialog id="photo-dawn" closedby="any" aria-labelledby="photo-dawn-title">
  <figure>
    <img src="/media/dawn.svg" width="960" height="720" alt="Pink dawn over layered blue ridges">
    <figcaption id="photo-dawn-title">Dawn over the ridge</figcaption>
  </figure>
  <form method="dialog">
    <button aria-label="Close"><svg aria-hidden="true" viewBox="0 0 256 256"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg></button>
  </form>
</dialog>
<dialog id="photo-noon" closedby="any" aria-labelledby="photo-noon-title">
  <figure>
    <img src="/media/noon.svg" width="960" height="720" alt="Bright noon sky over green hills">
    <figcaption id="photo-noon-title">Noon on the plateau</figcaption>
  </figure>
  <form method="dialog">
    <button aria-label="Close"><svg aria-hidden="true" viewBox="0 0 256 256"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg></button>
  </form>
</dialog>
<dialog id="photo-desert" closedby="any" aria-labelledby="photo-desert-title">
  <figure>
    <img src="/media/desert.svg" width="960" height="720" alt="A low sun over red desert dunes">
    <figcaption id="photo-desert-title">Red desert</figcaption>
  </figure>
  <form method="dialog">
    <button aria-label="Close"><svg aria-hidden="true" viewBox="0 0 256 256"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg></button>
  </form>
</dialog>`,
    free: [
      "Everything a dialog does: focus moves in and comes back, Escape closes it, and the page behind is inert.",
      "A list of thumbnails becomes a grid.",
    ],
    add: [
      "alt text on the thumbnail that says what the button does, like \"Open photo: Red desert\".",
      "alt text on the large image that says what it shows.",
      "loading=\"lazy\" on large photos, so they load only when opened.",
      "A close button.",
    ],
    support: [
      "In browsers without closedby, a click on the backdrop does nothing. Escape still closes it.",
    ],
  },
  {
    slug: "compare",
    addOn: "compare",
    group: "Content",
    title: "Before and after",
    element: "<figure> with two images and a range",
    summary: "Two images in one frame, with a slider that wipes between them.",
    html: `<figure>
  <img src="/media/valley-day.svg" width="1200" height="640" alt="The valley at noon, green under a clear sky">
  <img src="/media/valley-night.svg" width="1200" height="640" alt="The same valley at night, blue under a full moon">
  <input type="range" aria-label="Show more of the noon picture">
  <figcaption>The same valley at noon and at night.</figcaption>
</figure>`,
    free: [
      "The divider is a real slider: arrow keys, Home and End, touch and screen readers all work.",
      "CSS reads the slider's position from its thumb, with no script.",
    ],
    add: [
      "An aria-label on the slider that says what moving it shows.",
      "alt text on both images. Someone who can't see them needs the difference in words.",
      "Images of the same size. The first is the one on the start side.",
    ],
    support: [
      "The slider shows in Chrome and Edge. Elsewhere it's hidden, and the two images sit side by side.",
    ],
  },
  {
    slug: "rating",
    addOn: "rating",
    group: "Forms",
    title: "Star rating",
    element: "<input type=\"radio\" name=\"rating\">",
    summary: "Radio buttons drawn as stars. Every star up to your choice fills in.",
    html: `<form action="#rated">
  <fieldset>
    <legend>How was the hike?</legend>
    <label><input type="radio" name="rating" value="1"> 1 star</label>
    <label><input type="radio" name="rating" value="2"> 2 stars</label>
    <label><input type="radio" name="rating" value="3"> 3 stars</label>
    <label><input type="radio" name="rating" value="4" checked> 4 stars</label>
    <label><input type="radio" name="rating" value="5"> 5 stars</label>
  </fieldset>
</form>`,
    free: [
      "It is a radio group, so arrow keys move the choice and the form sends the number.",
      "Hovering a star previews the rating.",
      "Screen readers hear \"4 stars\", not five separate symbols.",
    ],
    add: [
      "A name that starts with \"rating\". Add to it when a page has several, like rating-food.",
      "A legend that asks the question.",
      "A label with words on every star, lowest first.",
    ],
    support: [],
  },
  {
    slug: "timeline",
    addOn: "timeline",
    group: "Content",
    title: "Timeline",
    element: "<ol> of <li> with a <time>",
    summary: "Events in order, joined by a line. An ordered list whose items each start with a time.",
    html: `<ol>
  <li>
    <time datetime="06:10">6:10 AM</time>
    <h3>Left the hut</h3>
    <p>Frost on the door, stars still out.</p>
  </li>
  <li>
    <time datetime="09:30">9:30 AM</time>
    <h3>Reached the saddle</h3>
    <p>First sun, second breakfast.</p>
  </li>
  <li aria-current="true">
    <time datetime="12:05">12:05 PM</time>
    <h3>On the summit</h3>
    <p>Clear in every direction.</p>
  </li>
</ol>`,
    free: [
      "The ordered list tells screen readers how many events there are, and their order.",
      "datetime gives software an exact date, however you write it.",
    ],
    add: [
      "A time element first in every item.",
      "aria-current=\"true\" on the item that is happening now, which fills its dot.",
    ],
    support: [],
  },
  {
    slug: "tree",
    addOn: "tree",
    group: "Content",
    title: "Tree",
    element: "<ul> of <details>",
    summary: "Nested lists that fold, like a file browser.",
    html: `<ul>
  <li>
    <details open>
      <summary>app</summary>
      <ul>
        <li>
          <details open>
            <summary>gallery</summary>
            <ul>
              <li>layout.tsx</li>
              <li>page.tsx</li>
            </ul>
          </details>
        </li>
        <li>
          <details>
            <summary>settings</summary>
            <ul>
              <li>page.tsx</li>
            </ul>
          </details>
        </li>
        <li>layout.tsx</li>
      </ul>
    </details>
  </li>
  <li>package.json</li>
</ul>`,
    free: [
      "Each branch is a disclosure: Tab reaches it, Enter or Space opens it, and screen readers say whether it's open.",
      "Find-in-page opens a closed branch that holds a match.",
    ],
    add: [
      "open on the branches that should start open.",
      "For a large tree with arrow-key movement, you need role=\"tree\" and a script. This is a set of nested lists.",
    ],
    support: [],
  },
  {
    slug: "contents",
    addOn: "contents",
    group: "Navigation",
    title: "On this page",
    element: "<nav> of same-page links",
    summary: "Links to a page's sections. A marker follows the section you are reading, with no scroll listener.",
    html: `<div>
  <aside>
    <nav aria-label="Trip notes">
      <ul>
        <li><a href="#notes-route">Route</a></li>
        <li><a href="#notes-weather">Weather</a></li>
        <li><a href="#notes-gear">Gear</a></li>
      </ul>
    </nav>
  </aside>
  <div role="region" aria-label="Notes" tabindex="0">
    <h3 id="notes-route">Route</h3>
    <p>Follow the stream to the bridge, then keep left. The path climbs through pines for an hour before it opens onto the meadow.</p>
    <h3 id="notes-weather">Weather</h3>
    <p>Clear until noon, with cloud from the west after two. Start early and be off the ridge by one.</p>
    <h3 id="notes-gear">Gear</h3>
    <p>Layers, two liters of water, a headlamp and the paper map. Leave the second stove at the hut.</p>
  </div>
</div>`,
    free: [
      "The browser tracks which section is in view and marks its link.",
      "Links scroll smoothly, unless reduced motion is on.",
    ],
    add: [
      "An aria-label on the nav.",
      "An id on every heading you link to.",
      "Put it in an aside to get the rail and its marker. Anywhere else, the links sit in a row.",
    ],
    support: [
      "Without scroll target groups, the links still work and nothing is marked.",
    ],
  },
  {
    slug: "page-transitions",
    addOn: "page-transitions",
    group: "Navigation",
    title: "Page transitions",
    element: "<a href>",
    summary: "Links between pages of your site cross-fade instead of flashing. This site uses it, so follow any link to see it.",
    html: `<head>
  <link rel="stylesheet" href="/native.css">
  <link rel="stylesheet" href="/page-transitions.css">
</head>`,
    live: false,
    free: [
      "The browser takes a picture of the old page and fades it into the new one. Both are ordinary pages.",
      "With reduced motion on, pages change at once.",
    ],
    add: [
      "Load it on every page. Both the page you leave and the page you open need it.",
      "Nothing for single-page apps: it only affects full page loads.",
      "To turn it off on one page, write @view-transition { navigation: none; } in that page's CSS.",
    ],
    support: [
      "Without cross-document view transitions, pages change the way they always have.",
    ],
  },
];
