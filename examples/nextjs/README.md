# Next.js

A projects screen in a Next.js App Router app. It's the setup most React teams ship today:
Server Components for the page, a Server Action for the form, `useActionState` for errors.

- `app/layout.tsx` imports `@neonanomaly/native/native.css`. That's the whole integration.
  No provider, no theme object, no `className`.
- `app/page.tsx` is a Server Component. It reads the projects and renders a table and a form.
- `app/new-project.tsx` is the one client component. The form works before hydration
  (a normal POST, rendered by the server) and after it (React submits without a reload).
  Errors come back as `aria-invalid` on the field and a `role="alert"` message after it,
  which is all native needs to draw them. A summary at the top of the form links to each
  field and takes focus. While the action runs the form gets `aria-busy`.

Run it (outside this repo, swap the `workspace:*` version for the one on npm):

```sh
pnpm install
pnpm --filter example-nextjs dev
```

The demo on the docs site is a real round trip. The docs build runs `next build` and
`next start`, submits the form the way a browser with no JavaScript would, and shows the
HTML the server sends back. Next's scripts are taken out, and so is React's empty
`action=""` (invalid HTML that does nothing).
