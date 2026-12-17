import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { comparisons } from "@/content/compare";
import { patterns } from "@/content/patterns";
import { site } from "@/lib/site";

const guides = ["/", "/getting-started/", "/customizing/", "/colors/", "/tokens/", "/not-native/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...guides,
    ...patterns.map((p) => `/components/${p.slug}/`),
    ...comparisons.map((c) => `/compare/${c.slug}/`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
