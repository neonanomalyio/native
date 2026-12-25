"use client";

import { useState } from "react";
import { Button, type ButtonProps } from "./button.js";

export type ToggleButtonProps = Omit<ButtonProps, "aria-pressed"> & {
  /** Whether it's on. Leave it out to let the button keep its own state. */
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
};

/** A button that stays on until it's pressed again, like Bold in an editor. */
export function ToggleButton({ pressed, defaultPressed = false, onPressedChange, onClick, ...props }: ToggleButtonProps) {
  const [own, setOwn] = useState(defaultPressed);
  const on = pressed ?? own;
  return (
    <Button
      aria-pressed={on}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        setOwn(!on);
        onPressedChange?.(!on);
      }}
      {...props}
    />
  );
}
