import type { Metadata } from "next";
import type { Seo } from "@/content/seo";
import { asset } from "@/lib/asset";

/** One place for the site's name, address and description (titles, social cards, sitemap). */
export const site = {
  name: "native",
  url: "https://native.neonanomaly.io",
  tagline: "HTML, finished.",
  description:
    "native is a design system for any framework: one CSS file that styles semantic HTML, with no classes, no JavaScript and accessibility built in.",
  github: "https://github.com/neonanomalyio/native",
  npm: "https://www.npmjs.com/package/@neonanomaly/native",
  author: { name: "Neon Anomaly", url: "https://neonanomaly.io" },
};

/** The social card for a page: one per section, drawn by scripts/social-cards.mjs. */
function card(path: string) {
  if (path === "/") return { file: "/og.png", alt: `${site.name}: ${site.tagline}` };
  const section = ["components", "examples", "compare", "themes"].find((s) => path.startsWith(`/${s}/`)) ?? "docs";
  return { file: `/og/${section}.png`, alt: `${site.name}: ${section === "docs" ? "documentation" : section}` };
}

/**
 * Metadata for one page: title, description, canonical address and the social card.
 * Next.js replaces openGraph and twitter as a whole, so each page sets them again here.
 */
export function pageMeta(path: string, seo: Seo | undefined): Metadata {
  if (!seo) throw new Error(`${path} has no title and description in content/seo.ts`);
  const { description } = seo;
  const title = /\bnative\b/.test(seo.title) ? seo.title : `${seo.title} / ${site.name}`;
  // Search results cut longer ones off, and pad or replace shorter ones.
  if (title.length > 60) throw new Error(`${path}: the title is ${title.length} characters, over 60`);
  if (description.length < 110 || description.length > 160)
    throw new Error(`${path}: the description is ${description.length} characters, not 110 to 160`);

  const { file, alt } = card(path);
  const image = asset(file);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      url: path,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt }] },
  };
}
