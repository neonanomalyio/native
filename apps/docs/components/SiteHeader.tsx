import { Mark } from "@/components/Mark";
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

const footerLinks = [
  { href: "/getting-started/", label: "Docs" },
  { href: "/components/", label: "Components" },
  { href: "/themes/", label: "Themes" },
  { href: "/llms.txt", label: "llms.txt" },
  { href: site.github, label: "GitHub" },
];

/**
 * The site footer, always in dark mode: a sign-off with the call to action, the links and
 * attribution, then the wordmark over the ▒ checkerboard (drawn in docs.css) and a closing tag.
 */
export function SiteFooter() {
  return (
    <footer>
      <div>
        <h2>View source. That’s the design system.</h2>
        <a href="/getting-started/">Get started</a>
      </div>
      <nav aria-label="Footer">
        <ul>
          {footerLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <p>
        MIT · made by{" "}
        <a href="https://neonanomaly.io" aria-label="N/A, Neon Anomaly">
          <abbr title="Neon Anomaly">N/A</abbr>
        </a>{" "}
        · icons by <a href="https://phosphoricons.com">Phosphor</a>
      </p>
      <a href="/">native</a>
      <p aria-hidden="true">&lt;/html&gt;</p>
    </footer>
  );
}
