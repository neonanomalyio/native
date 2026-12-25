# Contributing to native

Thanks for helping. Bug reports, ideas, docs fixes and code are all welcome. By taking part you agree to follow the [code of conduct](CODE_OF_CONDUCT.md).

## Report a bug or suggest something

[Open an issue](https://github.com/neonanomalyio/native/issues/new/choose). For a bug, include the HTML and the browser, because most problems depend on both. Report security problems privately, as [SECURITY.md](SECURITY.md) describes.

Small fixes can go straight to a pull request. For a new component, a new token or a change to how existing HTML looks, open an issue first so we can agree on the markup before you build it.

## Set up

You need Node 22 and [pnpm](https://pnpm.io/installation). The pnpm version is set in `package.json`. The HTML validator also needs Java.

```sh
pnpm install
pnpm dev   # docs at http://localhost:3000
```

`pnpm dev` copies the stylesheet when it starts. After you change a file in `packages/native/src`, restart it to see the change.

## Where things are

| To change | Edit |
| --- | --- |
| How an element looks | `packages/native/src`, one file per layer. `dist/native.css` is built from these, so don't edit it. |
| The theme command | `packages/native/bin` and `packages/native/theme.mjs` |
| What `native check` looks for | `packages/native/check.mjs`, with a case for each rule in `check.test.mjs` |
| The React components | `packages/native-react/src`, with a case for each one in `test/html.test.mjs` |
| A component's example or docs text | `apps/docs/content/patterns*.ts` |
| Which browsers a component supports | `apps/docs/content/support.ts` |
| What coding agents are told to write | `packages/native/DESIGN.md` |

## What fits

The [principles in the README](README.md#principles) decide what goes in. In practice:

- Style elements, native attributes and ARIA states. Don't add classes or new `data-*` attributes.
- Keep JavaScript out of `packages/native`'s stylesheet and markup. If a pattern can't work without a script, it doesn't belong in native.
- Use the tokens in `01-tokens.css` for colors, sizes and motion, so themes and reduced motion keep working.
- Put newer CSS behind `@supports`, so older browsers get a plain version that works.
- Check your change in light and dark mode, with the keyboard alone, and in more than one browser if you can.

## Before you open a pull request

Build the docs first, because both checks read the built pages:

```sh
pnpm --filter docs build
pnpm check        # native's own rules, and valid HTML
```

If you changed the CLI, its checks or the React components, run `pnpm test` too. The React tests need Chromium, installed as below.

If you changed a component's CSS or example, run the accessibility audit too. It updates `apps/docs/content/a11y.json`, which you should commit.

```sh
pnpm exec playwright install chromium   # once
pnpm audit:a11y
```

These checks don't run on pull requests yet, so please run them yourself.

## Pull requests

- Keep each one to a single change, on a branch named like `fix/dialog-focus-ring` or `feature/empty-state`.
- Say what changed and why. Add before and after screenshots if it changes how something looks.
- We squash each pull request into one commit when we merge it.

Maintainers make the releases, so you don't need to change version numbers. Your contribution is released under the [MIT License](LICENSE).
