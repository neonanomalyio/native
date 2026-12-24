import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { patterns } from "@/content/patterns";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageSeo } from "@/content/seo";
import { asset, icon } from "@/lib/asset";
import { pageMeta, site } from "@/lib/site";

export const metadata: Metadata = pageMeta("/", pageSeo.home);

const author = { "@type": "Organization", name: site.author.name, url: site.author.url };

const library = `import { Dialog, DialogTrigger, DialogContent,
  DialogHeader, DialogTitle, DialogFooter } from "@/ui/dialog"
import { Button } from "@/ui/button"

<Dialog>
  <DialogTrigger asChild>
    <Button variant="destructive" size="sm">Delete…</Button>
  </DialogTrigger>
  <DialogContent className="sm:max-w-md">
    <DialogHeader><DialogTitle>Delete?</DialogTitle></DialogHeader>
    <DialogFooter className="gap-2">…</DialogFooter>
  </DialogContent>
</Dialog>`;

const native = `<button commandfor="confirm" command="show-modal">
  Delete…
</button>

<dialog id="confirm" role="alertdialog" aria-labelledby="ask">
  <h2 id="ask">Delete?</h2>
  <form method="dialog">
    <button type="button" commandfor="confirm"
      command="close">Cancel</button>
    <button value="delete">Delete project</button>
  </form>
</dialog>`;

/* What native styles, and the component page that covers it. */
const elements = [
  ["<dialog>", "dialog"],
  ["<details>", "accordion"],
  ["<summary>", "accordion"],
  ["[popover]", "popover-menu"],
  ["<select>", "select"],
  ["<meter>", "progress-and-meter"],
  ["<progress>", "progress-and-meter"],
  ['<input type="range">', "range-color-file"],
  ["<table>", "table"],
  ["<fieldset>", "fieldset"],
  ["<output>", "range-color-file"],
  ["<kbd>", "code"],
  ["<mark>", "typography"],
  ["[commandfor]", "dialog"],
  ["[interestfor]", "tooltip"],
  ['[role="switch"]', "choices"],
  ["<datalist>", "datalist"],
  ["<figure>", "media"],
  ["<nav>", "breadcrumbs"],
  ["<aside>", "sidebar"],
  [":user-invalid", "validation"],
  ["[aria-current]", "pagination"],
  ["[aria-busy]", "buttons"],
  ["<search>", "search"],
] as const;

/* docs.css gives each card, in this order, the tokens its code generates. */
const themes = [
  { name: "Cobalt", accent: "#2563eb", code: "7373732563eb2di" },
  { name: "Rose", accent: "#e11d48", code: "737373e11d485ri" },
  { name: "Fern", accent: "#15803d", code: "73737315803d0cm" },
  { name: "Amber", accent: "#f59e0b", code: "737373f59e0b3de" },
];

/* React's types don't know invoker commands yet; spread, they pass. */
const open = { commandfor: "delete-project", command: "show-modal" };
const close = { commandfor: "delete-project", command: "close" };

export default function Home() {
  return (
    <>
      <SiteHeader current="/" xray />
      <main id="content" tabIndex={-1}>
        <section aria-labelledby="hero">
          <div>
            <p suppressHydrationWarning>
              <kbd>Tab</kbd> to see what native does
            </p>
            <h1 id="hero">
              HTML, <mark>finished.</mark>
            </h1>
            <p>Stop overcomplicating your styled system and ship semantic HTML like the good ol’ days.</p>
            <div>
              <pre>
                <code>npm install @neonanomaly/native</code>
                <button type="button" aria-label="Copy install command" hidden suppressHydrationWarning>
                  <svg aria-hidden="true">
                    <use href={icon("copy")} />
                  </svg>
                </button>
              </pre>
              <p>
                <a href="/getting-started/">Get started</a>
              </p>
            </div>
          </div>
          {/* A real dialog, open in the page. Once closed, the button behind it opens it as a modal. */}
          <figure>
            <samp>
              <span>yourapp.com/settings</span>
            </samp>
            <button type="button" {...open}>
              Delete project…
            </button>
            <dialog
              id="delete-project"
              role="alertdialog"
              open
              aria-labelledby="delete-project-title"
              aria-describedby="delete-project-desc"
            >
              <h2 id="delete-project-title">Delete this project?</h2>
              <p id="delete-project-desc">Everything in it goes too. This can’t be undone.</p>
              <form method="dialog">
                <footer>
                  <button type="button" {...close}>
                    Cancel
                  </button>
                  <button value="delete">Delete project</button>
                </footer>
              </form>
            </dialog>
            <p aria-hidden="true">
              <code>dialog</code> role=&quot;alertdialog&quot; <span>320 × 170</span>
            </p>
            <p aria-hidden="true">
              <code>button</code> :default
            </p>
            <figcaption>{"// 0 classes on this page.\n// red because role=\"alertdialog\"."}</figcaption>
          </figure>
        </section>

        <section aria-labelledby="diff">
          <h2 id="diff">The same dialog, minus the library.</h2>
          <div>
            <div>
              <h3>A component library</h3>
              <pre tabIndex={0}>
                <code>
                  <del>{library}</del>
                </code>
              </pre>
            </div>
            <div>
              <h3>native</h3>
              <pre tabIndex={0}>
                <code>{native}</code>
              </pre>
            </div>
          </div>
          <ul>
            <li>−2 imports</li>
            <li>−7 components</li>
            <li>−2 className</li>
            <li>+0 JavaScript</li>
          </ul>
        </section>

        <section aria-label="native in numbers">
          <p>
            <strong>0 classes</strong> to learn. <strong>0 lines</strong> of JavaScript. <strong>15 KB</strong> gzipped.
          </p>
        </section>

        <section aria-labelledby="elements">
          <h2 id="elements">If it’s in HTML, it’s styled.</h2>
          <ul>
            {elements.map(([name, slug]) => (
              <li key={name}>
                <a href={`/components/${slug}/`}>
                  <code>{name}</code>
                </a>
              </li>
            ))}
          </ul>
          <p>
            <a href="/components/">
              Browse all {patterns.length} components
              <svg aria-hidden="true">
                <use href={icon("arrow-right")} />
              </svg>
            </a>
          </p>
        </section>

        <section aria-labelledby="brand">
          <h2 id="brand">Your brand, native.</h2>
          <ul>
            {themes.map((t) => (
              <li key={t.name}>
                <article aria-label={`${t.name} theme`}>
                  <p>
                    <code>--accent</code> {t.accent}
                  </p>
                  {/* method="dialog" outside a dialog: the button is the form's default, and submits nothing. */}
                  <form method="dialog">
                    <button>Save changes</button>
                  </form>
                  <label>
                    <input type="checkbox" role="switch" defaultChecked /> Notifications
                  </label>
                  <pre>
                    <code>npx @neonanomaly/native init {t.code}</code>
                  </pre>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={{
          "@graph": [
            { "@type": "WebSite", name: site.name, url: `${site.url}/`, description: site.description, publisher: author },
            {
              "@type": "SoftwareSourceCode",
              name: site.name,
              description: site.description,
              url: `${site.url}/`,
              codeRepository: site.github,
              sameAs: site.npm,
              programmingLanguage: "CSS",
              license: "https://opensource.org/license/mit",
              author,
            },
          ],
        }}
      />
      {/* Home page only: the liquid x-ray. The library itself has no JavaScript. */}
      <script type="module" src={asset("/xray.js")} />
    </>
  );
}
