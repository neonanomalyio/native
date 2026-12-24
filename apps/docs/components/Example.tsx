import { icon } from "@/lib/asset";

/**
 * Renders a live example and its source from the same string,
 * so what you see is exactly the markup you copy.
 */
export function Example({ html, label, live = true }: { html: string; label: string; live?: boolean }) {
  return (
    <figure>
      {live && <div role="group" aria-label={`${label} example`} dangerouslySetInnerHTML={{ __html: html }} />}
      <pre tabIndex={0}>
        <code>{html}</code>
      </pre>
      {/* Shown by the copy script; without JavaScript the code is still selectable. */}
      <button type="button" aria-label={`Copy ${label} code`} hidden suppressHydrationWarning>
        <svg aria-hidden="true">
          <use href={icon("copy")} />
        </svg>
      </button>
    </figure>
  );
}
