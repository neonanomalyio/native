# Markdown

`post.md` is ordinary GitHub-flavored Markdown. `render.mjs` turns it into HTML with
[marked](https://marked.js.org) and its default options, then drops the result into an
`<article>`. Nothing in the Markdown knows about native.

```sh
node examples/markdown/render.mjs > post.html
```

One thing left out on purpose: GitHub task lists (`- [ ] item`). marked renders them as
`<input type="checkbox" disabled>` with no label, which fails accessibility checks
whatever the CSS does. A stylesheet can't fix markup, so that one's on the renderer.
