import { Shell } from "@/components/Shell";
import { patternsByGroup } from "@/content/patterns";

export default function Home() {
  return (
    <Shell current="/">
      <hgroup>
        <h1>Write HTML. Get a design system.</h1>
        <p>
          No classes, no JavaScript, no components to install. Just the elements you already
          know, styled and accessible.
        </p>
      </hgroup>
      <p>
        native is a small, utilitarian stylesheet for the elements browsers already ship: buttons, every kind of input, tables,{" "}
        <code>&lt;dialog&gt;</code>, <code>popover</code>, <code>&lt;details&gt;</code> and more.
      </p>
      <blockquote>
        <p>
          <strong>Goal:</strong> a non-scripted, accessible system that leans fully on native CSS,
          with no classes. Inspect a site built with native and you see plain HTML, not thousands
          of classes overriding each other. Everything is styled from real elements, attributes and
          ARIA states, and <code>data-*</code> is avoided wherever HTML or ARIA can say it.
        </p>
      </blockquote>
      <p>
        Each pattern comes with an honest accessibility contract: what the browser gives you for
        free, what you still have to add, and what happens in browsers that don't support it yet.
      </p>
      <p>
        <a href="/getting-started/">Get started</a>
      </p>

      <h2>Principles</h2>
      <ul>
        <li>
          <article>
            <h3>No classes</h3>
            <p>
              Styles hook onto elements, attributes like <code>open</code> and{" "}
              <code>required</code>, and ARIA states like <code>aria-current</code>. Layouts come
              from structure. Open the dev tools and you see plain HTML.
            </p>
          </article>
        </li>
        <li>
          <article>
            <h3>No JavaScript</h3>
            <p>
              The library ships zero script. Dialogs, popovers, accordions and tabs run on what the
              browser already does, so everything works before a single script loads.
            </p>
          </article>
        </li>
        <li>
          <article>
            <h3>Accessible by construction</h3>
            <p>
              The attribute assistive tech needs is the same one that does the styling, so the
              accessible markup is the only markup that looks right.
            </p>
          </article>
        </li>
      </ul>
      <dl>
        <dt>Honest accessibility</dt>
        <dd>Every pattern says what is handled for you and what isn&apos;t.</dd>
        <dt>Progressive by default</dt>
        <dd>New features are layered on with @supports. Older browsers get a working baseline.</dd>
        <dt>Yours to override</dt>
        <dd>Cascade layers and custom properties mean your own CSS always wins.</dd>
      </dl>

      <h2>Patterns</h2>
      {patternsByGroup().map(({ group, items }) => (
        <section key={group} aria-label={group}>
          <h3>{group}</h3>
          <ul>
            {items.map((p) => (
              <li key={p.slug}>
                <a href={`/patterns/${p.slug}/`}>{p.title}</a>: {p.summary}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <h2>This site</h2>
      <p>
        These docs are styled only by native. There is no other stylesheet. If something looks
        off here, it's a bug in the library.
      </p>
    </Shell>
  );
}
