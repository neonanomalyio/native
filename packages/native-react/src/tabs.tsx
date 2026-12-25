"use client";

import { createContext, useContext, useId, useState, type ComponentPropsWithRef, type KeyboardEvent, type ReactNode } from "react";
import { Button, type ButtonProps } from "./button.js";

const TabsContext = createContext<{ selected: string; select: (value: string) => void; id: string } | null>(null);

function useTabs(name: string) {
  const tabs = useContext(TabsContext);
  if (!tabs) throw new Error(`<${name}> must be inside <Tabs>.`);
  return tabs;
}

export type TabsProps = {
  children: ReactNode;
  onValueChange?: (value: string) => void;
} & (
  | { /** The tab that starts selected. */ defaultValue: string; value?: undefined }
  | { /** The selected tab, when you keep the state. */ value: string; defaultValue?: undefined }
);

/** Holds a TabList and a TabPanel for each Tab. It adds no element of its own. */
export function Tabs({ children, value, defaultValue, onValueChange }: TabsProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultValue ?? "");
  const select = (next: string) => {
    setOwn(next);
    if (next !== (value ?? own)) onValueChange?.(next);
  };
  return <TabsContext value={{ selected: value ?? own, select, id }}>{children}</TabsContext>;
}

/** An id can't hold spaces, but a tab's value can. */
const idFor = (id: string, part: "tab" | "panel", value: string) => `${id}-${part}-${encodeURIComponent(value)}`;

export type TabListProps = Omit<ComponentPropsWithRef<"div">, "role" | "aria-label"> & {
  /** Names the set of tabs for screen readers. */
  label: string;
};

/** The row of tabs. Arrow keys, Home and End move between them. */
export function TabList({ label, onKeyDown, ...props }: TabListProps) {
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const tabs = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]:not(:disabled)')];
    const at = tabs.indexOf(event.target as HTMLElement);
    if (at < 0) return;
    const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
    const to =
      event.key === "Home" ? 0
      : event.key === "End" ? tabs.length - 1
      : event.key === "ArrowLeft" || event.key === "ArrowRight" ? at + (event.key === forward ? 1 : -1)
      : undefined;
    if (to === undefined) return;
    event.preventDefault();
    const tab = tabs[(to + tabs.length) % tabs.length]!;
    tab.focus();
    tab.click();
  };
  return <div role="tablist" aria-label={label} onKeyDown={move} {...props} />;
}

export type TabProps = Omit<ButtonProps, "value"> & {
  /** Matches the value of its TabPanel. */
  value: string;
};

export function Tab({ value, onClick, ...props }: TabProps) {
  const { selected, select, id } = useTabs("Tab");
  const on = selected === value;
  return (
    <Button
      role="tab"
      id={idFor(id, "tab", value)}
      aria-controls={idFor(id, "panel", value)}
      aria-selected={on}
      tabIndex={on ? undefined : -1}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) select(value);
      }}
      {...props}
    />
  );
}

export type TabPanelProps = Omit<ComponentPropsWithRef<"div">, "role" | "id" | "hidden"> & {
  /** Matches the value of its Tab. */
  value: string;
};

/** What a tab shows. The others stay on the page, hidden, so they keep their state. */
export function TabPanel({ value, ...props }: TabPanelProps) {
  const { selected, id } = useTabs("TabPanel");
  return (
    <div
      role="tabpanel"
      id={idFor(id, "panel", value)}
      aria-labelledby={idFor(id, "tab", value)}
      tabIndex={0}
      hidden={selected !== value}
      {...props}
    />
  );
}
