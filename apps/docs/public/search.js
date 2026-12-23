/*
 * Docs only: search, over the index Pagefind writes after each build (see postbuild).
 * Nothing is downloaded until the dialog opens, and then only the parts a search needs.
 *
 * The results are plain links. Enter opens the first one; Tab or the arrow keys move through them.
 */
const dialog = document.getElementById("site-search");
const opener = document.querySelector('button[commandfor="site-search"][command="show-modal"]');
const form = dialog.querySelector("form");
const input = form.elements.q;
const status = dialog.querySelector('[role="status"]');
const list = dialog.querySelector("ol");
const LIMIT = 8;
const sections = { components: "Components", examples: "Examples", compare: "Compare" };

/* Names other libraries use for something native calls by another. */
const aliases = { autocomplete: "combobox", collapse: "accordion", dropdown: "menu", sheet: "drawer", spinner: "progress", switch: "checkbox", toggle: "checkbox" };

let index;
const load = () =>
  (index ??= import("/pagefind/pagefind.js")
    .then(async (pagefind) => {
      await pagefind.options({ excerptLength: 16 });
      await pagefind.init();
      return pagefind;
    })
    .catch((error) => {
      index = undefined; /* Try again on the next search. */
      throw error;
    }));

const make = (tag, props, ...children) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...children);
  return el;
};

/* The theme builder's heading is a slogan. */
const titleOf = (page) => (page.url === "/themes/" ? "Themes" : page.meta.title);
const sectionOf = (page) => sections[page.url.split("/")[1]] ?? "Docs";

/* The comparisons and examples mention most components, so they come after the pages about them. */
const rank = ({ score, page }) => score * (["Compare", "Examples"].includes(sectionOf(page)) ? 0.4 : 1);

/* A page whose title matches opens at the top; otherwise the link goes to the section with the most matches. */
const row = (page, words) => {
  const title = titleOf(page);
  const named = words.some((word) => title.toLowerCase().includes(word));
  const best = page.sub_results.reduce((a, b) => (b.locations.length > a.locations.length ? b : a), page.sub_results[0]);
  const hit = !named && best?.anchor ? best : page;
  return make(
    "li",
    {},
    make("a", { href: hit.url, textContent: title }),
    make("small", { textContent: hit === page ? sectionOf(page) : hit.title }),
    make("p", { innerHTML: hit.excerpt }), /* Pagefind escapes the text and adds only <mark>. */
  );
};

let latest = 0;
const search = async () => {
  const run = ++latest;
  const typed = input.value.trim();
  const query = Object.hasOwn(aliases, typed.toLowerCase()) ? aliases[typed.toLowerCase()] : typed;
  if (!query) {
    status.textContent = "";
    list.replaceChildren();
    return;
  }
  try {
    const pagefind = await load();
    const { results } = await pagefind.search(query);
    const found = await Promise.all(results.slice(0, 3 * LIMIT).map(async ({ score, data }) => ({ score, page: await data() })));
    if (run !== latest) return;
    const pages = found.sort((a, b) => rank(b) - rank(a)).slice(0, LIMIT).map(({ page }) => page);
    const words = query.toLowerCase().split(/\s+/);
    list.replaceChildren(...pages.map((page) => row(page, words)));
    status.textContent =
      (query === typed ? "" : `Showing “${query}”: `) +
      (results.length === 0 ? `No results for “${query}”`
      : results.length > LIMIT ? `Top ${LIMIT} of ${results.length} results`
      : `${results.length} ${results.length === 1 ? "result" : "results"}`);
  } catch {
    if (run !== latest) return;
    list.replaceChildren();
    status.textContent = "Search couldn’t load. Check your connection and try again.";
  }
};

let timer;
input.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(search, 120);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearTimeout(timer);
  await search();
  list.querySelector("a")?.click();
});

/* In a search field, Escape clears the text first. Here it closes the dialog right away. */
input.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || event.isComposing) return;
  event.preventDefault();
  dialog.close();
});

dialog.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  const stops = [input, ...list.querySelectorAll("a")];
  const at = stops.indexOf(document.activeElement);
  const next = stops[at + (event.key === "ArrowDown" ? 1 : -1)];
  if (at < 0 || !next) return;
  event.preventDefault();
  next.focus();
});

/* Closes on a link to a section of this page, which doesn't load a new one. */
list.addEventListener("click", (event) => {
  if (event.target.closest("a")) dialog.close();
});

/* On focus, not on toggle: toggle fires late enough to select over the first letters typed. */
input.addEventListener("focus", () => input.select());

dialog.addEventListener("toggle", (event) => {
  if (event.newState !== "open") return;
  /* After the opening animation, so loading never competes with it. Typing loads it sooner. */
  setTimeout(() => load().catch(() => {}), 250);
});

const mac = /Mac|iPhone|iPad/.test(navigator.platform);
addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() !== "k" || event.shiftKey || event.altKey || !(mac ? event.metaKey : event.ctrlKey)) return;
  if (!dialog.open && document.querySelector("dialog:modal")) return;
  event.preventDefault();
  if (dialog.open) dialog.close();
  else dialog.showModal();
});

/* Safari has no closedby yet: close on a press and release outside the dialog. */
if (!("closedBy" in HTMLDialogElement.prototype)) {
  const outside = (event) => {
    const box = dialog.getBoundingClientRect();
    return event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
  };
  let pressed = false;
  dialog.addEventListener("pointerdown", (event) => (pressed = outside(event)));
  dialog.addEventListener("pointerup", (event) => pressed && outside(event) && dialog.close());
}

if (!mac) {
  opener.querySelector("kbd").textContent = "Ctrl K";
  opener.setAttribute("aria-label", "Search Ctrl K");
}
opener.hidden = false;
