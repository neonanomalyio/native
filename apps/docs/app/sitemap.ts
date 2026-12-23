import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { comparisons } from "@/content/compare";
import { examples } from "@/content/examples";
import { patterns } from "@/content/patterns";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/themes/",
    "/components/",
    ...guides.map((g) => g.href),
    ...patterns.map((p) => `/components/${p.slug}/`),
    ...examples.map((e) => `/examples/${e.slug}/`),
    ...comparisons.map((c) => `/compare/${c.slug}/`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
