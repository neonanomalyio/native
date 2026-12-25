import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { compareSeo } from "@/content/seo";
import { pageMeta } from "@/lib/site";
import { notFound } from "next/navigation";
import { comparisons, getComparison, nativeDialog } from "@/content/compare";
import { icon } from "@/lib/asset";

type Props = { params: Promise<{ slug: string }> };

/*
 * The native tooltip pattern: an icon button that opens a hint popover on
 * hover or focus (interestfor), or on click (command="toggle-popover") where
 * interest invokers aren't supported yet. aria-describedby reads it everywhere.
 */
function Tip({ id, label, text }: { id: string; label: string; text: string }) {
  const invoker = { interestfor: id, commandfor: id, command: "toggle-popover" };
  const hint = { popover: "hint" } as Record<string, string>;
  return (
    <>
      {" "}
      <button type="button" aria-label={label} aria-describedby={id} {...invoker}>
        <svg aria-hidden="true"><use href={icon("info")} /></svg>
      </button>
      <span id={id} role="tooltip" {...hint}>{text}</span>
    </>
  );
}

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return pageMeta(`/compare/${slug}/`, compareSeo[slug]);
}

export default async function ComparePage({ params }: Props) {
  const c = getComparison((await params).slug);
  if (!c) notFound();

  return (
    <Shell
      current={`/compare/${c.slug}/`}
      contents={[
        ["glance", "At a glance"],
        ["same-dialog", "The same dialog"],
        ["choose-them", `Choose ${c.name} when`],
        ["choose-native", "Choose native when"],
        ["both", "Using both"],
      ]}
    >
      <hgroup>
        <h1>native vs {c.name}</h1>
        <p>Two ways to get accessible UI. Which one fits depends on what you&apos;re building.</p>
      </hgroup>

      <figure>
        <blockquote>
          <p>{c.tagline}</p>
        </blockquote>
        <figcaption>
          <cite><a href={c.url}>{c.name}</a></cite>
        </figcaption>
      </figure>
      <p>{c.summary}</p>

      <h2 id="glance">At a glance</h2>
      <div role="region" aria-labelledby={`${c.slug}-glance`} tabIndex={0}>
        <table>
          <caption id={`${c.slug}-glance`}>native and {c.name} compared</caption>
          <thead>
            <tr>
              <th scope="col">Topic</th>
              <th scope="col">native</th>
              <th scope="col">{c.name}</th>
            </tr>
          </thead>
          <tbody>
            {c.glance.map(([topic, ours, theirs, tip]) => (
              <tr key={topic}>
                <th scope="row">{topic}</th>
                <td>
                  {ours}
                  {tip && <Tip id={`${c.slug}-${topic.toLowerCase().replace(/\W+/g, "-")}-tip`} label={`More about: ${ours}`} text={tip} />}
                </td>
                <td>{theirs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="same-dialog">The same dialog</h2>
      <p>A confirmation dialog in each, trimmed to the essentials.</p>
      <div>
        <section aria-labelledby="their-dialog">
          <h3 id="their-dialog">{c.name}</h3>
          <pre tabIndex={0}>
            <code>{c.theirDialog.code}</code>
          </pre>
        </section>
        <section aria-labelledby="native-dialog">
          <h3 id="native-dialog">native</h3>
          <pre tabIndex={0}>
            <code>{nativeDialog}</code>
          </pre>
        </section>
      </div>

      <div>
        <section aria-labelledby="choose-them">
          <h2 id="choose-them">Choose {c.name} when</h2>
          <ul>
            {c.theirs.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="choose-native">
          <h2 id="choose-native">Choose native when</h2>
          <ul>
            {c.ours.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      </div>

      <h2 id="both">Using both</h2>
      <p>{c.together}</p>

      <p>
        <small>
          Details about {c.name} come from <a href={c.url}>its own site</a>, checked December
          2026. If something has changed, tell us on{" "}
          <a href="https://github.com/neonanomalyio/native">GitHub</a>.
        </small>
      </p>
    </Shell>
  );
}
