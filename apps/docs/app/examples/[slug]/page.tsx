import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { examples, getExample } from "@/content/examples";
import { pageMeta, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return examples.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const example = getExample(slug);
  if (!example) return {};
  return pageMeta({
    title: `${example.title} example`,
    description: example.summary,
    path: `/examples/${slug}/`,
  });
}

/** The examples live at the repo root; the docs build runs from apps/docs. */
const read = (slug: string, file: string) =>
  readFileSync(join(process.cwd(), "..", "..", "examples", slug, file), "utf8").trimEnd();

export default async function ExamplePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const example = getExample(slug);
  if (!example) notFound();

  const folder = `${site.github}/tree/main/examples/${slug}`;
  const sandbox = `https://codesandbox.io/s/github/neonanomalyio/native/tree/main/examples/${slug}`;

  return (
    <Shell current={`/examples/${slug}/`}>
      <hgroup>
        <h1>{example.title}</h1>
        <p>{example.summary}</p>
      </hgroup>

      <figure>
        <iframe
          src={`/demos/${slug}/`}
          title={`${example.title} example, styled by native.css alone`}
          loading="lazy"
          height={example.height}
        />
        <figcaption>
          Styled by native.css and nothing else.{" "}
          <a href={`/demos/${slug}/`}>Open the page</a> · <a href={folder}>Source on GitHub</a> ·{" "}
          <a href={sandbox}>Open in CodeSandbox</a>
        </figcaption>
      </figure>

      <h2>How it was made</h2>
      <ul>
        {example.how.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      <h2>Source</h2>
      {example.sources.map(({ file }) => (
        <section key={file} aria-labelledby={`src-${file.replace(/\W/g, "-")}`}>
          <h3 id={`src-${file.replace(/\W/g, "-")}`}>
            <a href={`${folder}/${file}`}>{file}</a>
          </h3>
          <pre tabIndex={0}>
            <code>{read(slug, file)}</code>
          </pre>
        </section>
      ))}
    </Shell>
  );
}
