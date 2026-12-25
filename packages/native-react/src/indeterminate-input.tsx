"use client";

import { useEffect, type ComponentPropsWithRef } from "react";
import { useMergedRef } from "./use-merged-ref.js";

/** HTML has no attribute for "some selected", so a script has to set it. */
export function IndeterminateInput({ indeterminate, ref, ...props }: ComponentPropsWithRef<"input"> & { indeterminate: boolean }) {
  const [input, attach] = useMergedRef(ref);
  // A click clears it, so set it again after every render.
  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  });
  return <input ref={attach} {...props} />;
}
