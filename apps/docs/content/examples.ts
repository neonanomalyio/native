/**
 * Real-world HTML that nobody wrote for native. Each example lives in /examples at the
 * repo root, is rendered to /demos/<slug>/ by examples/build.mjs, and shown on
 * /examples/<slug>/ in an iframe.
 */
export type ExampleSource = { file: string; lang: string };

export type Example = {
  slug: string;
  title: string;
  summary: string;
  /** How the HTML was made, one sentence per item. */
  how: string[];
  /** Files shown on the page, relative to /examples/<slug>/. The first is the main one. */
  sources: ExampleSource[];
  /** Slugs of the components it shows best. Their pages link here. */
  uses: string[];
  /** Frame height in CSS pixels. */
  height: number;
};

export const examples: Example[] = [
  {
    slug: "react",
    title: "React",
    summary: "A team settings screen as a React component, server-rendered with react-dom/server.",
    how: [
      "App.tsx uses plain elements only: a dialog, details, a table, progress, a form with real labels. No component library, no className.",
      "The Invite button opens the dialog with invoker commands, so even the modal needs no state.",
      "render.tsx turns it into HTML with renderToStaticMarkup, the way an SSR framework renders the first load.",
    ],
    sources: [
      { file: "App.tsx", lang: "tsx" },
      { file: "render.tsx", lang: "tsx" },
    ],
    uses: ["dialog", "accordion", "progress-and-meter"],
    height: 720,
  },
  {
    slug: "nextjs",
    title: "Next.js",
    summary: "A projects screen in a Next.js App Router app: Server Components, a Server Action form, useActionState.",
    how: [
      "layout.tsx imports @neonanomaly/native/native.css. That's the whole setup: no provider, no theme object, no className.",
      "page.tsx is a Server Component that renders the table. new-project.tsx is the one client component, for the form's state.",
      "The demo is a real round trip: the docs build runs next build and next start, submits the form with no JavaScript, and shows what the server sends back. The errors are aria-invalid plus role=\"alert\", with a summary that links to each field, same as the plain Node form.",
    ],
    sources: [
      { file: "app/page.tsx", lang: "tsx" },
      { file: "app/new-project.tsx", lang: "tsx" },
      { file: "app/actions.ts", lang: "ts" },
      { file: "app/layout.tsx", lang: "tsx" },
    ],
    uses: ["table", "select", "validation", "error-summary"],
    height: 1000,
  },
  {
    slug: "markdown",
    title: "Markdown",
    summary: "Release notes written in GitHub-flavored Markdown and rendered by marked with its defaults.",
    how: [
      "post.md is plain Markdown: headings, nested lists, fenced code, a table, a task list, a blockquote.",
      "render.mjs runs it through marked with no options and wraps the output in an article.",
      "marked adds a language class to code blocks; native ignores it.",
    ],
    sources: [
      { file: "post.md", lang: "markdown" },
      { file: "render.mjs", lang: "js" },
    ],
    uses: ["typography", "code", "table"],
    height: 840,
  },
  {
    slug: "cms",
    title: "CMS blog post",
    summary: "A post exported the way a block-editor CMS writes it, wp-block classes and all.",
    how: [
      "post.html follows WordPress's block markup: figures with captions, a quote with a cite, a pullquote, a striped table, a separator, a buttons block.",
      "The classes are left in. native doesn't use them, so the post looks right without a theme written for it.",
      "The only change for the demo is wrapping it in main.",
    ],
    sources: [{ file: "post.html", lang: "html" }],
    uses: ["quotes", "media", "typography"],
    height: 900,
  },
  {
    slug: "server-form",
    title: "Server-rendered form",
    summary: "A sign-up form from a plain Node server, shown right after a submit with two mistakes.",
    how: [
      "server.mjs is a whole app in one file: Node's http module, no framework, no client script.",
      "It validates the POST on the server and renders the form again with aria-invalid on each bad field and a role=\"alert\" message after it.",
      "A summary above the form links to each bad field. autofocus moves focus to it when the page loads.",
      "native draws the error state from those two attributes. Run it yourself with node examples/server-form/server.mjs.",
    ],
    sources: [{ file: "server.mjs", lang: "js" }],
    uses: ["validation", "error-summary", "text-fields", "textarea", "fieldset"],
    height: 820,
  },
];

export const getExample = (slug: string) => examples.find((e) => e.slug === slug);
