"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { Button, type ButtonProps } from "./button.js";

export type SubmitButtonProps = Omit<ButtonProps, "type"> & {
  /** Shown while the form's action runs, like "Saving…". */
  pendingLabel?: ReactNode;
};

/**
 * The form's main action. While the form's `action` function runs, it shows that it's busy
 * and ignores more clicks. It isn't disabled, because that would drop keyboard focus.
 */
export function SubmitButton({ pendingLabel, busy, onClick, children, ...props }: SubmitButtonProps) {
  const waiting = useFormStatus().pending || busy;
  return (
    <Button
      type="submit"
      busy={waiting}
      aria-disabled={waiting || undefined}
      onClick={(event) => (waiting ? event.preventDefault() : onClick?.(event))}
      {...props}
    >
      {waiting ? (pendingLabel ?? children) : children}
    </Button>
  );
}
