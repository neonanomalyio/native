/**
 * Comparison articles. Facts about other libraries come from their own sites
 * (checked December 2026) and should be re-checked when they change.
 */
export type Comparison = {
  slug: string;
  name: string;
  url: string;
  tagline: string;
  summary: string;
  /** Rows of the at-a-glance table: [topic, native, them, optional tooltip for native]. */
  glance: [string, string, string, string?][];
  /** The same delete-confirmation dialog in each. */
  theirDialog: { lang: string; code: string };
  theirs: string[];
  ours: string[];
  together: string;
};

/* The longer explanation behind "Enforced through styling rules", shown as a tooltip. */
const A11Y_TIP =
  "native styles the accessible markup (aria-current, role=\"alert\", aria-invalid), so leaving it out looks wrong. Underneath, the browser's own roles, focus and keyboard handling do the work.";

export const nativeDialog = `<button type="button" commandfor="confirm" command="show-modal">
  Delete project…
</button>

<dialog id="confirm" role="alertdialog" closedby="any"
  aria-labelledby="confirm-title" aria-describedby="confirm-desc">
  <h2 id="confirm-title">Delete this project?</h2>
  <p id="confirm-desc">This can't be undone.</p>
  <form method="dialog">
    <footer>
      <button type="button" commandfor="confirm" command="close" autofocus>Cancel</button>
      <button value="delete">Delete</button>
    </footer>
  </form>
</dialog>`;

