import { icon } from "@/lib/asset";
import { Source } from "@/components/Source";

/** The parts the guides share: a code block and a command to copy. */

/** A block of code. A single line gets the compact block with a copy button; `label` names that button. */
export function Code({ children, label }: { children: string; label?: string }) {
  if (children.trim().includes("\n")) return <Source>{children}</Source>;
  return <Line label={label ?? "code"}>{children}</Line>;
}

/** One shell command, after a prompt that isn't copied. */
export function Command({ children, label }: { children: string; label: string }) {
  return (
    <Line label={`${label} command`} prompt="$">
      {children}
    </Line>
  );
}

/** One line to copy. The button is shown by the copy script; without it the text is still selectable. */
function Line({ children, label, prompt }: { children: string; label: string; prompt?: string }) {
  return (
    <pre>
      {prompt && <span aria-hidden="true">{prompt}</span>}
      <code>{children}</code>
      <button type="button" aria-label={`Copy ${label}`} hidden suppressHydrationWarning>
        <svg aria-hidden="true">
          <use href={icon("copy")} />
        </svg>
      </button>
    </pre>
  );
}

/**
 * A color chip, drawn with SVG presentation attributes (no style attribute).
 * Decorative: the value is always in the text next to it.
 */
export function Chip({ fill, width = "100%", height }: { fill: string; width?: string | number; height: number }) {
  return (
    <svg width={width} height={height} aria-hidden="true" focusable="false">
      <rect x="0.5" y="0.5" width={typeof width === "number" ? width - 1 : "99%"} height={height - 1} rx="4" fill={fill} stroke="currentColor" strokeOpacity="0.25" />
    </svg>
  );
}
