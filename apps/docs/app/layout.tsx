import { tabsScript } from "@/lib/tabs-script";
import { copyScript } from "@/lib/copy-script";
import { highlightScript } from "@/lib/highlight-script";
import { telemetryEnabled, telemetryScript } from "@/lib/telemetry-script";
import { SearchDialog } from "@/components/SearchDialog";
import type { Metadata, Viewport } from "next";
import { pageMeta, site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMeta({ path: "/" }),
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s · ${site.name}` },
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
 * The color scheme switch is pure CSS (select[name="color-scheme"] in the library).
 * These two inline scripts only remember the choice between visits:
 * the first applies it before paint, the second syncs the select and saves changes.
 */
const KEY = "native-color-scheme";
const restore = `try{var s=localStorage.getItem("${KEY}");if(s==="light"||s==="dark")document.documentElement.style.colorScheme=s}catch(e){}`;
const remember = `(function(){var el=document.querySelector('select[name="color-scheme"]'),root=document.documentElement;if(!el)return;try{var s=localStorage.getItem("${KEY}");if(s)el.value=s}catch(e){}el.addEventListener("change",function(){try{localStorage.setItem("${KEY}",el.value)}catch(e){}root.style.colorScheme=el.value==="system"?"":el.value})})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* The library, loaded as one plain stylesheet: no bundler, no transforms. */}
        <link rel="stylesheet" href="/native.css" />
        {/* The docs' own page shells: a scrolling marketing page, and the docs' sidebar layout. */}
        <link rel="stylesheet" href="/docs.css" />
        <script dangerouslySetInnerHTML={{ __html: restore }} />
      </head>
      <body>
        <a href="#content">Skip to content</a>
        {children}
        <SearchDialog />
        <script dangerouslySetInnerHTML={{ __html: remember }} />
        {/* Docs only: runs the ARIA tabs demo. The library itself has no JavaScript. */}
        <script dangerouslySetInnerHTML={{ __html: tabsScript }} />
        {/* The script wrappers (@neonanomaly/native-elements), for the combobox and menu demos. */}
        <script type="module" src="/elements/index.js" />
        {/* Docs only: search. The index is loaded when the dialog first opens. */}
        <script type="module" src="/search.js" />
        {/* Docs only: copy buttons on install snippets. */}
        <script dangerouslySetInnerHTML={{ __html: copyScript }} />
        {/* Docs only: syntax colors via the CSS Custom Highlight API (no spans added). */}
        <script dangerouslySetInnerHTML={{ __html: highlightScript }} />
        {/* Docs only: cookieless analytics, on only when the deploy sets POSTHOG_KEY. */}
        {telemetryEnabled && <script dangerouslySetInnerHTML={{ __html: telemetryScript }} />}
      </body>
    </html>
  );
}
