/**
 * <native-combobox>: a filtering combobox, built on the native one.
 *
 *   <native-combobox>
 *     <label for="fw">Framework</label>
 *     <input id="fw" name="framework" list="fw-list">
 *     <datalist id="fw-list">
 *       <option value="Next.js"></option>
 *       …
 *     </datalist>
 *   </native-combobox>
 *
 * Without the script it's the browser's own <input list> combobox. With it,
 * the suggestions become an ARIA listbox (the APG "list autocomplete"
 * combobox): it filters on any part of the text, opens with the arrow keys or
 * a click, moves with Up and Down, picks with Enter or a click, and closes
 * with Escape. The field stays a free-text input, so forms and validation
 * work as before. native.css draws the popup and the active option.
 */
let count = 0;
const uid = (prefix) => `${prefix}-${++count}`;

export class NativeCombobox extends HTMLElement {
  #input;
  #listbox;
  #options = [];
  #active = -1;
  #abort;
  #values = new WeakMap();
  #quiet = false;

  connectedCallback() {
    const input = this.querySelector("input[list]");
    const datalist = input?.list;
    if (!input || !datalist) return;
    this.#input = input;
    this.#options = [...datalist.options].map((o) => ({ value: o.value, label: o.label || o.textContent || o.value }));

    // The script replaces the browser's popup, so the field no longer points at the datalist.
    input.removeAttribute("list");
    input.autocomplete = "off";

    const label = input.labels?.[0];
    if (label && !label.id) label.id = uid("native-combobox-label");

    const listbox = document.createElement("ul");
    listbox.id = uid("native-combobox-listbox");
    listbox.setAttribute("role", "listbox");
    listbox.popover = "manual";
    if (label) listbox.setAttribute("aria-labelledby", label.id);
    input.after(listbox);
    this.#listbox = listbox;

    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("aria-controls", listbox.id);

    this.#abort = new AbortController();
    const on = { signal: this.#abort.signal };
    input.addEventListener("input", () => this.#quiet || this.#open(true), on);
    input.addEventListener("click", () => (this.#isOpen ? this.#close() : this.#open(false)), on);
    input.addEventListener("keydown", (e) => this.#keydown(e), on);
    input.addEventListener("blur", () => this.#close(), on);
    // Keep focus in the field while the mouse picks an option.
    listbox.addEventListener("pointerdown", (e) => e.preventDefault(), on);
    listbox.addEventListener("click", (e) => {
      const option = e.target.closest('[role="option"]');
      if (option) this.#pick(option);
    }, on);
  }

  disconnectedCallback() {
    this.#abort?.abort();
    this.#listbox?.remove();
  }

  get #isOpen() {
    return this.#listbox?.matches(":popover-open") ?? false;
  }

  /** Shows the options that contain what's typed. */
  #open(filter) {
    const query = filter ? this.#input.value.trim().toLocaleLowerCase() : "";
    const matches = this.#options.filter((o) => o.label.toLocaleLowerCase().includes(query));
    this.#listbox.replaceChildren(
      ...matches.map((o) => {
        const li = document.createElement("li");
        li.id = uid("native-combobox-option");
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", "false");
        this.#values.set(li, o.value);
        li.textContent = o.label;
        return li;
      }),
    );
    this.#active = -1;
    this.#input.removeAttribute("aria-activedescendant");
    if (!matches.length) return this.#close();
    if (!this.#isOpen) {
      try {
        this.#listbox.showPopover({ source: this.#input });
      } catch {
        this.#listbox.showPopover();
      }
    }
    this.#input.setAttribute("aria-expanded", "true");
  }

  #close() {
    if (this.#isOpen) this.#listbox.hidePopover();
    this.#input.setAttribute("aria-expanded", "false");
    this.#input.removeAttribute("aria-activedescendant");
    this.#active = -1;
  }

  #move(to) {
    const options = this.#listbox.querySelectorAll('[role="option"]');
    if (!options.length) return;
    options[this.#active]?.setAttribute("aria-selected", "false");
    this.#active = (to + options.length) % options.length;
    const option = options[this.#active];
    option.setAttribute("aria-selected", "true");
    option.scrollIntoView({ block: "nearest" });
    this.#input.setAttribute("aria-activedescendant", option.id);
  }

  #pick(option) {
    this.#input.value = this.#values.get(option);
    this.#close();
    this.#announce();
    this.#input.dispatchEvent(new Event("change", { bubbles: true }));
  }

  /** Tells the page the value changed, like typing would, without reopening the list. */
  #announce() {
    this.#quiet = true;
    this.#input.dispatchEvent(new Event("input", { bubbles: true }));
    this.#quiet = false;
  }

  #keydown(e) {
    const count = this.#listbox.querySelectorAll('[role="option"]').length;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!this.#isOpen) this.#open(true);
        if (!e.altKey) this.#move(this.#active + 1);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!this.#isOpen) this.#open(true);
        this.#move(this.#active < 0 ? count - 1 : this.#active - 1);
        break;
      case "Enter":
        if (this.#isOpen && this.#active >= 0) {
          e.preventDefault();
          this.#pick(this.#listbox.querySelectorAll('[role="option"]')[this.#active]);
        }
        break;
      case "Escape":
        if (this.#isOpen) {
          e.preventDefault();
          this.#close();
        } else if (this.#input.value) {
          e.preventDefault();
          this.#input.value = "";
          this.#announce();
        }
        break;
      case "Tab":
        this.#close();
        break;
    }
  }
}
