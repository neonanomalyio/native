/**
 * The native mark: the CSS box model drawn as a diamond. Margin (dashed), border, content.
 * Decorative next to the word "native", so it's hidden from assistive tech.
 */
export function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 96 96">
      <path d="M48 3 93 48 48 93 3 48Z" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" strokeDasharray="7 5"/>
      <path d="M48 21 75 48 48 75 21 48Z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round"/>
      <path d="M48 37 59 48 48 59 37 48Z" fill="currentColor"/>
    </svg>
  );
}
