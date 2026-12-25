import { asset } from "@/lib/asset";
import { tabsScript } from "@/lib/tabs-script";
import { copyScript } from "@/lib/copy-script";
import { foldScript } from "@/lib/fold-script";
import { highlightScript } from "@/lib/highlight-script";
import { telemetryEnabled, telemetryScript } from "@/lib/telemetry-script";
import { SearchDialog } from "@/components/SearchDialog";
import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Only for pages with no metadata of their own (the 404 page). The rest use pageMeta().
  title: { default: site.name, template: `%s / ${site.name}` },
  applicationName: site.name,
  keywords: [
    "design system", "HTML", "CSS", "semantic HTML", "accessibility", "a11y",
    "no JavaScript", "classless CSS", "CSS framework", "native HTML elements", "dialog", "popover",
  ],
  authors: [site.author],
  creator: site.author.name,
  icons: {
    icon: { url: "/favicon.svg", type: "image/svg+xml" },
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

/*
 * The color scheme button. The first script applies a saved choice before paint; the second
 * runs the button. Choosing what the system already uses clears the choice, so the site
 * follows the system again.
 */
const KEY = "native-color-scheme";
const restore = `try{var s=localStorage.getItem("${KEY}");if(s==="light"||s==="dark")document.documentElement.style.colorScheme=s}catch(e){}`;
const toggle = `(function(){
  var button = document.getElementById("color-scheme"), root = document.documentElement, system = matchMedia("(prefers-color-scheme: dark)");
  if (!button) return;
  var dark = function(){ return root.style.colorScheme ? root.style.colorScheme === "dark" : system.matches; };
  var name = function(){ button.setAttribute("aria-label", dark() ? "Switch to light mode" : "Switch to dark mode"); };
  button.addEventListener("click", function(){
    var next = dark() ? "light" : "dark", same = (next === "dark") === system.matches;
    root.style.colorScheme = same ? "" : next;
    try { if (same) localStorage.removeItem("${KEY}"); else localStorage.setItem("${KEY}", next); } catch (e) {}
    name();
  });
  system.addEventListener("change", name);
  name();
  button.hidden = false;
})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* The library, loaded as one plain stylesheet: no bundler, no transforms. */}
        <link rel="stylesheet" href={asset("/native.css")} />
        {/* The docs' own page shells: a scrolling marketing page, and the docs' sidebar layout. */}
        <link rel="stylesheet" href={asset("/docs.css")} />
        {/* An add-on: links between docs pages cross-fade. */}
        <link rel="stylesheet" href={asset("/add-ons/page-transitions.css")} />
        <script dangerouslySetInnerHTML={{ __html: restore }} />
      </head>
      <body>
        <a href="#content">Skip to content</a>
        {children}
        <SearchDialog />
        <script dangerouslySetInnerHTML={{ __html: toggle }} />
        {/* Docs only: runs the ARIA tabs demo. The library itself has no JavaScript. */}
        <script dangerouslySetInnerHTML={{ __html: tabsScript }} />
        {/* Docs only: search. The index is loaded when the dialog first opens. */}
        <script type="module" src={asset("/search.js")} />
        {/* Docs only: copy buttons on install snippets. */}
        <script dangerouslySetInnerHTML={{ __html: copyScript }} />
        {/* Docs only: closing a long code block keeps its place on the page. */}
        <script dangerouslySetInnerHTML={{ __html: foldScript }} />
        {/* Docs only: syntax colors via the CSS Custom Highlight API (no spans added). */}
        <script dangerouslySetInnerHTML={{ __html: highlightScript }} />
        {/* Docs only: cookieless analytics, on only when the deploy sets POSTHOG_KEY. */}
        {telemetryEnabled && <script dangerouslySetInnerHTML={{ __html: telemetryScript }} />}
      </body>
    </html>
  );
}
