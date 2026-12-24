# Server-rendered form

`server.mjs` is a whole app in one file: a Node `http` server with no framework and no
client JavaScript. It renders a sign-up form, validates the POST on the server, and
renders the form again with the errors in place (`aria-invalid` on the field, a
`role="alert"` message after it) and a summary at the top that links to each field.
native styles the error state from those two attributes alone, and `autofocus` moves
focus to the summary when the page loads.

```sh
npm install @neonanomaly/native
node examples/server-form/server.mjs   # http://localhost:3000
```

The docs show the page as it looks right after a submit with two mistakes.
