# native brand

The mark is ▒, the ASCII medium-shade block, drawn as a 12×12 checkerboard. native is plain
CSS over plain text, and the mark is a plain character.

- **Mark:** `mark.svg` (12×12 cells, `shape-rendering="crispEdges"`). Size it in multiples of
  12px (24, 48, 96…) so every cell lands on whole pixels. `mark-white.svg` for dark
  backgrounds.
- **Logo:** `logo.svg` is the mark at 24px next to a lowercase "native" in Inter Semibold
  (tracking -0.04em), with the text outlined so no font is needed. `logo-white.svg` for dark
  backgrounds. The docs header draws the same lockup with an inline SVG and live text.
- **Favicon:** `apps/docs/public/favicon.svg` uses 8×8 cells so it stays crisp at 16 and 32px,
  and switches with the color scheme.
- **App icon:** `app-icon.svg`, the mark reversed out of a rounded square
  (`apps/docs/public/icon-512.png` and `apple-touch-icon.png` are rendered from it).

Colors are the library's neutrals only (#171717 and #fafafa). No other brand colors.
