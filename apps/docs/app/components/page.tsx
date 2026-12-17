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
          <ul>
            {items.map((p) => (
              <li key={p.slug}>
                <article>
                  <h3>
                    <a href={`/components/${p.slug}/`}>{p.title}</a>
                  </h3>
                  <p>{p.summary}</p>
                </article>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Shell>
  );
}
