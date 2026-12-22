import { Mark } from "@/components/Mark";
import { comparisons } from "@/content/compare";
import { formatStars, getStars } from "@/lib/github";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Home", section: "home" },
  { href: "/getting-started/", label: "Docs", section: "start" },
  { href: "/components/", label: "Components", section: "components" },
  { href: "/themes/", label: "Themes", section: "themes" },
] as const;

export type Section = (typeof links)[number]["section"] | "compare";

/**
 * The site header. Each page renders it with its section, so the current link is
 * marked on the server: aria-current="page" on the page itself, "true" inside its section.
 */
export async function SiteHeader({ section, current }: { section: Section; current: string }) {
  const stars = await getStars();
  return (
    <header>
      <a href="/">
        <Mark />
        native
      </a>
      <nav aria-label="Site">
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} aria-current={l.href === current ? "page" : l.section === section ? "true" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={site.github} aria-label={stars === null ? "GitHub" : `GitHub, ${stars} stars`}>
              <svg aria-hidden="true">
                <use href="/icons.svg#github-logo" />
              </svg>
              {stars !== null && <span aria-hidden="true">{formatStars(stars)}</span>}
            </a>
          </li>
        </ul>
      </nav>
      <select name="color-scheme" aria-label="Color scheme" defaultValue="system" suppressHydrationWarning>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </header>
  );
}

const footerGroups = [
  {
    title: "native",
    links: [
      ...links.map((l) => ({ href: l.href, label: l.label })),
      { href: "https://github.com/neonanomalyio/native", label: "GitHub" },
    ],
  },
  {
    title: "Guides",
    links: [
      { href: "/customizing/", label: "Customizing" },
      { href: "/colors/", label: "Colors" },
      { href: "/tokens/", label: "Tokens" },
      { href: "/llms.txt", label: "llms.txt" },
    ],
  },
  {
    title: "Compare",
    links: comparisons.map((c) => ({ href: `/compare/${c.slug}/`, label: `native vs ${c.name}` })),
  },
];

/** The site footer: logo and attribution, then the secondary nav. */
export function SiteFooter() {
  return (
    <footer>
      <div>
        <a href="/">
          <Mark />
          native
        </a>
        <p>HTML, finished.</p>
        <p>
          MIT. Made by{" "}
          <a href="https://neonanomaly.io" aria-label="N/A, Neon Anomaly">
            <abbr title="Neon Anomaly">N/A</abbr>
          </a>
          .
        </p>
        <p>
          Icons by <a href="https://phosphoricons.com">Phosphor</a>.
        </p>
      </div>
      <nav aria-label="Footer">
        {footerGroups.map((g) => (
          <section key={g.title} aria-labelledby={`footer-${g.title.toLowerCase()}`}>
            <h2 id={`footer-${g.title.toLowerCase()}`}>{g.title}</h2>
            <ul>
              {g.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </footer>
  );
}
