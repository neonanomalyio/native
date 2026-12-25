import { Mark } from "@/components/Mark";
import { formatStars, getStars } from "@/lib/github";
import { icon } from "@/lib/asset";
import { site } from "@/lib/site";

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
 * The home page adds the x-ray switch. The switch and the buttons need a script, so they
 * ship hidden and their script shows them, before React loads. suppressHydrationWarning
 * says that change is expected, here and on every copy button.
 */
export async function SiteHeader({ section, current, xray = false }: { section?: Section; current?: string; xray?: boolean }) {
  const stars = await getStars();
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
        {xray && (
          <label hidden suppressHydrationWarning>
            <input id="xray" type="checkbox" role="switch" defaultChecked /> X-ray
          </label>
        )}
        {/* Opens the search dialog in the layout. Ships hidden; /search.js shows it. docs.css shows
            the shortcut as a key, or the icon where there is likely no keyboard. */}
        <button type="button" {...openSearch} aria-label="Search ⌘K" title="Search" hidden suppressHydrationWarning>
          <kbd aria-hidden="true" suppressHydrationWarning>
            ⌘K
          </kbd>
          <svg aria-hidden="true">
            <use href={icon("magnifying-glass")} />
          </svg>
        </button>
        <a href={site.github} aria-label={stars === null ? "GitHub" : `GitHub, ${stars} ${stars === 1 ? "star" : "stars"}`}>
          <svg aria-hidden="true">
            <use href={icon("github-logo")} />
          </svg>
          {stars !== null && formatStars(stars)}
        </a>
        {/* Named and shown by the script in the layout. docs.css paints the moon in light mode and the sun in dark. */}
        <button id="color-scheme" type="button" aria-label="Color scheme" hidden suppressHydrationWarning>
          <svg aria-hidden="true">
            <use href={icon("moon")} />
            <use href={icon("sun")} />
          </svg>
        </button>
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
  { href: site.npm, label: "npm" },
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
