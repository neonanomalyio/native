import { useId, type ComponentPropsWithRef, type ReactNode } from "react";
import type { HeadingLevel } from "./shared.js";

export type ProgressProps = Omit<ComponentPropsWithRef<"progress">, "id" | "children"> & {
  label: ReactNode;
  id?: string;
};

/** How far along a task is. Leave out `value` when you can't tell. */
export function Progress({ label, id: givenId, ...props }: ProgressProps) {
  const ownId = useId();
  const id = givenId ?? ownId;
  return (
    <p>
      <label htmlFor={id}>{label}</label> <progress id={id} {...props} />
    </p>
  );
}

export type MeterProps = Omit<ComponentPropsWithRef<"meter">, "id" | "children"> & {
  label: ReactNode;
  value: number;
  id?: string;
};

/** Where a value sits in a range, like disk use. `low`, `high` and `optimum` color it good or bad. */
export function Meter({ label, id: givenId, ...props }: MeterProps) {
  const ownId = useId();
  const id = givenId ?? ownId;
  return (
    <p>
      <label htmlFor={id}>{label}</label> <meter id={id} {...props} />
    </p>
  );
}

export type EmptyStateProps = Omit<ComponentPropsWithRef<"section">, "title"> & {
  /** Says what isn't there, like "No projects yet" or "No invoices match “acme”". */
  title: ReactNode;
  /** The level the list's own heading would have. */
  level?: HeadingLevel;
};

/** What to show in place of a table or list with nothing in it. Offer one next step. */
export function EmptyState({ title, level = 2, children, ...props }: EmptyStateProps) {
  const id = useId();
  const Heading = `h${level}` as const;
  return (
    <section aria-labelledby={id} {...props}>
      <Heading id={id}>{title}</Heading>
      {children}
    </section>
  );
}
