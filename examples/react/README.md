# React

`App.tsx` is a team settings screen written the way you'd write any React component,
except every piece is a plain element: `<dialog>`, `<details>`, `<table>`, `<progress>`,
a `<form>` with real labels. There is no component library and no `className`.

`render.tsx` renders it to HTML on the server with `react-dom/server`. In an app you'd
hydrate it as usual; native doesn't care either way, because it only styles the HTML.

The dialog opens with invoker commands (`commandfor` and `command`), which React passes
through as plain attributes, so even the modal needs no `useState`.
