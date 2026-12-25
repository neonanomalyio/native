"use client";

import { cloneElement, useEffect, useId, useRef, type ReactElement, type ReactNode } from "react";
import { ids, showBeside } from "./shared.js";

export type TooltipProps = {
  /** The hint. Only extra information: anything people need must be visible without hovering. */
  content: ReactNode;
  /** One button, like Button or IconButton. */
  children: ReactElement<{ interestfor?: string; "aria-describedby"?: string }>;
};

const SHOW_AFTER = 500;
const HIDE_AFTER = 200; // Long enough to move the pointer onto the hint.

/** A short hint on hover and focus. Screen readers read it as the button's description. */
export function Tooltip({ content, children }: TooltipProps) {
  const id = useId();
  const tip = useRef<HTMLSpanElement>(null);

  // Browsers with interest invokers show the hint themselves. This does it in the rest.
  useEffect(() => {
    const hint = tip.current;
    const button = hint?.previousElementSibling; // The children, right before it below.
    if (!hint || !(button instanceof HTMLElement) || "interestForElement" in HTMLButtonElement.prototype || !("popover" in hint)) return;

    let timer: ReturnType<typeof setTimeout>;
    const show = (after: number) => {
      clearTimeout(timer);
      timer = setTimeout(() => hint.matches(":popover-open") || showBeside(hint, button), after);
    };
    const hide = (after: number) => {
      clearTimeout(timer);
      timer = setTimeout(() => hint.matches(":popover-open") && hint.hidePopover(), after);
    };
    const listeners = new AbortController();
    const { signal } = listeners;
    for (const el of [button, hint]) {
      el.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && show(SHOW_AFTER), { signal });
      el.addEventListener("pointerleave", () => hide(HIDE_AFTER), { signal });
    }
    button.addEventListener("focus", () => button.matches(":focus-visible") && show(0), { signal });
    button.addEventListener("blur", () => hide(0), { signal });
    button.addEventListener("click", () => hide(0), { signal });
    document.addEventListener("keydown", (e) => e.key === "Escape" && hide(0), { signal });
    return () => {
      clearTimeout(timer);
      listeners.abort();
    };
  }, []);

  return (
    <>
      {cloneElement(children, { interestfor: id, "aria-describedby": ids(children.props["aria-describedby"], id) })}
      {/* A span, so a button in a paragraph can have a tooltip too. */}
      <span ref={tip} id={id} popover="hint">
        {content}
      </span>
    </>
  );
}
