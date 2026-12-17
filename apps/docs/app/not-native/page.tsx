import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { Fragment } from "react";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = pageMeta({
  title: "Not native yet",
  description: "What HTML and CSS can't do natively yet, what native does instead, and what to reach for.",
  path: "/not-native/",
});

const gaps = [
  {
    name: "Combobox with filtering",
    why: "datalist suggests values and a customizable select styles its options, but filtering as you type, async results, or forcing a match needs script and the ARIA combobox pattern.",
  },
  {
    name: "Menu with arrow keys",
    why: "The popover menu here uses Tab, which is right for a list of links and buttons. A true role=\"menu\" with arrow keys and type-ahead needs script.",
  },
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
        native only documents what the browser does on its own. These common components still need
        script today, so they aren't part of the library. Use a headless library for
        them, or write the script yourself following the{" "}
        <a href="https://www.w3.org/WAI/ARIA/apg/components/">ARIA Authoring Practices</a>.
      </p>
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
