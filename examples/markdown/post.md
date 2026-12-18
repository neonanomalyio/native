# Release notes: 2.4

Version 2.4 is mostly about **speed** and a handful of _quality of life_ fixes. If you
only read one section, read the breaking changes below.

> Upgrading from 2.3 takes about five minutes for most projects.
> If it takes longer, [open an issue](https://github.com/neonanomalyio/native/issues).

## What's new

- Cold starts are about 40% faster.
- The config file accepts `.ts` as well as `.js`.
- New `--watch` flag:
  - rebuilds on save
  - keeps the dev server alive across rebuilds
- Error messages now point at the line that failed.

### Install

```sh
npm install example-cli@2.4
example-cli --version
```

## Breaking changes

1. Node 18 is no longer supported. Use Node 20 or later.
2. The `legacy` option is gone. Remove it from your config.
3. `build()` now returns a promise:

   ```js
   const result = await build({ entry: "src/index.ts" });
   console.log(result.files.length);
   ```

## Benchmarks

| Project | 2.3 | 2.4 | Change |
| :--- | ---: | ---: | ---: |
| Small app | 1.8 s | 1.1 s | −39% |
| Docs site | 6.2 s | 3.9 s | −37% |
| Monorepo | 41 s | 27 s | −34% |

## Upgrading

Read the breaking changes, update Node, remove `legacy` from your config, then run your
tests. That's it.

---

Thanks to everyone who reported bugs. Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to stop the
dev server, as always. Full changelog: `CHANGELOG.md`.
