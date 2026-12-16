import { patternsByGroup } from "@/content/patterns";
import { comparisons } from "@/content/compare";

const guides = [
  { href: "/", label: "Introduction" },
  { href: "/getting-started/", label: "Getting started" },
  { href: "/customizing/", label: "Customizing" },
  { href: "/colors/", label: "Colors" },
  { href: "/tokens/", label: "Tokens" },
  { href: "/not-native/", label: "Not native yet" },
];

/**
 * Sidebar and main column. Rendered on the server for each page, so the
 * current link is marked with aria-current without any client JavaScript.
 */
export function Shell({ current, children }: { current: string; children: React.ReactNode }) {
  const mark = (href: string) => (href === current ? "page" : undefined);

  return (
    <div>
      <aside>
        <nav aria-label="Docs">
          <h2>Guides</h2>
          <ul>
            {guides.map((g) => (
              <li key={g.href}>
                <a href={g.href} aria-current={mark(g.href)}>
                  {g.label}
                </a>
              </li>
            ))}
          </ul>
          {patternsByGroup().map(({ group, items }) => (
            <div key={group}>
              <h2>{group}</h2>
              <ul>
                {items.map((p) => {
                  const href = `/patterns/${p.slug}/`;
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
        </nav>
      </aside>
      <main id="content" tabIndex={0}>{children}</main>
    </div>
  );
}
