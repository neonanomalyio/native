/**
 * Docs only: copy buttons on code snippets. The button ships hidden, so without
 * JavaScript the snippet is just selectable text (one click selects it all).
 */
export const copyScript = `document.querySelectorAll(':is(pre, figure) > button[hidden]').forEach((button) => {
  const use = button.querySelector('use');
  const label = button.getAttribute('aria-label');
  const icon = use.getAttribute('href');
  button.hidden = false;
  button.addEventListener('click', async () => {
    await navigator.clipboard.writeText(button.parentElement.querySelector(':scope > code, :scope > pre > code, :scope > details > pre > code').textContent);
    button.setAttribute('aria-label', 'Copied');
    use.setAttribute('href', icon.replace(/#.*/, '#check'));
    setTimeout(() => {
      button.setAttribute('aria-label', label);
      use.setAttribute('href', icon);
    }, 2000);
  });
});`;
