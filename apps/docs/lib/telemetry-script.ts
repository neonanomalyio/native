/**
 * Docs only: product analytics with PostHog, cookieless.
 *
 * Off unless POSTHOG_KEY is set at build time (the deploy workflow passes a repo variable),
 * so local builds and forks send nothing. The library itself never ships this.
 *
 * Events come from what the page already is (elements, ARIA labels, commandfor),
 * so the DOM gets no tracking attributes. Autocapture and session recording are off:
 * only pageviews, page leaves and the handful of events below are sent.
 */
const key = process.env.POSTHOG_KEY || "";
const host = process.env.POSTHOG_HOST || "https://us.i.posthog.com";

export const telemetryEnabled = key !== "";

const assets = host.replace("://us.i.", "://us-assets.i.").replace("://eu.i.", "://eu-assets.i.");

export const telemetryScript = `(function(){
  var ph = window.posthog = window.posthog || [];
  if (ph.__SV) return;
  ph._i = [[${JSON.stringify(key)}, {
    api_host: ${JSON.stringify(host)},
    cookieless_mode: 'always',
    person_profiles: 'identified_only',
    capture_pageview: 'history_change',
    capture_pageleave: true,
    autocapture: false,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_flags: true
  }, 'posthog']];
  ph.__SV = 1;
  var queue = [];
  function track(name, props) {
    if (typeof ph.capture === 'function') ph.capture(name, props); else queue.push([name, props]);
  }
  var s = document.createElement('script');
  s.async = true;
  s.src = ${JSON.stringify(assets + "/static/array.js")};
  s.onload = function(){
    ph = window.posthog;
    queue.splice(0).forEach(function(e){ ph.capture(e[0], e[1]); });
  };
  document.head.appendChild(s);

  /* Capture phase, so the copy button's label is read before it flips to "Copied". */
  document.addEventListener('click', function(event){
    var el = event.target.closest && event.target.closest('a, button');
    if (!el) return;
    if (el.matches('button[aria-label^="Copy"]')) {
      var code = el.parentElement.querySelector(':scope > code, :scope > pre > code');
      var text = code ? code.textContent.trim() : '';
      track('code copied', { label: el.getAttribute('aria-label'), install: /^(npm|pnpm|yarn|npx|bun)\\b/.test(text), command: /^(npm|pnpm|yarn|npx|bun)\\b/.test(text) ? text.split('\\n')[0].slice(0, 120) : undefined });
    } else if (el.matches('button[commandfor="use-theme"][command="show-modal"]')) {
      track('theme use opened', { theme: new URLSearchParams(location.search).get('theme') || 'default' });
    } else if (el.matches('a[href]') && el.origin !== location.origin) {
      track('outbound link clicked', { href: el.href, host: el.hostname, text: (el.getAttribute('aria-label') || el.textContent).trim().slice(0, 80) });
    }
  }, true);

  /* Bubble phase, so the button has already switched. */
  document.addEventListener('click', function(event){
    if (event.target.closest && event.target.closest('#color-scheme')) track('color scheme changed', { scheme: document.documentElement.style.colorScheme || 'system' });
  });

  /* The Test results and Browser support cards on component pages. */
  document.addEventListener('toggle', function(event){
    var heading = event.target.matches('details') && event.target.open && event.target.querySelector(':scope > summary > :is(#test-results, #browser-support)');
    if (heading) track('component panel opened', { panel: heading.id });
  }, true);
})()`;
