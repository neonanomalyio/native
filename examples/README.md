# Examples

HTML that nobody wrote for native, styled by native.css and nothing else.
Each folder holds a real source and the pipeline that turns it into HTML:

| Folder | Source | Made by |
| --- | --- | --- |
| `react` | `App.tsx` | A React component with plain elements, rendered on the server |
| `nextjs` | `app/page.tsx` | A Next.js App Router app with a Server Action form, submitted with no JavaScript |
| `markdown` | `post.md` | [marked](https://marked.js.org), the way a README or a static site renders it |
| `cms` | `post.html` | Exported the way a block-editor CMS (WordPress) writes a post, classes and all |
| `server-form` | `server.mjs` | A plain Node `http` server that renders a form and validates it on the server |

The docs build renders them into `apps/docs/public/demos/` (see
`examples/build.mjs`) and shows each one under Get started → Examples.
The demo pages load native.css and nothing else, except a few lines that apply a
`?theme=` hash from the theme builder when the URL has one.
