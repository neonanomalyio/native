import { tabsScript } from "@/lib/tabs-script";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "native", template: "%s · native" },
  description:
    "Write HTML. Get a design system. No classes, no JavaScript, accessible by default. By Neon Anomaly.",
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
        {/* The docs' own page shell: fixed header and footer, scrolling main. */}
        <link rel="stylesheet" href="/docs.css" />
        <script dangerouslySetInnerHTML={{ __html: restore }} />
      </head>
      <body>
        <a href="#content">Skip to content</a>
        <header>
          <a href="/">
            <strong>native</strong>
          </a>
          <nav aria-label="Site">
              <ul>
                <li>
                  <a href="/getting-started/">Docs</a>
                </li>
                <li>
                  <a href="https://github.com/neonanomalyio/native">GitHub</a>
                </li>
              </ul>
          </nav>
          <select name="color-scheme" aria-label="Color scheme" defaultValue="system" suppressHydrationWarning>
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
          </select>
        </header>
        {children}
        <footer>
          <p>
            MIT licensed. Made by <a href="https://neonanomaly.io">Neon Anomaly</a>.
          </p>
        </footer>
        <script dangerouslySetInnerHTML={{ __html: remember }} />
        {/* Docs only: runs the ARIA tabs demo. The library itself has no JavaScript. */}
        <script dangerouslySetInnerHTML={{ __html: tabsScript }} />
      </body>
    </html>
  );
}
