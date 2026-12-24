/** Longer blocks than this many lines start folded. */
const FOLD_AT = 12;

/**
 * A block of source code. A long one is a closed <details> that docs.css holds partly
 * open, so its first lines show under a "View code" button. Without that CSS it's an
 * ordinary <details>.
 */
export function Source({ children }: { children: string }) {
  const code = (
    <pre tabIndex={0}>
      <code>{children}</code>
    </pre>
  );
  if (children.trim().split("\n").length <= FOLD_AT) return code;
  return (
    <details>
      <summary>
        <span>View code</span>
        <span>Hide code</span>
      </summary>
      {code}
    </details>
  );
}
