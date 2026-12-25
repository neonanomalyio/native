import { cloneElement, type ComponentPropsWithRef, type ReactElement } from "react";
import type { InvokerAttributes } from "./shared.js";

export type ButtonProps = ComponentPropsWithRef<"button"> &
  InvokerAttributes & {
    /** Shows a busy bar, and tells screen readers to wait. */
    busy?: boolean;
  };

/**
 * A button that does something. It has type="button", so it never sends a form by accident.
 * For the form's main action, use SubmitButton.
 */
export function Button({ type = "button", busy, ...props }: ButtonProps) {
  return <button type={type} aria-busy={busy || undefined} {...props} />;
}

export type IconButtonProps = Omit<ButtonProps, "aria-label" | "children"> & {
  /** What the button does. Screen readers say it, because an icon says nothing. */
  label: string;
  /** The icon, usually an <svg>. */
  children: ReactElement<{ "aria-hidden"?: boolean | "true" | "false" }>;
};

/** A button that shows only an icon. */
export function IconButton({ label, children, ...props }: IconButtonProps) {
  return (
    <Button aria-label={label} {...props}>
      <span aria-hidden="true">{cloneElement(children, { "aria-hidden": true })}</span>
    </Button>
  );
}
