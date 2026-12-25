"use client";

import { useEffect, useId, useRef } from "react";

export type FieldError = {
  /** The id of the field, or of the first choice in a group. */
  id: string;
  /** How to fix it, in the same words as the message on the field. */
  message: string;
};

export type ErrorSummaryProps = {
  /** In the order of the fields. With none, nothing shows. */
  errors: readonly FieldError[];
  /** Says how many problems there are. */
  title?: (count: number) => string;
  /**
   * Anything that changes with each submit, like the state from useActionState. Focus comes back
   * here when it does. Without it, focus only moves when the errors themselves change.
   */
  attempt?: unknown;
};

const count = (n: number) => (n === 1 ? "There is 1 problem with the form." : `There are ${n} problems with the form.`);

/** What the server or your own script rejected, at the top of the form, with a link to each field. */
export function ErrorSummary({ errors, title = count, attempt }: ErrorSummaryProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const contents = errors.map((e) => `${e.id}:${e.message}`).join("\n");
  useEffect(() => ref.current?.focus(), [contents, attempt]);

  if (!errors.length) return null;
  return (
    <div ref={ref} role="group" aria-labelledby={id} tabIndex={-1} autoFocus>
      <p id={id} role="alert">
        {title(errors.length)}
      </p>
      <ul>
        {errors.map((error) => (
          <li key={error.id}>
            <a href={`#${error.id}`}>{error.message}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
