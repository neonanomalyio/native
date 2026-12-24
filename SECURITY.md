# Security policy

## Report a vulnerability

Please don't open a public issue. [Report it privately on GitHub](https://github.com/neonanomalyio/native/security/advisories/new) instead. Only the maintainers can see the report, and we discuss it with you there.

Tell us:

- which package and version, or which page of the docs
- what an attacker could do
- the steps, HTML or theme hash that show the problem

When a fix is out, we publish an advisory and credit you, unless you'd rather we didn't.

## Supported versions

Fixes go into the newest release of `@neonanomaly/native`. Native is still at 0.x, so older versions don't get separate fixes. Please update to the latest one.

## What counts

- **`@neonanomaly/native`:** the stylesheet, the `native` command and the theme code. For example, a theme hash that puts unexpected CSS into the generated file, or a command that writes where it shouldn't.
- **`packages/elements`:** the `<native-combobox>` and `<native-menu>` scripts. For example, option text that runs as HTML.
- **The docs site**, [native.neonanomaly.io](https://native.neonanomaly.io), and the workflows that build and release from this repository.

Problems in a browser belong with that browser's maker. Unsafe HTML that an app puts on its own page is for that app to fix, because native only styles it.
