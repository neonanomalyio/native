"use client";

import { createContext, useContext, useId, type ComponentPropsWithRef, type ReactNode } from "react";

const AccordionContext = createContext<string | undefined>(undefined);

export type AccordionProps = {
  children: ReactNode;
  /** Lets several items stay open. Without it, opening one closes the others. */
  multiple?: boolean;
};

/** Holds AccordionItems. It adds no element of its own. */
export function Accordion({ children, multiple }: AccordionProps) {
  const name = useId();
  return <AccordionContext value={multiple ? undefined : name}>{children}</AccordionContext>;
}

export type AccordionItemProps = Omit<ComponentPropsWithRef<"details">, "open" | "title" | "name"> & {
  /** The line that opens it. Don't put links or buttons in it. */
  title: ReactNode;
  defaultOpen?: boolean;
};

/** A line that opens to show more. It also works alone, outside an Accordion. */
export function AccordionItem({ title, defaultOpen, children, ...props }: AccordionItemProps) {
  const name = useContext(AccordionContext);
  return (
    <details name={name} open={defaultOpen} {...props}>
      <summary>{title}</summary>
      {children}
    </details>
  );
}
