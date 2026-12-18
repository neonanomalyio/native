/**
 * Which web platform features each component relies on, by web-features id
 * (https://github.com/web-platform-dx/web-features). lib/support.ts turns these
 * into a status per browser at build time, so the table follows real data.
 *
 * core: without it the component doesn't work (Unsupported).
 * enhance: without it the component still works, in a plainer way (Uses fallback).
 */
export type Needs = { core?: string[]; enhance?: string[] };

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
  carousel: { enhance: ["scroll-buttons", "scroll-markers"] },
  navigation: {},
  search: { core: ["search"] },
  drawer: { core: ["dialog", "invoker-commands"], enhance: ["starting-style", "dialog-closedby"] },
  tooltip: { core: ["popover"], enhance: ["interest-invokers", "popover-hint", "anchor-positioning", "container-anchor-position-queries"] },
  toast: { core: ["popover", "invoker-commands"] },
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
  dialog: { core: ["dialog", "invoker-commands"], enhance: ["dialog-closedby", "starting-style"] },
  "popover-menu": { core: ["popover", "invoker-commands"], enhance: ["anchor-positioning"] },
  accordion: { core: ["details-name"], enhance: ["details-content", "interpolate-size"] },
  select: { core: ["select"], enhance: ["customizable-select"] },
  validation: { core: ["user-pseudos"] },
  typography: {},
  table: { enhance: ["has"] },
  buttons: {},
  "text-fields": {},
  "date-and-time": { core: ["input-date-time"] },
  choices: { enhance: ["switch-control"] },
  textarea: { enhance: ["field-sizing"] },
  datalist: { core: ["datalist"], enhance: ["anchor-positioning"] },
  "range-color-file": { core: ["input-range", "input-file"] },
  fieldset: { core: ["fieldset"] },
  "progress-and-meter": { core: ["progress", "meter"] },
  tabs: { core: ["details-name"], enhance: ["details-content"] },
};
