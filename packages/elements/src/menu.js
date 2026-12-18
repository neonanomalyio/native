/**
 * <native-menu>: a menu button with arrow keys, built on the popover menu.
 *
 *   <native-menu>
 *     <button type="button" commandfor="account" command="toggle-popover">Account</button>
 *     <div id="account" popover>
 *       <ul>
 *         <li><a href="/profile">Profile</a></li>
 *         <li><button type="button">Sign out</button></li>
 *       </ul>
 *     </div>
 *   </native-menu>
 *
 * Without the script it's a popover of links and buttons that you Tab
 * through, which is correct for a disclosure. With it, it becomes an ARIA
 * menu (the APG "menu button"): roles menu and menuitem, focus moves into the
 * menu on open, Up and Down wrap, Home and End jump, typing a letter jumps to
 * the next item that starts with it, and Tab or picking an item closes it.
 * Opening, closing, Escape and focus return stay the browser's.
 */
let count = 0;

export class NativeMenu extends HTMLElement {
  #button;
  #popover;
  #abort;
  #openWith = "first";

  connectedCallback() {
    const button = this.querySelector(":scope > button");
    const id = button?.getAttribute("commandfor") ?? button?.getAttribute("popovertarget");
    const popover = id && this.querySelector(`#${CSS.escape(id)}[popover]`);
    const list = popover?.querySelector(":scope > ul");
    if (!button || !popover || !list) return;
    this.#button = button;
    this.#popover = popover;

    if (!button.id) button.id = `native-menu-button-${++count}`;
    button.setAttribute("aria-haspopup", "menu");
    list.setAttribute("role", "menu");
    list.setAttribute("aria-labelledby", button.id);
    for (const li of list.children) {
      li.setAttribute("role", li.querySelector(":scope > hr") ? "separator" : "none");
      const item = li.querySelector(":scope > :is(a, button)");
      if (item) {
        item.setAttribute("role", "menuitem");
        item.tabIndex = -1;
      }
      li.querySelector(":scope > hr")?.setAttribute("role", "none");
    }

    this.#abort = new AbortController();
    const on = { signal: this.#abort.signal };

    button.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        this.#openWith = e.key === "ArrowUp" ? "last" : "first";
        if (!popover.matches(":popover-open")) popover.showPopover({ source: button });
        this.#focus(this.#openWith);
      } else {
        this.#openWith = "first";
      }
    }, on);
    button.addEventListener("pointerdown", () => (this.#openWith = "first"), on);

    // Opened by Enter, Space or a click: move focus in, unless it's there already.
    popover.addEventListener("toggle", (e) => {
      if (e.newState === "open" && !popover.contains(document.activeElement)) this.#focus(this.#openWith);
    }, on);
    popover.addEventListener("keydown", (e) => this.#keydown(e), on);
    // Picking an item closes the menu. A link navigates anyway.
    popover.addEventListener("click", (e) => {
      if (e.target.closest('[role="menuitem"]')) popover.hidePopover();
    }, on);
  }

  disconnectedCallback() {
    this.#abort?.abort();
  }

  get #items() {
    return [...this.#popover.querySelectorAll('[role="menuitem"]')].filter(
      (i) => !i.disabled && i.getAttribute("aria-disabled") !== "true",
    );
  }

  #focus(which) {
    const items = this.#items;
    const index = which === "first" ? 0 : which === "last" ? items.length - 1 : which;
    items.at(index)?.focus();
  }

  #keydown(e) {
    const items = this.#items;
    const current = items.indexOf(document.activeElement);
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        this.#focus((current + 1) % items.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        this.#focus((current - 1 + items.length) % items.length);
        break;
      case "Home":
      case "PageUp":
        e.preventDefault();
        this.#focus("first");
        break;
      case "End":
      case "PageDown":
        e.preventDefault();
        this.#focus("last");
        break;
      case "Tab":
        this.#popover.hidePopover();
        break;
      default:
        // Type-ahead: the next item whose text starts with the letter typed.
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.trim()) {
          const letter = e.key.toLocaleLowerCase();
          const order = [...items.slice(current + 1), ...items.slice(0, current + 1)];
          order.find((i) => i.textContent.trim().toLocaleLowerCase().startsWith(letter))?.focus();
        }
    }
  }
}
