import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { patternsByGroup, patterns } from "@/content/patterns";

export const metadata: Metadata = pageMeta({
  title: "Components",
  description: `${patterns.length} components built from plain HTML elements: forms, dialogs, menus, tables, layout and more. No classes, no JavaScript.`,
  path: "/components/",
});

export default function Components() {
  return (
    <Shell current="/components/">
      <hgroup>
        <h1>Components</h1>
        <p>
          {patterns.length} components, every one a plain HTML element or a few of them together.
          Each page shows the markup, what the browser does for you, and what you still add.
        </p>
      </hgroup>
      {patternsByGroup().map(({ group, items }) => (
        <section key={group} aria-labelledby={`group-${group}`}>
          <h2 id={`group-${group}`}>{group}</h2>
          {/* A plain index: one row each, so the whole set scans at a glance. */}
          <table aria-labelledby={`group-${group}`}>
            <thead>
              <tr>
                <th scope="col">Component</th>
                <th scope="col">Elements</th>
                <th scope="col">What it is</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.slug}>
                  <th scope="row">
                    <a href={`/components/${p.slug}/`}>{p.title}</a>
                  </th>
                  <td>
                    <code>{p.element}</code>
                  </td>
                  <td>{p.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </Shell>
  );
}
