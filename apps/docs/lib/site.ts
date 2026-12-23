import type { Metadata } from "next";

/** One place for the site's name, address and description (titles, social cards, sitemap). */
export const site = {
  name: "native",
  url: "https://native.neonanomaly.io",
  tagline: "HTML, finished.",
  description:
    "native is a design system for plain HTML: one CSS file that styles semantic elements, with no classes, no JavaScript and accessibility built in.",
  github: "https://github.com/neonanomalyio/native",
  npm: "https://www.npmjs.com/package/@neonanomaly/native",
  author: { name: "Neon Anomaly", url: "https://neonanomaly.io" },
};

/**
 * Metadata for one page: title, description, canonical address and the social card.
 * Next.js replaces openGraph and twitter as a whole, so each page sets them again here.
 */
export function pageMeta({
  title,
  description,
  path,
  absolute = false,
}: {
  title?: string;
  description?: string;
  path: string;
  /** Use the title as is, without " · native" (for titles that already name native). */
  absolute?: boolean;
}): Metadata {
  const fullTitle = !title ? `${site.name}: ${site.tagline}` : absolute ? title : `${title} · ${site.name}`;
  const desc = short(description ?? site.description);
  return {
    title: title && !absolute ? title : { absolute: fullTitle },
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description: desc,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc, images: ["/og.png"] },
  };
}

/** Search results show about 160 characters: keep whole sentences up to that. */
function short(text: string, max = 160): string {
  if (text.length <= max) return text;
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text];
  let out = "";
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  return (out || sentences[0]).trim();
}
