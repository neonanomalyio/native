import { Mark } from "@/components/Mark";
import { site } from "@/lib/site";
import { version } from "../../../packages/native/package.json";

const links = [
  { href: "/getting-started/", label: "Docs", section: "docs" },
  { href: "/components/", label: "Components", section: "components" },
  { href: "/examples/react/", label: "Examples", section: "examples" },
  { href: "/themes/", label: "Themes", section: "themes" },
] as const;

// Invoker attributes, spread because React's types don't have them yet.
const openSearch = { commandfor: "site-search", command: "show-modal" };

export type Section = (typeof links)[number]["section"];

/**
 * The site header, the same on every page. The current link is marked on the server:
 * aria-current="page" on the page itself, "true" anywhere inside its section.
 *
 * The home page has the x-ray switch where other pages have the color scheme. The switch
 * ships hidden and /xray.js shows it, so it never appears without its script.
 */
export function SiteHeader({ section, current, xray = false }: { section?: Section; current?: string; xray?: boolean }) {
  return (
    <header>
      <a href="/" aria-current={current === "/" ? "page" : undefined}>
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
        </ul>
      </nav>
      <div>
        {/* Opens the search dialog in the layout. Ships hidden; /search.js shows it. */}
        <button type="button" {...openSearch} aria-keyshortcuts="Meta+K Control+K" hidden>
          <svg aria-hidden="true">
            <use href="/icons.svg#magnifying-glass" />
          </svg>
          Search <kbd aria-hidden="true" suppressHydrationWarning>⌘K</kbd>
        </button>
        {xray ? (
          <label hidden>
            <input id="xray" type="checkbox" role="switch" defaultChecked /> X-ray
          </label>
        ) : (
          <select name="color-scheme" aria-label="Color scheme" defaultValue="system" suppressHydrationWarning>
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        )}
        <a href={site.github}>
          <svg aria-hidden="true">
            <use href="/icons.svg#github-logo" />
          </svg>
          GitHub
        </a>
        <small>v{version}</small>
      </div>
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
