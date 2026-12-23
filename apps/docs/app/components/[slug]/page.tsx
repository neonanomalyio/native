import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { notFound } from "next/navigation";
import { Example } from "@/components/Example";
import { getPattern, patterns } from "@/content/patterns";
import { TestResults } from "@/components/TestResults";
import { statusLabel, supportFor, worstStatus } from "@/lib/support";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return patterns.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pattern = getPattern((await params).slug);
  const slug = (await params).slug;
  return pageMeta({ title: pattern?.title, description: pattern?.summary, path: `/components/${slug}/` });
}

export default async function PatternPage({ params }: Props) {
  const pattern = getPattern((await params).slug);
  if (!pattern) notFound();

  return (
    <Shell current={`/components/${pattern.slug}/`}>
      <hgroup>
        <p>
          <code>{pattern.element}</code>
        </p>
        <h1>{pattern.title}</h1>
        <p>{pattern.summary}</p>
      </hgroup>

      {pattern.sections ? (
        <>
          <nav aria-label="On this page">
            <ul>
              {pattern.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          {pattern.sections.map((section) => (
            <section key={section.id} aria-labelledby={section.id}>
              <h2 id={section.id}>{section.title}</h2>
              {section.intro && <div dangerouslySetInnerHTML={{ __html: section.intro }} />}
              <Example html={section.html} label={section.title} live={section.live} />
            </section>
          ))}
        </>
      ) : (
        <>
          {/* Hidden from view, kept for screen readers and the heading outline (demos use h3). */}
          <h2 id="example">Example</h2>
          <Example html={pattern.html ?? ""} label={pattern.title} live={pattern.live} />
        </>
      )}

      <div>
        <section aria-labelledby="browser-gives">
          <h2 id="browser-gives">What the browser gives you</h2>
          <ul>
            {pattern.free.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="you-add">
          <h2 id="you-add">What you add</h2>
          <ul>
            {pattern.add.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      {(() => {
        const rows = supportFor(pattern.slug);
        const worst = worstStatus(rows.map((r) => r.status));
        return (
          // A closed card like Test results: the summary shows the weakest status across browsers.
          <details>
            <summary>
              <h2 id="browser-support">Browser support</h2>
              <data value={worst}>{statusLabel[worst]}</data>
            </summary>
            <table>
              <thead>
                <tr>
                  <th scope="col">Browser</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((b) => (
                  <tr key={b.id}>
                    <th scope="row">{b.name}</th>
                    <td>
                      <data value={b.status}>{statusLabel[b.status]}</data>
                      {b.note && <small>{b.note}.</small>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        );
      })()}

      <TestResults slug={pattern.slug} />
    </Shell>
  );
}
