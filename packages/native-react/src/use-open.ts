import { useEffect, useReducer, useRef, type RefObject } from "react";

export type OpenProps = {
  /** Whether it's open. Leave it out to let the browser keep track. */
  open?: boolean;
  /** Opens it when it first appears. */
  defaultOpen?: boolean;
  /** Called after it opens or closes, however that happened: a button, Escape or a click outside. */
  onOpenChange?: (open: boolean) => void;
};

/**
 * Keeps an element the browser opens and closes by itself in step with React. The browser
 * changes it first and React hears about it. If `open` then says otherwise, it's put back.
 */
export function useOpen<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { open, defaultOpen, onOpenChange }: OpenProps,
  { isOpen, setOpen, watch }: {
    isOpen: (el: T) => boolean;
    setOpen: (el: T, open: boolean) => void;
    /** Calls back whenever the element opens or closes, and returns how to stop. */
    watch: (el: T, changed: () => void) => () => void;
  },
) {
  const [changes, changed] = useReducer((n: number) => n + 1, 0);
  const latest = useRef({ open, onOpenChange });
  const known = useRef(false);

  useEffect(() => {
    latest.current = { open, onOpenChange };
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    known.current = isOpen(el);
    const stop = watch(el, () => {
      const now = isOpen(el);
      if (now === known.current) return;
      known.current = now;
      if (now === latest.current.open) return; // React asked for this one.
      latest.current.onOpenChange?.(now);
      changed();
    });
    if (defaultOpen && !isOpen(el)) setOpen(el, true);
    return stop;
    // The helpers are constants, and defaultOpen only counts once.
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (el && open !== undefined && open !== isOpen(el)) setOpen(el, open);
  }, [open, changes]);
}
