/**
 * Docs only: "Hide code" at the end of a long block would leave you far down the page,
 * so closing one brings its top back into view.
 */
export const foldScript = `document.querySelectorAll('details:has(> summary + pre)').forEach((block) => {
  block.addEventListener('toggle', () => {
    if (!block.open && block.getBoundingClientRect().top < 0) block.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
});`;
