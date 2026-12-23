import { site } from "@/lib/site";

/**
 * The repo's star count, read once at build time (the docs are a static export,
 * so it refreshes on every deploy). GITHUB_TOKEN is used when present, which the
 * Pages workflow passes in. Returns null when GitHub can't be reached.
 */
export async function getStars(): Promise<number | null> {
  const repo = site.github.replace("https://github.com/", "");
  const token = process.env.GITHUB_TOKEN;
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      cache: "force-cache",
    });
    if (!res.ok) return null;
    const count: unknown = ((await res.json()) as { stargazers_count?: unknown }).stargazers_count;
    return typeof count === "number" ? count : null;
  } catch {
    return null;
  }
}

/** 950 → "950", 1234 → "1.2k", 12345 → "12k". */
export const formatStars = (n: number) =>
  n < 1000 ? String(n) : n < 10000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : `${Math.round(n / 1000)}k`;
