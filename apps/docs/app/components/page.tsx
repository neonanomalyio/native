import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/site";
import { patternsByGroup, patterns, tagsOf } from "@/content/patterns";

export const metadata: Metadata = pageMeta("/components/", pageSeo.components);

export default function Components() {
  return (
    <Shell
      current="/components/"
      contents={patternsByGroup().map(({ group }) => [`group-${group}`, group])}
    >
      <hgroup>
        <h1>Components</h1>
        <p>
          {patterns.length} components, every one a plain HTML element or a few of them together.
          Each page shows the markup, what the browser does for you, and what you still add.
        </p>
      </hgroup>
      <p>
        The ones marked <small>Add-on</small> are not in <code>native.css</code>. Each is its own small stylesheet, so an
        app loads only the ones it uses.
      </p>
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
                    {tagsOf(p).map((tag) => (
                      <small key={tag}>{tag}</small>
                    ))}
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
