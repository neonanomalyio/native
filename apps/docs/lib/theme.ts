/**
 * The theme builder's engine lives in the package (@neonanomaly/native/theme), so
 * the page, its script and the CLI all build the same CSS from the same hash.
 * It is one self-contained function, so the page's script can reuse its source.
 */
import { themeEngine } from "@neonanomaly/native/theme";

export { themeEngine };

/**
 * The page's script: reads the form, restyles the preview, rewrites the CSS and
 * the share link, and keeps ?theme= in the address bar. Without it the page still
 * shows the default theme and its CSS.
 */
export const themeScript = `(() => {
  const E = (${themeEngine.toString()})();
  const form = document.querySelector('form[aria-label="Theme"]');
  if (!form) return;
  const sheet = new CSSStyleSheet();
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  const code = document.getElementById('theme-css');
  const init = document.getElementById('theme-init');
  // Each color is a hex text field with a swatch (a color input) laid over it.
  // The last valid hex wins while someone is still typing.
  const last = { ...E.fallback };
  const color = (name) => (last[name] = E.hex(form.elements[name].value) || last[name]);
  const swatch = (name) => form.elements[name].parentElement.querySelector('[type="color"]');
  const read = () => ({
    base: color('base'),
    accent: color('accent'),
    radius: form.elements.radius.value,
    density: form.elements.density.value,
    font: form.elements.font.value,
  });
  const apply = (t, push) => {
    const hash = E.encode(t);
    sheet.replaceSync('#theme-preview {' + E.tokens(t).map(([k, v]) => k + ': ' + v).join('; ') + '}');
    code.textContent = E.css(t);
    if (init) init.textContent = 'npx @neonanomaly/native init ' + hash;
    if (push) history.replaceState(null, '', '?theme=' + hash);
  };
  const start = E.decode(new URLSearchParams(location.search).get('theme') || '');
  for (const [name, value] of Object.entries(start)) form.elements[name].value = name === 'base' || name === 'accent' ? '#' + value : value;
  const syncSwatches = () => { for (const name of ['base', 'accent']) swatch(name).value = '#' + last[name]; };
  form.addEventListener('input', (event) => {
    const picked = event.target.type === 'color' && event.target.parentElement.querySelector('[name]');
    if (picked) picked.value = event.target.value;
    apply(read(), true);
    if (!picked) syncSwatches();
  });
  form.addEventListener('reset', () => setTimeout(() => { Object.assign(last, E.fallback); history.replaceState(null, '', location.pathname); apply(read(), false); syncSwatches(); }));
  apply(read(), false);
  syncSwatches();
})();`;
