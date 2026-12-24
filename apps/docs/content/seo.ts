/**
 * What search results show: one title and description per page. The page's own heading and
 * intro stay short; these say what someone would search for. " / native" is added to titles
 * that don't already name native.
 *
 * Keep titles under 60 characters with the suffix, and descriptions between 110 and 160.
 * pageMeta() in lib/site.ts fails the build outside those limits.
 */
export type Seo = { title: string; description: string };

/** The pages that aren't generated from a content file. */
export const pageSeo = {
  home: {
    title: "native: a classless CSS design system for all frameworks",
    description:
      "One CSS file for React, Vue, Svelte, Rails or no framework at all. It styles the HTML they output, with no classes, no JavaScript and accessibility built in.",
  },
  gettingStarted: {
    title: "Add classless CSS to any framework",
    description:
      "Install native from npm or link one CSS file, in any framework or none. Then write normal HTML. Three steps, and no class names to learn.",
  },
  markup: {
    title: "HTML patterns for buttons, states and layout",
    description:
      "What to write for each look in native. Primary buttons, error states and page layouts all come from real HTML elements and ARIA, never from a class.",
  },
  customizing: {
    title: "Customize native: themes, tokens and your own CSS",
    description:
      "Change how native looks in your app: apply a theme, set one token, restyle one area, add your own rules, or opt an element out of the styles.",
  },
  colors: {
    title: "CSS color tokens for light and dark mode",
    description:
      "The color roles, status colors and neutral palette in native, shown in light and dark mode with the contrast ratio of each text and background pair.",
  },
  tokens: {
    title: "CSS design tokens as custom properties",
    description:
      "Every CSS custom property in native: colors, type, spacing, sizes, radius and motion. See each default value and how to override it in your own CSS.",
  },
  design: {
    title: "DESIGN.md for semantic HTML",
    description:
      "A DESIGN.md that teaches coding agents to write semantic HTML: which element to use, how to lay out a page, example pages and a checklist.",
  },
  themes: {
    title: "CSS theme builder for any framework",
    description:
      "Pick a brand color, base color, corner radius, density and font, and watch real components change. Then copy the CSS into any framework.",
  },
  components: {
    title: "HTML components for any framework",
    description:
      "Dialogs, menus, forms, tables and tabs that work in any framework, because they're HTML. No classes, no JavaScript, and code to copy on every page.",
  },
} satisfies Record<string, Seo>;

