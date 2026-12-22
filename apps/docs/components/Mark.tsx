/**
 * The native mark: the CSS box model drawn as a diamond. Margin (dashed), border, content.
 * Decorative next to the word "native", so it's hidden from assistive tech.
 */
export function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 96 96">
      <path d="M48 5 91 48 48 91 5 48Z" fill="none" stroke="currentColor" strokeWidth="8" strokeLinejoin="round" strokeDasharray="12.16 8.11" strokeDashoffset="6.08"/>
      <path d="M48 22 74 48 48 74 22 48Z" fill="none" stroke="currentColor" strokeWidth="9" strokeLinejoin="round"/>
      <path d="M48 38 58 48 48 58 38 48Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/>
    </svg>
  );
}
