import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { Fragment } from "react";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = pageMeta({
  title: "Not native yet",
  description: "What HTML and CSS can't do natively yet, what native does instead, and what to reach for.",
  path: "/not-native/",
});

const wrapped = [
  {
    name: "Combobox with filtering",
    href: "/components/datalist/#with-script",
    why: "<native-combobox> turns an input list and its datalist into a styled ARIA listbox that matches any part of the text. Async results and forcing a match are still up to you.",
  },
  {
    name: "Menu with arrow keys",
    href: "/components/popover-menu/#with-script",
    why: "<native-menu> turns a popover of links and buttons into an ARIA menu with arrow keys, Home and End, and type-ahead.",
  },
];

const gaps = [
  {
    name: "Tree view",
    why: "Nested details can show a hierarchy, but tree keyboard behavior (arrows to expand and move) needs script.",
  },
  {
    name: "Data grid",
    why: "A table is native, and aria-sort draws the sorted column. Doing the sorting, cell-by-cell arrow navigation and inline editing are not.",
  },
  {
    name: "Date range",
    why: "Two date inputs work. A single picker that selects a range does not exist.",
  },
  {
    name: "Live slider value",
    why: "A range input announces its value to screen readers, but showing the number on screen as it moves (an output) needs a line of script.",
  },
  {
    name: "Toast auto-dismiss",
    why: "Showing and dismissing is native. Hiding on a timer needs script, and is often an accessibility problem anyway.",
  },
];

export default function NotNative() {
  return (
    <Shell current="/not-native/">
      <h1>Not native yet</h1>
      <p>
        native.css only styles what the browser does on its own. These common components still need
        script today, so the stylesheet can&apos;t do them alone. Two are covered by native&apos;s optional
        script wrappers. For the rest, use a headless library, or write the script yourself following the{" "}
        <a href="https://www.w3.org/WAI/ARIA/apg/components/">ARIA Authoring Practices</a>.
      </p>
      <h2>Wrapped by native-elements</h2>
      <p>
        <code>@neonanomaly/native-elements</code> is a separate, optional package of small scripts. Each one
        wraps markup that already works without it, so the page stays usable before the script loads.
      </p>
      <dl>
        {wrapped.map((g) => (
          <Fragment key={g.name}>
            <dt>
              <a href={g.href}>{g.name}</a>
            </dt>
            <dd>{g.why}</dd>
          </Fragment>
        ))}
      </dl>

      <h2>Still needs your own script</h2>
      <dl>
        {gaps.map((g) => (
          <Fragment key={g.name}>
            <dt>{g.name}</dt>
            <dd>{g.why}</dd>
          </Fragment>
        ))}
      </dl>
      <p>
        When the platform catches up, they move into the library. Tabs already did: exclusive
        details lay out as tabs with no script.
      </p>
    </Shell>
  );
}