/** Keyed by the pattern's slug. The build fails if a component has no entry. */
export const componentSeo: Record<string, Seo> = {
  // Add-ons
  gallery: {
    title: "CSS image and card gallery, no JavaScript",
    description:
      "A coverflow-style gallery for images or cards, built from a plain HTML list. Scroll-driven CSS turns the neighbors away as you swipe, with no script.",
  },
  lightbox: {
    title: "CSS lightbox with the dialog element",
    description:
      "Open thumbnails in a lightbox with plain HTML: a button, a dialog and an image. Escape, focus and the backdrop are handled by the browser, not a script.",
  },
  compare: {
    title: "CSS before and after image slider",
    description:
      "Compare two images with a before and after slider in plain HTML and CSS. The divider is a real range input, so the keyboard and screen readers work.",
  },
  rating: {
    title: "CSS star rating with radio buttons",
    description:
      "An accessible star rating made from radio buttons and CSS. Stars fill up to the choice, hovering previews it, and the form sends a plain number.",
  },
  timeline: {
    title: "CSS timeline from an ordered list",
    description:
      "Turn an ordered list into a vertical timeline with CSS alone. Each item starts with a time element, and aria-current marks what is happening now.",
  },
  tree: {
    title: "CSS tree view with nested details",
    description:
      "A folding file tree made from nested HTML lists and details elements. It needs no script, and find-in-page opens the branch that holds a match.",
  },
  "scroll-hints": {
    title: "CSS scroll fade for wide tables",
    description:
      "Fade the edge of a wide table or a long tab row when there is more to scroll to. Scroll-driven CSS does the work, with no scroll listener.",
  },
  contents: {
    title: "CSS table of contents with scroll spy",
    description:
      "A table of contents that marks the section you are reading, in CSS alone. The browser tracks the headings, so there is no scroll listener to write.",
  },
  glide: {
    title: "CSS sliding tab underline and menu hover",
    description:
      "Make the tab underline slide and the menu highlight follow the pointer, using CSS anchor positioning. Works on plain HTML with no script to load.",
  },
  controls: {
    title: "CSS animated checkbox, switch and slider",
    description:
      "Animated checkboxes, radios, switches and range sliders on native inputs. The slider fills and shows its value as it moves, with no JavaScript.",
  },
  "page-transitions": {
    title: "CSS page transitions for any website",
    description:
      "Cross-fade between the pages of a normal website with one small stylesheet. It uses cross-document view transitions and respects reduced motion.",
  },
  // Text
  typography: {
    title: "Classless CSS typography and type scale",
    description:
      "Headings, body text, lists, quotes and inline text styled from plain HTML tags. A set type scale and a readable line length, with no classes to add.",
  },
  quotes: {
    title: "HTML blockquote, q and cite styles",
    description:
      "Style block quotes, inline quotes and citations with plain blockquote, q and cite elements. Attribution sits in a figcaption, and no classes are needed.",
  },
  code: {
    title: "HTML code, pre, kbd and samp styles",
    description:
      "Code blocks, inline code, program output, variables and keyboard keys, each with its own HTML element. Styled by one CSS file with no classes.",
  },
  changes: {
    title: "HTML ins and del: show what changed",
    description:
      "Mark added and removed text with ins and del, for a diff, an edited document or a price drop. Styled in light and dark mode without any classes.",
  },
  footnotes: {
    title: "HTML footnotes without JavaScript",
    description:
      "Numbered footnotes that jump to the note and back again, built from plain links, sup and an ordered list. Accessible, with no script and no classes.",
  },
  "dates-and-data": {
    title: "HTML time, data and address elements",
    description:
      "Put machine-readable dates, values and contact details next to the text people read, using the time, data and address elements. No classes needed.",
  },
  math: {
    title: "MathML formulas in HTML, no library",
    description:
      "Write fractions, roots and full equations in MathML and let the browser draw them. No JavaScript math library, and the formula takes on your text's color.",
  },
  ruby: {
    title: "HTML ruby text for pronunciation",
    description:
      "Small annotations above text for pronunciation or translation, using the ruby and rt elements. Works for furigana, pinyin and more, with no classes.",
  },

  // Layout
  stack: {
    title: "CSS stack layout with no classes",
    description:
      "Forms and figures put their children in one column with an even gap, instead of each element's own margins. The HTML sets the layout, not a class.",
  },
  cluster: {
    title: "CSS cluster: button rows that wrap",
    description:
      "A row of buttons that wraps onto new lines when it runs out of room. Any div, footer or form that holds only buttons gets it, with no class or attribute.",
  },
  spread: {
    title: "CSS header layout: title left, nav right",
    description:
      "A header with a nav or menu puts its title at one end and the rest at the other, and wraps when there isn't room. Plain HTML, no flexbox classes.",
  },
  sidebar: {
    title: "Responsive CSS sidebar from an aside",
    description:
      "Put an aside before your content and the two sit side by side. On narrow screens the aside moves above the content. No breakpoints or classes to write.",
  },
  grid: {
    title: "Responsive CSS grid, no breakpoints",
    description:
      "A list of articles or figures becomes a grid with as many equal columns as fit, each at least 13rem wide. No media queries, column counts or classes.",
  },

  // Content
  accordion: {
    title: "HTML accordion without JavaScript",
    description:
      "Build an accordion from details and summary. Give the panels the same name and only one stays open at a time. Keyboard support comes from the browser.",
  },
  table: {
    title: "Accessible HTML table styles, no classes",
    description:
      "Data tables with real headers, captions, sort arrows from aria-sort, and sideways scrolling when they're too wide. Styled by one CSS file with no classes.",
  },
  "description-list": {
    title: "HTML description list styles (dl, dt, dd)",
    description:
      "Lay out terms and their details with dl, dt and dd. A good fit for settings, product specs and metadata, and it needs no table and no classes.",
  },
  media: {
    title: "HTML figure, image and video styles",
    description:
      "Responsive images and video with captions, using figure, img and the browser's own video controls. One CSS file styles them, with no classes.",
  },
  audio: {
    title: "HTML audio player with a transcript",
    description:
      "Add a sound clip with the browser's own audio controls, a caption and a transcript people can open. No player library, no JavaScript and no classes.",
  },
  card: {
    title: "HTML card component with no classes",
    description:
      "Write an article and it becomes a card. Put several in a list and they form a responsive grid. Semantic HTML that is styled without a card class.",
  },
  carousel: {
    title: "CSS carousel without JavaScript",
    description:
      "A swipeable row built with CSS scroll snap. Browsers that support it add previous and next buttons and dots, still with no script. The rest can swipe.",
  },
  "page-header": {
    title: "HTML hgroup: a heading with a subtitle",
    description:
      "Pair a page heading with the subtitle or tagline that belongs to it, using hgroup. The subtitle stays out of the heading outline for screen readers.",
  },
  steps: {
    title: "HTML step indicator, no JavaScript",
    description:
      "A numbered progress indicator for checkouts and other multi-step flows, built from an ordered list. aria-current marks the step someone is on.",
  },
  embeds: {
    title: "Responsive HTML iframe embeds",
    description:
      "Embed maps, videos and pages from other sites in an iframe that fits its column, 16:9 unless you set a height. Shows the title that screen readers need.",
  },

  // Navigation
  tabs: {
    title: "HTML tabs without JavaScript",
    description:
      "Tabs made from details elements that share a name, laid out with CSS and no script. When you need true tab semantics, use ARIA roles and a short script.",
  },
  breadcrumbs: {
    title: "HTML breadcrumbs with no classes",
    description:
      "Accessible breadcrumbs from a nav and an ordered list of links. CSS draws the arrows between them, and aria-current marks the page you're on.",
  },
  pagination: {
    title: "HTML pagination with no classes",
    description:
      "Accessible pagination from a nav and a list of links. aria-current marks the current page and gives it its look, with no classes and no JavaScript.",
  },
  search: {
    title: "HTML search element and search form",
    description:
      "Wrap a search form in the search element and screen reader users can jump straight to it. The field and its button are styled without any classes.",
  },

  // Actions
  buttons: {
    title: "HTML button styles with no classes",
    description:
      "Primary, secondary, danger and icon buttons with no variant classes. A form's default button is primary, and an alert dialog's is red.",
  },
  toolbar: {
    title: "HTML toolbar from a menu element",
    description:
      "Group related commands in a menu element and they line up as a toolbar. Pressed buttons use aria-pressed, which sets their look too. No classes.",
  },

  // Forms
  "text-fields": {
    title: "HTML text input styles, no classes",
    description:
      "Text, email, password, number and other single-line inputs. The type picks the right keyboard, autofill and validation, and CSS styles it with no classes.",
  },
  textarea: {
    title: "Auto-growing textarea with CSS only",
    description:
      "A textarea that grows as people type, using CSS field-sizing and no JavaScript. Browsers without it keep a fixed height of five lines and scroll.",
  },
  select: {
    title: "Style an HTML select with CSS only",
    description:
      "A native select that looks the same as your other fields. Browsers that support it show a fully styled list with rich options, and no JavaScript.",
  },
  listbox: {
    title: "HTML listbox with multiple selection",
    description:
      "An always-open list made from select multiple, with option groups. People can pick several options, and the browser handles keyboard and screen readers.",
  },
  datalist: {
    title: "HTML combobox with datalist",
    description:
      "A text field with suggestions that the browser filters as you type, using input and datalist. It works with the keyboard and needs no JavaScript.",
  },
  choices: {
    title: "HTML checkbox, radio and switch styles",
    description:
      "Checkboxes, radio buttons and toggle switches, grouped with a fieldset. A switch is a checkbox with role=\"switch\", so it needs no class and no script.",
  },
  "range-color-file": {
    title: "HTML range, color and file inputs",
    description:
      "Sliders, color pickers and file uploads that open the operating system's own pickers. Styled to match your other form fields, with no JavaScript.",
  },
  "date-and-time": {
    title: "HTML date and time picker styles",
    description:
      "Date, time and date-with-time inputs that open the browser's own picker, in each person's language and format. No date picker library and no JavaScript.",
  },
  fieldset: {
    title: "HTML fieldset and legend styles",
    description:
      "Group related form fields under a legend that screen readers announce, and disable the whole group with one attribute. Styled without any classes.",
  },
  validation: {
    title: "HTML form validation without JavaScript",
    description:
      "Use required, type and pattern, and let the browser check the form. :user-invalid shows errors only after someone has touched a field.",
  },

  // Feedback
  "progress-and-meter": {
    title: "HTML progress bar and meter styles",
    description:
      "Show how far along a task is with progress, and where a value sits in a range with meter. Both work in light and dark mode, with no classes.",
  },
  toast: {
    title: "HTML toast notification with popover",
    description:
      "A status message in the corner that stays until it's dismissed, built on the popover attribute. role=\"status\" lets screen readers announce it.",
  },

  // Overlays
  dialog: {
    title: "HTML dialog without JavaScript",
    description:
      "Open and close a modal dialog with command and commandfor, no JavaScript needed. The browser handles focus, Escape and the backdrop. Copy the HTML.",
  },
  drawer: {
    title: "HTML drawer menu without JavaScript",
    description:
      "A side drawer made from a dialog inside a nav or header. It slides in from the edge, closes with Escape, and needs no script and no classes.",
  },
  "popover-menu": {
    title: "HTML popover menu without JavaScript",
    description:
      "A dropdown menu built on the popover attribute. It opens next to its button and closes when you click away or press Escape, with no classes.",
  },
  tooltip: {
    title: "HTML tooltip without JavaScript",
    description:
      "A hint on hover or keyboard focus, using popover=\"hint\" and interestfor in browsers that support them. Screen readers get the text in every browser.",
  },
};

