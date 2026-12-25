import { useCallback, useRef, type Ref, type RefObject } from "react";

/** One ref for the component's own use that also fills in the caller's. */
export function useMergedRef<T>(outer: Ref<T> | undefined): [RefObject<T | null>, (node: T) => () => void] {
  const inner = useRef<T | null>(null);
  const attach = useCallback(
    (node: T) => {
      inner.current = node;
      const cleanup = typeof outer === "function" ? outer(node) : undefined;
      if (outer && typeof outer === "object") outer.current = node;
      return () => {
        inner.current = null;
        if (typeof outer === "function") {
          if (typeof cleanup === "function") cleanup();
          else outer(null);
        } else if (outer) outer.current = null;
      };
    },
    [outer],
  );
  return [inner, attach];
}
