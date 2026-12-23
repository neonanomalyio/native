import { icon } from "@/lib/icons";

/** The parts the guides share: a page's contents list, a code block and a command to copy. */

export function Contents({ items }: { items: readonly (readonly [id: string, label: string])[] }) {
  return (
    <nav aria-label="On this page">
      <ul>
        {items.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Code({ children }: { children: string }) {
  return (
    <pre tabIndex={0}>
      <code>{children}</code>
    </pre>
  );
}

/** One shell command. The copy button is shown by the copy script; without it the text is still selectable. */
export function Command({ children, label }: { children: string; label: string }) {
  return (
    <pre>
      <code>{children}</code>
      <button type="button" aria-label={`Copy ${label} command`} hidden>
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
