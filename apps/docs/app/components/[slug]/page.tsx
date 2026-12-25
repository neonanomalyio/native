import { Shell, type ContentsItem } from "@/components/Shell";
import type { Metadata } from "next";
import { componentSeo } from "@/content/seo";
import { comparisons } from "@/content/compare";
import { examples } from "@/content/examples";
import { pageMeta } from "@/lib/site";
import { Fragment } from "react";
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
  const { slug } = await params;
  return pageMeta(`/components/${slug}/`, componentSeo[slug]);
}

/** Where else on the site to see this component: the examples that use it, and the comparisons' dialog. */
function Related({ slug }: { slug: string }) {
  const used = examples.filter((e) => e.uses.includes(slug));
  const links = [
    used.length > 0 && { lead: "See it in a real page:", items: used.map((e) => [`/examples/${e.slug}/`, e.title]) },
    slug === "dialog" && { lead: "The same dialog in", items: comparisons.map((c) => [`/compare/${c.slug}/`, c.name]) },
  ].filter((l) => l !== false);
  return links.map(({ lead, items }) => (
    <p key={lead}>
      {lead}{" "}
      {items.map(([href, label], i) => (
        <Fragment key={href}>
          {i > 0 && (i === items.length - 1 ? " and " : ", ")}
          <a href={href}>{label}</a>
        </Fragment>
      ))}
      .
    </p>
  ));
}

export default async function PatternPage({ params }: Props) {
  const pattern = getPattern((await params).slug);
  if (!pattern) notFound();

  const contents: ContentsItem[] = [
    ...(pattern.sections?.map((s) => [s.id, s.title] as const) ?? [["example", "Example"] as const]),
    ["browser-gives", "What the browser gives you"],
    ["you-add", "What you add"],
    ["browser-support", "Browser support"],
    ["test-results", "Test results"],
  ];

  return (
    <Shell current={`/components/${pattern.slug}/`} contents={contents}>
      <hgroup>
        <p>
          <code>{pattern.element}</code>
        </p>
        <h1>{pattern.title}</h1>
        <p>{pattern.summary}</p>
      </hgroup>

      {pattern.sections ? (
        <>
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

      <Related slug={pattern.slug} />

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
