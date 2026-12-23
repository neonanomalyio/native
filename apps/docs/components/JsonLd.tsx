import { site } from "@/lib/site";

/** Structured data for search engines (https://schema.org). Nothing on the page shows it. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replaceAll("<", "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** The page's place in the site, from the home page down. */
export function Breadcrumbs({ trail }: { trail: [name: string, path: string][] }) {
  const items = [[site.name, "/"], ...trail].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${site.url}${path}`,
  }));
  return <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: items }} />;
}
