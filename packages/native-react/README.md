# native-react

React components for [native](https://native.neonanomaly.io). They're typed, they render plain HTML, and one stylesheet gives them their look.

native styles the HTML you already write, so you don't need this package to use native with React. It does the parts that are easy to get wrong by hand: ids that tie labels, hints and errors to their fields, ARIA states that stay true, focus, and the scripts that tabs, toasts and tooltips need.

## Install

```sh
npm install @neonanomaly/native @neonanomaly/native-react
```

It needs React 19. Import the stylesheet once, in your root layout or entry file:

```tsx
import "@neonanomaly/native";
```

There is no provider and no theme object. Themes and tokens work the way they do [in native](https://native.neonanomaly.io/customizing/).

## Use

```tsx
import { AlertDialogContent, Dialog, DialogTrigger } from "@neonanomaly/native-react";

<Dialog>
  <DialogTrigger>Delete project…</DialogTrigger>
  <AlertDialogContent
    title="Delete this project?"
    description="You can't undo it."
    confirmLabel="Delete project"
    onConfirm={deleteProject}
  />
</Dialog>;
```

A form with a server action:

```tsx
"use client";

import { useActionState } from "react";
import { ErrorSummary, SubmitButton, TextField } from "@neonanomaly/native-react";
import { createProject } from "./actions";

export function NewProject() {
  const [state, action] = useActionState(createProject, { errors: [] });
  const errorFor = (id: string) => state.errors.find((e) => e.id === id)?.message;

  return (
    <form action={action}>
      <ErrorSummary errors={state.errors} attempt={state} />
      <TextField id="name" name="name" label="Name" error={errorFor("name")} required />
      <SubmitButton pendingLabel="Creating…">Create project</SubmitButton>
    </form>
  );
}
```

## Components

| For | Components |
| --- | --- |
| Actions | `Button`, `IconButton`, `ToggleButton`, `SubmitButton`, `Toolbar` |
| Overlays | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogClose`, `AlertDialogContent`, `Drawer`, `Popover`, `PopoverTrigger`, `PopoverContent`, `Menu`, `MenuTrigger`, `MenuContent`, `Tooltip` |
| Forms | `TextField`, `TextArea`, `Select`, `Combobox`, `Slider`, `ColorField`, `FileField`, `Checkbox`, `Switch`, `RadioGroup`, `Fieldset`, `ErrorSummary`, `SearchForm`, and `Field` for a control of your own |
| Navigation | `Breadcrumbs`, `Pagination`, `Steps`, `Tabs`, `TabList`, `Tab`, `TabPanel`, `SkipLink` |
| Content | `PageHeader`, `Table`, `CardGrid`, `Card`, `DescriptionList`, `Accordion`, `AccordionItem`, `Carousel` |
| Feedback | `toast`, `Toaster`, `Progress`, `Meter`, `EmptyState` |

These need one more stylesheet each, loaded after native:

| Component | Load |
| --- | --- |
| `Gallery` | `@neonanomaly/native/gallery.css` |
| `Lightbox` | `@neonanomaly/native/lightbox.css` |
| `Compare` | `@neonanomaly/native/compare.css` |
| `Rating` | `@neonanomaly/native/rating.css` |
| `Timeline`, `TimelineItem` | `@neonanomaly/native/timeline.css` |
| `Tree` | `@neonanomaly/native/tree.css` |
| `Contents` | `@neonanomaly/native/contents.css` |

For anything else, write the HTML: `<footer>`, `<h2>`, `<aside>` and the rest already look right.

## Good to know

- **Props reach the element.** `className`, `ref`, `onChange`, `aria-*` and the rest go on the HTML element that matters, like the `<input>` of a `TextField`.
- **Server Components work.** Only the components that need a script have `"use client"`. Dialogs and menus open before React loads.
- **You don't need state to open things.** The browser keeps track. Pass `open` and `onOpenChange` when you want to.
- **Contents stay on the page.** A closed dialog keeps what was typed in it. To start fresh each time, give its form a `key` that changes.
- **Router links work as children.** Put `next/link` in `Breadcrumbs`, `Steps` and `MenuContent`, or pass it to `Pagination` as `linkAs`. Following one closes the menu or drawer it's in.
- **Older browsers.** Dialogs and tooltips also work in browsers without invoker commands or `interestfor`, with no polyfill.
- **Lists wrap each child.** `Breadcrumbs`, `MenuContent`, `CardGrid` and the like put every child in its own `<li>`. A component that renders nothing still gets one, so leave it out with a condition instead.

## License

MIT