export const comparisons: Comparison[] = [
  {
    slug: "base-ui",
    name: "Base UI",
    url: "https://base-ui.com/",
    tagline: "Unstyled UI components for building accessible user interfaces.",
    summary:
      "Base UI is a library of unstyled React components from the team behind Radix, Floating UI and Material UI. It handles behavior and accessibility in JavaScript and leaves every visual decision to you. native comes from the other end: it styles the elements the browser already ships and adds no JavaScript at all.",
    glance: [
      ["What you add", "One CSS file", "An npm package of React components (@base-ui/react)"],
      ["Framework", "Any", "React"],
      ["JavaScript", "None", "Required: behavior lives in the components"],
      ["Looks", "Finished out of the box, changed with tokens", "Unstyled: you write all the CSS"],
      ["Markup you write", "Semantic HTML", "Component parts: Dialog.Root, Dialog.Trigger, Dialog.Popup…"],
      ["Accessibility", "Enforced through styling rules", "Built into each component in JavaScript", A11Y_TIP],
      ["Complex widgets", "Only what HTML has. Filtering combobox, tree and data grid need script", "Covers widgets the platform doesn't have yet"],
      ["Works before JavaScript loads", "Yes", "Mostly not: interactive parts wait for hydration"],
    ],
    theirDialog: {
      lang: "tsx",
      code: `import { Dialog } from "@base-ui/react/dialog";

<Dialog.Root>
  <Dialog.Trigger>Delete project…</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Backdrop />
    <Dialog.Popup>
      <Dialog.Title>Delete this project?</Dialog.Title>
      <Dialog.Description>This can't be undone.</Dialog.Description>
      <Dialog.Close>Cancel</Dialog.Close>
      <button>Delete</button>
    </Dialog.Popup>
  </Dialog.Portal>
</Dialog.Root>
/* plus your own CSS for every part */`,
    },
    theirs: [
      "You're building a React design system and want complete control over every pixel.",
      "You need widgets HTML doesn't have yet, like a filtering combobox or a menu with arrow keys and type-ahead.",
      "You want one consistent behavior across browsers, including older ones.",
    ],
    ours: [
      "You want pages that look finished without writing CSS for every part.",
      "You don't use React, or want the same styles across several frameworks.",
      "You want zero JavaScript: faster pages, nothing to hydrate, and controls that work before scripts load.",
      "You want to open the dev tools and see plain HTML, not component wrappers and generated attributes.",
    ],
    together:
      "Use native as the base stylesheet and reach for Base UI only for the widgets HTML can't do yet. Give those components the same tokens (--bg, --border, --radius) so they match the rest of the page.",
  },
  {
    slug: "shadcn-ui",
    name: "shadcn/ui",
    url: "https://ui.shadcn.com/",
    tagline: "Composable, accessible components with thoughtful defaults.",
    summary:
      "shadcn/ui is a set of styled React components that a CLI copies into your codebase, built on a headless library (Radix, Base UI or React Aria) and styled with Tailwind CSS. You own the code and change it freely.",
    glance: [
      ["What you add", "One CSS file", "Component source files copied into your project by a CLI, plus their dependencies"],
      ["Framework", "Any", "React, with Tailwind CSS"],
      ["JavaScript", "None", "Required: built on a headless JavaScript library"],
      ["Looks", "Finished, changed with tokens", "Finished, changed by editing the copied code and theme variables"],
      ["Markup you write", "Semantic HTML", "Components with utility classes inside them"],
      ["Updates", "Update one package", "Each copied component is yours to update by hand"],
      ["Accessibility", "Enforced through styling rules", "From the headless library underneath", A11Y_TIP],
      ["What the built page shows", "Plain HTML", "Many utility classes on every element"],
    ],
    theirDialog: {
      lang: "tsx",
      code: `<Dialog>
  <DialogTrigger>Delete project…</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Delete this project?</DialogTitle>
      <DialogDescription>This can't be undone.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose>Cancel</DialogClose>
      <Button variant="destructive">Delete</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
/* each part is a file in your project, full of Tailwind classes */`,
    },
    theirs: [
      "You're on React and Tailwind already and want a large, polished catalog today: charts, data tables, command menus, sidebars.",
      "You want to own and rewrite component source rather than configure a library.",
      "Your team is used to variant props (variant=\"destructive\", size=\"sm\").",
    ],
    ours: [
      "You want the shadcn look without React, Tailwind or a build step.",
      "You want variants to come from meaning, not props: the default submit button is primary, the confirm button in an alertdialog is red.",
      "You'd rather update one dependency than maintain dozens of copied files.",
      "You want built pages with no classes at all.",
    ],
    together:
      "native's tokens follow shadcn/ui's neutral theme, so the two sit side by side. Use native for content, forms and layout, and keep shadcn/ui components for the complex widgets you already have.",
  },
  {
    slug: "react-aria",
    name: "React Aria",
    url: "https://react-aria.adobe.com/",
    tagline: "Craft world-class accessible components with custom styles.",
    summary:
      "React Aria, from Adobe, is a library of 50+ unstyled React components and hooks. It follows the ARIA Authoring Practices, is tested with many screen readers and devices, and handles internationalization in depth: dozens of languages, many calendar and number systems, and right-to-left layout. native solves a smaller problem with less: it styles the elements the browser already makes accessible.",
    glance: [
      ["What you add", "One CSS file", "An npm package of React components and hooks"],
      ["Framework", "Any", "React"],
      ["JavaScript", "None", "Required"],
      ["Looks", "Finished, changed with tokens", "Unstyled: you style parts using render props, slots and data-attribute states"],
      ["Accessibility", "Enforced through styling rules", "Implemented in JavaScript to the ARIA Authoring Practices, tested across screen readers", A11Y_TIP],
      ["Internationalization", "What the browser gives you: localized date and number inputs, right-to-left layout", "Its own: translations, calendars, number systems, date and number formatting"],
      ["Complex widgets", "Only what HTML has", "Date range pickers, tree views, grid lists, drag and drop and more"],
      ["Styling hooks", "Real HTML and ARIA attributes", "data-* attributes the library adds"],
    ],
    theirDialog: {
      lang: "tsx",
      code: `import { Button, Dialog, DialogTrigger, Heading, Modal } from "react-aria-components";

<DialogTrigger>
  <Button>Delete project…</Button>
  <Modal>
    <Dialog role="alertdialog">
      <Heading slot="title">Delete this project?</Heading>
      <p>This can't be undone.</p>
      <Button slot="close">Cancel</Button>
      <Button>Delete</Button>
    </Dialog>
  </Modal>
</DialogTrigger>
/* plus your own CSS for every part */`,
    },
    theirs: [
      "You need widgets the web platform doesn't have, built to a high accessibility bar: date range pickers, tree views, drag and drop.",
      "You ship in many languages and calendars and need that handled consistently.",
      "You need the same behavior everywhere, regardless of browser quirks.",
    ],
    ours: [
      "Most of your UI is forms, content, dialogs and menus, which HTML already does accessibly.",
      "You want something finished, not unstyled parts to assemble and style.",
      "You want no JavaScript, no framework, and markup that stays readable.",
    ],
    together:
      "Pair them: native for the page and everyday controls, React Aria for the few complex widgets. React Aria exposes its states as data attributes, so a few rules mapping them to native's tokens keep everything consistent.",
  },
  {
    slug: "ark-ui",
    name: "Ark UI",
    url: "https://ark-ui.com/",
    tagline: "Build scalable design systems with unstyled, accessible UI components.",
    summary:
      "Ark UI, from the Chakra UI team, is a headless component library built on Zag.js state machines. The same components ship for React, Solid, Vue and Svelte, and every visual decision is left to you. native goes the other way: no state machines and no framework packages, just styles for the elements the browser already makes interactive.",
    glance: [
      ["What you add", "One CSS file", "An npm package per framework (@ark-ui/react, /solid, /vue, /svelte)"],
      ["Framework", "Any", "React, Solid, Vue or Svelte"],
      ["JavaScript", "None", "Required: behavior runs in Zag.js state machines"],
      ["Looks", "Finished out of the box, changed with tokens", "Unstyled: you write all the CSS"],
      ["Markup you write", "Semantic HTML", "Component parts: Dialog.Root, Dialog.Positioner, Dialog.Content…"],
      ["Accessibility", "Enforced through styling rules", "Built into each component in JavaScript", A11Y_TIP],
      ["Complex widgets", "Only what HTML has", "Combobox, date picker, color picker, tree view, tags input and more"],
      ["Styling hooks", "Real HTML and ARIA attributes", "data-scope, data-part and data-state attributes the library adds"],
    ],
    theirDialog: {
      lang: "tsx",
      code: `import { Dialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";

<Dialog.Root role="alertdialog">
  <Dialog.Trigger>Delete project…</Dialog.Trigger>
  <Portal>
    <Dialog.Backdrop />
    <Dialog.Positioner>
      <Dialog.Content>
        <Dialog.Title>Delete this project?</Dialog.Title>
        <Dialog.Description>This can't be undone.</Dialog.Description>
        <Dialog.CloseTrigger>Cancel</Dialog.CloseTrigger>
        <button>Delete</button>
      </Dialog.Content>
    </Dialog.Positioner>
  </Portal>
</Dialog.Root>
/* plus your own CSS for every part */`,
    },
    theirs: [
      "Your team ships in more than one framework and wants one component API across all of them.",
      "You need widgets HTML doesn't have, like a filtering combobox, date picker or tags input.",
      "You're building a design system and want full control over every part's styling.",
    ],
    ours: [
      "You want pages that look finished without writing CSS for every part.",
      "You want zero JavaScript: nothing to hydrate, and controls that work before scripts load.",
      "You want the DOM to stay plain HTML, without data-scope and data-part on every element.",
    ],
    together:
      "Use native as the base stylesheet and Ark UI for the few widgets HTML can't do yet. Ark's data-part and data-state attributes are easy to target, so a handful of rules pointing them at native's tokens (--bg, --border, --radius) keeps everything matching.",
  },
  {
    slug: "radix",
    name: "Radix Primitives",
    url: "https://www.radix-ui.com/primitives",
    tagline: "An open-source UI component library for building high-quality, accessible design systems and web apps.",
    summary:
      "Radix Primitives is the set of unstyled React components that shadcn/ui and many design systems are built on. Each primitive handles focus, keyboard and ARIA in JavaScript and leaves the styling to you. native skips the component layer: it styles the elements the browser already makes accessible and ships no JavaScript.",
    glance: [
      ["What you add", "One CSS file", "An npm package of React components (radix-ui, or one package per primitive)"],
      ["Framework", "Any", "React"],
      ["JavaScript", "None", "Required: behavior lives in the components"],
      ["Looks", "Finished out of the box, changed with tokens", "Unstyled: you write all the CSS"],
      ["Markup you write", "Semantic HTML", "Component parts: AlertDialog.Root, AlertDialog.Portal, AlertDialog.Content…"],
      ["Accessibility", "Enforced through styling rules", "Built into each component in JavaScript, following WAI-ARIA patterns", A11Y_TIP],
      ["Complex widgets", "Only what HTML has", "Dropdown and context menus, navigation menu, toolbar, scroll area and more"],
      ["Styling hooks", "Real HTML and ARIA attributes", "data-state, data-side and other attributes the library adds"],
    ],
    theirDialog: {
      lang: "tsx",
      code: `import { AlertDialog } from "radix-ui";

<AlertDialog.Root>
  <AlertDialog.Trigger>Delete project…</AlertDialog.Trigger>
  <AlertDialog.Portal>
    <AlertDialog.Overlay />
    <AlertDialog.Content>
      <AlertDialog.Title>Delete this project?</AlertDialog.Title>
      <AlertDialog.Description>This can't be undone.</AlertDialog.Description>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action>Delete</AlertDialog.Action>
    </AlertDialog.Content>
  </AlertDialog.Portal>
</AlertDialog.Root>
/* plus your own CSS for every part */`,
    },
    theirs: [
      "You're building a React design system and want proven behavior under your own styles.",
      "You need widgets HTML doesn't have, like menus with arrow keys and type-ahead, or a navigation menu.",
      "You already use shadcn/ui, which is built on it.",
    ],
    ours: [
      "You want pages that look finished without writing CSS for every part.",
      "You don't use React, or want the same styles across several frameworks.",
      "You want zero JavaScript and a DOM that stays plain HTML.",
    ],
    together:
      "Use native as the base stylesheet and Radix only for the widgets HTML can't do yet. Map Radix's data-state attributes to native's tokens (--bg, --border, --radius) so its menus match the rest of the page.",
  },
  {
    slug: "bootstrap",
    name: "Bootstrap",
    url: "https://getbootstrap.com/",
    tagline: "Sleek, intuitive, and powerful front-end framework for faster and easier web development.",
    summary:
      "Bootstrap is the closest to native in how it ships: a CSS file you link, no framework required. The difference is how you use it. Bootstrap styles through classes (btn btn-primary, modal-dialog, d-flex) and adds a JavaScript bundle for modals, dropdowns and tooltips. native styles the elements and attributes themselves, so the markup has no classes and needs no script. This page compares Bootstrap 5.3, the current release.",
    glance: [
      ["What you add", "One CSS file", "A CSS file, plus a JavaScript bundle for interactive parts"],
      ["Framework", "Any", "Any"],
      ["JavaScript", "None", "Required for modals, dropdowns, tooltips, collapse and more"],
      ["Looks", "Finished out of the box, changed with tokens", "Finished out of the box, changed with Sass variables and CSS variables"],
      ["Markup you write", "Semantic HTML", "Divs and classes: modal, modal-dialog, modal-content, btn btn-primary…"],
      ["Accessibility", "Enforced through styling rules", "Up to you: the docs show the ARIA to add, but the styles look right without it", A11Y_TIP],
      ["Dialogs", "The native dialog element: focus trapping, Escape and top layer from the browser", "Bootstrap 5: a div that its JavaScript turns into a modal. Bootstrap 6, in alpha, moves to the dialog element, still opened by script"],
      ["Styling hooks", "Real HTML and ARIA attributes", "Classes, plus data-bs-* attributes for behavior"],
    ],
    theirDialog: {
      lang: "html",
      code: `<button type="button" class="btn btn-danger"
  data-bs-toggle="modal" data-bs-target="#confirm">Delete project…</button>

<div class="modal fade" id="confirm" tabindex="-1"
  aria-labelledby="confirm-title" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title fs-5" id="confirm-title">Delete this project?</h2>
      </div>
      <div class="modal-body">This can't be undone.</div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
        <button type="button" class="btn btn-danger">Delete</button>
      </div>
    </div>
  </div>
</div>
<!-- plus bootstrap.bundle.js -->`,
    },
    theirs: [
      "You want a huge, familiar toolkit with themes, templates and answers for almost everything.",
      "You like utility classes for spacing and layout right in the markup.",
      "You need widgets like carousels, scrollspy and offcanvas menus ready to go.",
    ],
    ours: [
      "You want markup with no classes: the same HTML reads cleanly and styles itself.",
      "You want dialogs, popovers and accordions with no JavaScript, using what browsers now do natively.",
      "You want accessibility built into how things look, so missing ARIA shows up as a visible bug.",
    ],
    together:
      "They don't mix well: both style bare elements, so pick one per page. Moving from Bootstrap is mostly deleting: drop the classes and wrapper divs, swap modals for dialog, and let native style what's left.",
  },
];

export const getComparison = (slug: string) => comparisons.find((c) => c.slug === slug);
