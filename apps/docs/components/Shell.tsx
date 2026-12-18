import { patternsByGroup } from "@/content/patterns";
import { comparisons } from "@/content/compare";
import { examples } from "@/content/examples";
import { SiteFooter, SiteHeader, type Section } from "@/components/SiteHeader";

const guides = [
  { href: "/getting-started/", label: "Getting started" },
  { href: "/customizing/", label: "Customizing" },
  { href: "/colors/", label: "Colors" },
  { href: "/tokens/", label: "Tokens" },
  { href: "/not-native/", label: "Not native yet" },
];

const sectionOf = (path: string): Section =>
  path.startsWith("/components/") ? "components"
  : path.startsWith("/themes/") ? "themes"
  : "start";

/**
 * The docs' shell: site header, then the sidebar and main column, which scroll on
 * their own. Rendered on the server for each page, so the current link is marked
 * with aria-current without any client JavaScript.
 */
export function Shell({ current, children }: { current: string; children: React.ReactNode }) {
  const mark = (href: string) => (href === current ? "page" : undefined);
  // Components pages list the components; everything else lists the guides and comparisons.
  const section = sectionOf(current);

  return (
    <>
    <SiteHeader section={section} current={current} />
    <div>
      <aside>
        <nav aria-label="Docs">
          {section === "components" ? (
            <>
              <ul>
                <li>
                  <a href="/components/" aria-current={mark("/components/")}>
                    All components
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
        </nav>
      </aside>
      <main id="content" tabIndex={0}>
        {children}
        <SiteFooter />
      </main>
    </div>
    </>
  );
}
