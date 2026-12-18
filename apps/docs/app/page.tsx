import { Example } from "@/components/Example";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { patterns } from "@/content/patterns";

/* A small, real form: every control here is styled by native alone. */
const showcase = `<form>
  <label for="name">Project name</label>
  <input id="name" name="name" value="Marketing site" required>

  <label for="plan">Plan</label>
  <select id="plan" name="plan">
    <option>Hobby</option>
    <option selected>Pro</option>
    <option>Team</option>
  </select>

  <label><input type="checkbox" name="preview" checked> Deploy previews</label>

  <div>
    <button type="reset">Cancel</button>
    <button>Create project</button>
  </div>
</form>`;

/* Each number opens a hint with the specs behind it: on hover or focus where
   interest invokers work, on click everywhere else. */
const stats = [
  {
    key: "classes",
    value: "0",
    label: "classes to learn",
    spec: "Styles target elements, attributes and ARIA states, never class names. The docs build fails on any class, style or data-* attribute.",
  },
  {
    key: "js",
    value: "0",
    label: "lines of JavaScript",
    spec: "Dialogs, popovers, menus, tooltips and accordions run on dialog, popover, commandfor, interestfor and details. native.css ships no script.",
  },
  {
    key: "size",
    value: "13 KB",
    label: "gzipped, all of it",
    spec: "One stylesheet: 51 KB raw, 12.4 KB gzipped. Icons are inlined, and no font files ship with it.",
  },
  {
    key: "components",
    value: String(patterns.length),
    label: "components",
    spec: "Forms, overlays, navigation, layout, text, content and feedback. Each page lists what the browser gives you and what you add.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader section="home" current="/" />
      <main id="content" tabIndex={-1}>
        <section aria-labelledby="hero">
          <hgroup>
            <h1 id="hero">HTML, finished.</h1>
            <p>
              One stylesheet for any HTML, whatever renders it: static pages, server-rendered apps, React, Markdown or a
              CMS.
            </p>
          </hgroup>
          <div>
            <pre>
              <code>npm install @neonanomaly/native</code>
              <button type="button" aria-label="Copy install command" hidden>
                <svg aria-hidden="true">
                  <use href="/icons.svg#copy" />
                </svg>
              </button>
            </pre>
            <div>
              <a href="/getting-started/">Get started</a>
              <a href="/components/">Browse components</a>
            </div>
          </div>
        </section>

        <section aria-label="native in numbers">
          <dl>
            {stats.map((st) => {
              const id = `stat-${st.key}`;
              const invoker = { interestfor: id, commandfor: id, command: "toggle-popover" };
              const hint = { popover: "hint" } as Record<string, string>;
              return (
                <div key={st.key}>
                  <dt>
                    <button type="button" aria-describedby={id} {...invoker}>
                      {st.label}
                    </button>
                    <span id={id} role="tooltip" {...hint}>
                      {st.spec}
                    </span>
                  </dt>
                  <dd>{st.value}</dd>
                </div>
              );
            })}
          </dl>
        </section>

        <section aria-labelledby="see">
          <h2 id="see">No wrappers, no props, no build step.</h2>
          <Example html={showcase} label="Project form" />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
