# native brand

The mark is the CSS box model drawn as a diamond: a dashed margin, a solid border and the
content in the middle. It's what you see when you inspect any element, and native styles
nothing but elements.

- **Mark:** `mark.svg` for 48px and up (four dashes per side). `mark-small.svg` for 32px and
  below: heavier strokes, three dashes per side, so it holds up as a favicon. `-white`
  versions are for dark backgrounds.
- **Logo:** `logo.svg` is the small mark next to a lowercase "native" in Inter Semibold
  (tracking -0.04em), with the text outlined so no font is needed. `logo-white.svg` for dark
  backgrounds. The docs header draws the same lockup with an inline SVG and live text.
- **App icon:** `app-icon.svg`, the small mark reversed out of a rounded square
  (`apps/docs/public/icon-512.png` and `apple-touch-icon.png` are rendered from it).
- The docs' favicon is `apps/docs/public/favicon.svg` (switches with the color scheme).

Colors are the library's neutrals only (#171717 and #fafafa). No other brand colors.
