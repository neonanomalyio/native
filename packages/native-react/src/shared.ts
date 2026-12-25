import { Children, Fragment, isValidElement, type ReactNode } from "react";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** Joins ids for aria-describedby and friends, or gives undefined when there are none. */
export const ids = (...values: unknown[]) => values.filter(Boolean).join(" ") || undefined;

/** Children as a flat list, looking inside fragments, so each one can get its own <li>. */
export function toItems(children: ReactNode, prefix = ""): { key: string; node: ReactNode }[] {
  return Children.toArray(children).flatMap((node, i) => {
    const key = `${prefix}${(isValidElement(node) && node.key) || i}`;
    return isValidElement<{ children?: ReactNode }>(node) && node.type === Fragment
      ? toItems(node.props.children, `${key}/`)
      : [{ key, node }];
  });
}

/** Attributes React passes through but has no types for yet. */
export type InvokerAttributes = {
  /** The id of the element this button acts on. */
  commandfor?: string;
  /** What to do to it, like "show-modal" or "close". */
  command?: string;
  /** The id of the popover="hint" to show on hover and focus. */
  interestfor?: string;
};

/** Opens a popover beside a button, as if someone had clicked it. TypeScript's types don't have `source` yet. */
export const showBeside = (popover: HTMLElement, source: HTMLElement | null) =>
  (popover.showPopover as (options?: { source: HTMLElement }) => void).call(popover, source ? { source } : undefined);
