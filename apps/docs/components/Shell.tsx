import { patternsByGroup, tagsOf } from "@/content/patterns";
import { comparisons } from "@/content/compare";
import { examples } from "@/content/examples";
import { guides } from "@/lib/guides";
import { SiteFooter, SiteHeader, type Section } from "@/components/SiteHeader";
import { Breadcrumbs } from "@/components/JsonLd";
import { icon } from "@/lib/asset";

const sectionOf = (path: string): Section =>
  path.startsWith("/components/") ? "components"
  : path.startsWith("/examples/") ? "examples"
  : "docs";

/** The page's place in the site, for search results. Examples and comparisons have no index page to name. */
function trail(path: string): [name: string, path: string][] {
  const [, section, slug] = path.split("/");
  const pattern = patternsByGroup().flatMap((g) => g.items).find((p) => p.slug === slug);
  if (section === "components" && pattern) return [["Components", "/components/"], [pattern.title, path]];
  if (section === "components") return [["Components", path]];
  const example = examples.find((e) => e.slug === slug);
  if (section === "examples" && example) return [[`${example.title} example`, path]];
  const comparison = comparisons.find((c) => c.slug === slug);
  if (section === "compare" && comparison) return [[`native vs ${comparison.name}`, path]];
  return [[guides.find((g) => g.href === path)?.label ?? path, path]];
}

/** One link in "On this page": the heading's id and a label. */
export type ContentsItem = readonly [id: string, label: string];

/**
 * The docs' shell: the site header, then a sidebar that stays put beside the page. On narrow
 * screens the sidebar is a closed <details>; on wide ones docs.css holds it open, with no script. Rendered on the server for each page, so the current link is marked
 * with aria-current without any client JavaScript.
 *
 * `contents` lists the page's sections. It sits in a right column on wide screens, and is a second
 * closed <details> above the page on the rest.
 */
export function Shell({ current, contents, children }: { current: string; contents?: ContentsItem[]; children: React.ReactNode }) {
  const mark = (href: string) => (href === current ? "page" : undefined);
  // Components pages list the components; everything else lists the guides and comparisons.
  const section = sectionOf(current);
  const at = guides.findIndex((g) => g.href === current);
  // The last guide leads on to the components.
  const next = at < 0 ? undefined : (guides[at + 1] ?? { href: "/components/", label: "Components" });

  return (
    <>
      <SiteHeader section={section} current={current} />
      <Breadcrumbs trail={trail(current)} />
      <div>
        <aside>
          <nav aria-label="Docs">
            <details>
              <summary>{section === "components" ? "All components" : "All docs"}</summary>
          {section === "components" ? (
            <>
              <ul>
                <li>
                  <a href="/components/" aria-current={mark("/components/")}>
                    Overview
                  </a>
                </li>
              </ul>
            {patternsByGroup().map(({ group, items }) => (
              <div key={group}>
                <h2>{group}</h2>
                <ul>
                  {items.map((p) => {
                    const href = `/components/${p.slug}/`;
                    return (
                      <li key={p.slug}>
                        <a href={href} aria-current={mark(href)}>
                          {p.title}
                        </a>
                        {tagsOf(p).map((tag) => (
                          <small key={tag}>{tag}</small>
                        ))}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            </>
          ) : (
            <>
            <h2>Documentation</h2>
            <ul>
              {guides.map((g) => (
                <li key={g.href}>
                  <a href={g.href} aria-current={mark(g.href)}>
                    {g.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/llms.txt">llms.txt</a>
              </li>
            </ul>
            <h2>Examples</h2>
            <ul>
              {examples.map((e) => {
                const href = `/examples/${e.slug}/`;
                return (
                  <li key={e.slug}>
                    <a href={href} aria-current={mark(href)}>
                      {e.title}
                    </a>
                  </li>
                );
              })}
            </ul>
            <h2>Compare</h2>
            <ul>
              {comparisons.map((c) => {
                const href = `/compare/${c.slug}/`;
                return (
                  <li key={c.slug}>
                    <a href={href} aria-current={mark(href)}>
                      vs {c.name}
                    </a>
                  </li>
                );
              })}
            </ul>
            </>
          )}
            </details>
          </nav>
        </aside>
        {contents && (
          <aside>
            <nav aria-label="On this page">
              <details>
                <summary>On this page</summary>
                <h2>On this page</h2>
                <ul>
                  {contents.map(([id, label]) => (
                    <li key={id}>
                      <a href={`#${id}`}>{label}</a>
                    </li>
                  ))}
                </ul>
              </details>
            </nav>
          </aside>
        )}
        <main id="content" tabIndex={-1}>
          {children}
          {next && (
            <nav aria-label="Next">
              <a href={next.href}>
                Next: {next.label}
                <svg aria-hidden="true">
                  <use href={icon("arrow-right")} />
                </svg>
              </a>
            </nav>
          )}
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
