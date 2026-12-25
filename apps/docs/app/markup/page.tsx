import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { getPattern } from "@/content/patterns";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta("/markup/", pageSeo.markup);

/* [what you want, what you write, the component page that shows it, a note] */
type Row = [want: string, write: string, slug: string, note?: string];

const groups: { id: string; title: string; intro: string; rows: Row[] }[] = [
  {
    id: "looks",
    title: "Looks",
    intro: "There are no variants to pick. An element looks like what it is.",
    rows: [
      ["Primary button", "<button>Save</button>", "buttons", "The first submit button in a form."],
      ["Secondary button", '<button type="button">', "buttons"],
      ["Danger button", '<dialog role="alertdialog">', "dialog", "The submit button inside it turns red."],
      ["Icon button", '<button aria-label="Close">', "buttons", "With one aria-hidden child, the icon."],
      ["Menu button", 'command="toggle-popover"', "popover-menu", "Adds the caret, which turns when the menu opens. popovertarget and aria-haspopup do too."],
      ["Switch", '<input type="checkbox" role="switch">', "choices"],
      ["Stepper", '<ol> with aria-current="step"', "steps", "On the current item."],
      ["Carousel", '<ul aria-roledescription="carousel">', "carousel"],
    ],
  },
  {
    id: "states",
    title: "States",
    intro: "State lives in the attribute that already tells assistive tech about it, so the two can't disagree.",
    rows: [
      ["Required field", "required", "text-fields", "Or aria-required. Adds the marker to the label."],
      ["Invalid field", 'aria-invalid="true"', "validation", "From your server. The browser's own :user-invalid needs nothing."],
      ["Error message", '<small role="alert">', "validation", "After the field. It shows while the field is invalid."],
      ["Error summary", '<div role="group" tabindex="-1">', "error-summary", "At the top of the form, with a link to each field."],
      ["Disabled", "disabled", "buttons", 'Or aria-disabled="true", which keeps it focusable.'],
      ["Pressed", 'aria-pressed="true"', "buttons"],
      ["Current page", 'aria-current="page"', "breadcrumbs"],
      ["Sorted column", 'aria-sort="ascending"', "table"],
      ["Loading", 'aria-busy="true"', "buttons", "On any element."],
      ["Empty", "<section> with a heading", "empty-state", "In place of the table or list."],
    ],
  },
  {
    id: "layouts",
    title: "Layouts",
    intro: "Layouts follow from the structure you already write.",
    rows: [
      ["Stack", "<form> or <figure>", "stack", "A column with one even gap."],
      ["Cluster", "<div> of buttons", "cluster", "A row that wraps. A footer or form of only buttons works too."],
      ["Spread", "<header> with a <nav> or <menu>", "spread", "One thing at each end."],
      ["Sidebar", "<aside> and one sibling after it", "sidebar", "Side by side, or stacked when narrow."],
      ["Grid of cards", "<ul> of <article> or <figure>", "grid", "One in each list item."],
      ["Drawer", "<dialog> inside a <nav> or <header>", "drawer"],
    ],
  },
];

export default function Markup() {
  return (
    <Shell
      current="/markup/"
      contents={[...groups.map((g) => [g.id, g.title] as const), ["data-layout", "The one extra attribute"]]}
    >
      <hgroup>
        <h1>Markup</h1>
        <p>
          What to write for each look. native styles what an element is or says, so the accessible
          version and the good-looking version are the same HTML.
        </p>
      </hgroup>

      {groups.map((g) => (
        <section key={g.id} aria-labelledby={g.id}>
          <h2 id={g.id}>{g.title}</h2>
          <p>{g.intro}</p>
          <table aria-labelledby={g.id}>
            <thead>
              <tr>
                <th scope="col">You want</th>
                <th scope="col">You write</th>
              </tr>
            </thead>
            <tbody>
              {g.rows.map(([want, write, slug, note]) => {
                if (!getPattern(slug)) throw new Error(`No component page called ${slug}`);
                return (
                  <tr key={want}>
                    <th scope="row">
                      <a href={`/components/${slug}/`}>{want}</a>
                    </th>
                    <td>
                      <code>{write}</code>
                      {note && (
                        <>
                          <br />
                          <small>{note}</small>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      ))}

      <section aria-labelledby="data-layout">
        <h2 id="data-layout">The one extra attribute</h2>
        <p>
          HTML can&apos;t say &ldquo;show these as tabs&rdquo;, so <a href="/components/tabs/">tabs</a> need{" "}
          <code>data-layout=&quot;tabs&quot;</code> around a group of details elements.
        </p>
        <p>
          The same attribute takes <code>stack</code>, <code>cluster</code>, <code>spread</code>,{" "}
          <code>sidebar</code> or <code>grid</code>, for when your structure doesn&apos;t already give you
          that layout. It has no other settings.
        </p>
      </section>
    </Shell>
  );
}