export const exampleSeo: Record<string, Seo> = {
  react: {
    title: "React without a component library",
    description:
      "A team settings screen in React made only of plain HTML elements, with a dialog that needs no state. No component library and no className.",
  },
  nextjs: {
    title: "Next.js App Router with classless CSS",
    description:
      "A Next.js projects screen with Server Components and a Server Action form, styled by one imported stylesheet. The form works before JavaScript loads.",
  },
  markdown: {
    title: "Style Markdown HTML with no classes",
    description:
      "Release notes in GitHub-flavored Markdown, turned into HTML by marked and styled as they come. Tables, task lists and code blocks included.",
  },
  cms: {
    title: "Style WordPress and CMS content with CSS",
    description:
      "A blog post the way a block editor exports it, wp-block classes and all. native styles the HTML underneath, so the post needs no theme of its own.",
  },
  "server-form": {
    title: "Server-rendered form with error states",
    description:
      "A sign-up form from a plain Node server, with no framework and no client script. aria-invalid and role=\"alert\" are what draw the error states.",
  },
};

export const compareSeo: Record<string, Seo> = {
  "base-ui": {
    title: "native vs Base UI: any framework or React only",
    description:
      "Base UI gives you unstyled React components. native is one CSS file for any framework. Compare setup, JavaScript, accessibility and the same dialog.",
  },
  "shadcn-ui": {
    title: "native vs shadcn/ui: any framework, not just React",
    description:
      "shadcn/ui copies styled React components into your code. native is one CSS file for any framework. Compare setup, theming and the same dialog.",
  },
  "react-aria": {
    title: "native vs React Aria: any framework or React only",
    description:
      "React Aria builds accessible widgets for React. native styles the browser's own, in any framework. See what each covers, and the same dialog in both.",
  },
  "ark-ui": {
    title: "native vs Ark UI: any framework, no JavaScript",
    description:
      "Ark UI ships headless components for React, Solid, Vue and Svelte. native is one CSS file for any framework. Compare them, with the same dialog.",
  },
  radix: {
    title: "native vs Radix: any framework or React only",
    description:
      "Radix Primitives handles focus, keyboard and ARIA in React. native leaves that to the browser, so it works in any framework. Compare the same dialog.",
  },
  bootstrap: {
    title: "native vs Bootstrap: CSS without classes",
    description:
      "Both are a CSS file you link. Bootstrap styles classes and adds a JavaScript bundle; native styles the HTML itself. Compare them, with the same dialog.",
  },
};
