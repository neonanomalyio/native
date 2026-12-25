"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, IconButton } from "./button.js";
import { CloseIcon } from "./dialog.js";

export type ToastOptions = {
  /** One thing to do about it, like Undo. */
  action?: { label: ReactNode; onClick: () => void };
};
type Toast = ToastOptions & { message: ReactNode };

const listeners = new Set<(toast: Toast) => void>();

/**
 * Shows a message in the corner, in place of the last one. It needs a <Toaster /> on the page.
 * It stays until someone dismisses it, so nobody has to read against a timer.
 */
export function toast(message: ReactNode, options?: ToastOptions) {
  for (const show of listeners) show({ message, ...options });
}

export type ToasterProps = {
  dismissLabel?: string;
};

/** Where toasts appear. Add it once, in your root layout. */
export function Toaster({ dismissLabel = "Dismiss" }: ToasterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<Toast | null>(null);

  useEffect(() => {
    let frame = 0;
    const show = (next: Toast) => {
      const el = ref.current;
      if (!el) return;
      // Screen readers announce changes to a status that's already showing, so it opens empty
      // and gets its text a frame later.
      setCurrent(null);
      if (!el.matches(":popover-open")) el.showPopover();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setCurrent(next));
    };
    listeners.add(show);
    return () => {
      cancelAnimationFrame(frame);
      listeners.delete(show);
    };
  }, []);

  const dismiss = () => ref.current?.hidePopover();

  return (
    <div ref={ref} popover="manual" role="status">
      <span>{current?.message}</span>
      {current?.action && (
        <Button
          onClick={() => {
            current.action?.onClick();
            dismiss();
          }}
        >
          {current.action.label}
        </Button>
      )}
      <IconButton label={dismissLabel} onClick={dismiss}>
        <CloseIcon />
      </IconButton>
    </div>
  );
}
