"use client";

import { createContext, useContext, useId, type ComponentPropsWithRef, type ReactNode } from "react";
import { Button, type ButtonProps } from "./button.js";
import { showBeside, toItems } from "./shared.js";
import { useMergedRef } from "./use-merged-ref.js";
import { useOpen, type OpenProps } from "./use-open.js";

const PopoverContext = createContext<(OpenProps & { id: string }) | null>(null);

function usePopover(name: string) {
  const popover = useContext(PopoverContext);
  if (!popover) throw new Error(`<${name}> must be inside a <Popover> or <Menu>.`);
  return popover;
}

const popoverState = {
  isOpen: (el: HTMLElement) => el.matches(":popover-open"),
  setOpen(el: HTMLElement, open: boolean) {
    if (!open) return el.hidePopover();
    // The source is what it's placed beside, as when someone clicks the button.
    showBeside(el, document.querySelector(`[popovertarget="${CSS.escape(el.id)}"]`));
  },
  watch(el: HTMLElement, changed: () => void) {
    el.addEventListener("toggle", changed);
    return () => el.removeEventListener("toggle", changed);
  },
};

export type PopoverProps = OpenProps & {
  children: ReactNode;
  /** The popover's id, if something outside needs it. */
  id?: string;
};

/** Holds a PopoverTrigger and a PopoverContent. It adds no element of its own. */
export function Popover({ children, id, ...open }: PopoverProps) {
  const ownId = useId();
  return <PopoverContext value={{ id: id ?? ownId, ...open }}>{children}</PopoverContext>;
}

/** The button that opens and closes the popover. */
export function PopoverTrigger(props: ButtonProps) {
  const { id } = usePopover("PopoverTrigger");
  return <Button popoverTarget={id} {...props} />;
}

export type PopoverContentProps = Omit<ComponentPropsWithRef<"div">, "popover" | "id">;

/** Opens beside its button. Escape or a click outside closes it. */
export function PopoverContent({ ref, ...props }: PopoverContentProps) {
  const { id, ...open } = usePopover("PopoverContent");
  const [popover, attach] = useMergedRef(ref);
  useOpen(popover, open, popoverState);
  return <div ref={attach} id={id} popover="auto" {...props} />;
}

/** Holds a MenuTrigger and a MenuContent. */
export const Menu = Popover;
/** The button that opens and closes the menu. */
export const MenuTrigger = PopoverTrigger;

export type MenuContentProps = PopoverContentProps & {
  /** Leaves the menu open after someone picks from it. */
  keepOpen?: boolean;
};

/**
 * A list of actions: put a Button or a link in it for each one. Tab moves through them.
 * Picking one closes the menu.
 */
export function MenuContent({ keepOpen, onClick, children, ...props }: MenuContentProps) {
  return (
    <PopoverContent
      onClick={(event) => {
        onClick?.(event);
        if (!keepOpen && (event.target as Element).closest("a, button")) event.currentTarget.hidePopover();
      }}
      {...props}
    >
      <ul>
        {toItems(children).map(({ key, node }) => (
          <li key={key}>{node}</li>
        ))}
      </ul>
    </PopoverContent>
  );
}
