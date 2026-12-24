/**
 * Which web platform features each component relies on, by web-features id
 * (https://github.com/web-platform-dx/web-features). lib/support.ts turns these
 * into a status per browser at build time, so the table follows real data.
 *
 * core: without it the component doesn't work (Unsupported).
 * enhance: without it the component still works, in a plainer way (Uses fallback).
 * Each enhance feature carries the short note shown next to a browser that lacks it.
 */
export type Needs = { core?: string[]; enhance?: Record<string, string> };

export const needs: Record<string, Needs> = {
  stack: { core: ["flexbox-gap"] },
  cluster: { core: ["flexbox-gap"] },
  spread: { core: ["flexbox-gap"] },
  sidebar: { core: ["flexbox-gap"] },
  grid: { core: ["grid"] },
  "description-list": {},
  media: { core: ["picture"] },
  audio: { core: ["audio"] },
  card: {},
  carousel: { enhance: { "scroll-buttons": "No arrow buttons or dots; swipe or scroll instead", "scroll-markers": "No arrow buttons or dots; swipe or scroll instead" } },
  breadcrumbs: {},
  pagination: {},
  search: { core: ["search"] },
  drawer: { core: ["dialog", "invoker-commands"], enhance: { "starting-style": "Appears without sliding in", "dialog-closedby": "A backdrop click doesn't close it" } },
  tooltip: { core: ["popover"], enhance: { "interest-invokers": "Nothing shows on hover; the description is still read", "popover-hint": "Nothing shows on hover; the description is still read", "anchor-positioning": "Opens in the center of the screen", "container-anchor-position-queries": "Always opens above the button" } },
  toast: { core: ["popover", "invoker-commands"], enhance: { "starting-style": "Appears without sliding in" } },
  "page-header": {},
  steps: { core: ["has"] },
  embeds: { core: ["iframe"] },
  toolbar: {},
  listbox: {},
  quotes: {},
  code: {},
  changes: {},
  footnotes: {},
  "dates-and-data": {},
  math: { core: ["mathml"] },
  ruby: { core: ["ruby"] },
  dialog: { core: ["dialog", "invoker-commands"], enhance: { "dialog-closedby": "A backdrop click doesn't close it", "starting-style": "Opens without animating" } },
  "popover-menu": { core: ["popover", "invoker-commands"], enhance: { "anchor-positioning": "Opens in the center of the screen", "starting-style": "Opens without animating" } },
  accordion: { core: ["details-name"], enhance: { "details-content": "Panels open instantly", "interpolate-size": "Panels open instantly" } },
  select: { core: ["select"], enhance: { "customizable-select": "A regular select; extra markup in options is ignored" } },
  validation: { core: ["user-pseudos"] },
  typography: {},
  table: { enhance: { has: "Wide tables overflow instead of scrolling" } },
  buttons: {},
  "text-fields": {},
  "date-and-time": { core: ["input-date-time"] },
  choices: { enhance: { "switch-control": "Switches show as regular checkboxes" } },
  textarea: { enhance: { "field-sizing": "Fixed height of five lines; scrolls" } },
  datalist: { core: ["datalist"], enhance: { "anchor-positioning": "The scripted popup opens in the center of the screen" } },
  "range-color-file": { core: ["input-range", "input-file"] },
  fieldset: { core: ["fieldset"] },
  "progress-and-meter": { core: ["progress", "meter"] },
  gallery: { enhance: { "scroll-buttons": "No arrow buttons or dots; swipe or scroll instead", "scroll-markers": "No arrow buttons or dots; swipe or scroll instead", "scroll-driven-animations": "The neighbors stay flat" } },
  lightbox: { core: ["dialog", "invoker-commands"], enhance: { "dialog-closedby": "A backdrop click doesn't close it" } },
  // The drawn sliders check for scroll markers, to stay in the one engine they are tested in.
  compare: { core: ["has"], enhance: { "scroll-markers": "No slider; the two images sit side by side" } },
  rating: { core: ["has", "masks"] },
  timeline: { core: ["has"] },
  tree: { core: ["has"] },
  "scroll-hints": { core: ["has"], enhance: { "scroll-driven-animations": "The edges don't fade" } },
  contents: { core: ["has"], enhance: { "scroll-target-group": "The links work, but none is marked", "scroll-marker-targets": "The links work, but none is marked" } },
  glide: { enhance: { "anchor-positioning-animations": "Highlights jump instead of sliding", "interest-invokers": "No tooltips on hover" } },
  controls: { core: ["masks"], enhance: { "scroll-markers": "Sliders keep the browser's look" } },
  "page-transitions": { enhance: { "cross-document-view-transitions": "Pages change with no fade" } },
  tabs: { core: ["details-name"], enhance: { "details-content": "Shows as a stacked accordion" } },
};
