import data from "web-features/data.json";

// The JSON directly: the package's index reads it from disk, which the bundler can't follow.
type Data = {
  browsers: Record<string, { releases: { version: string; date: string }[] }>;
  features: Record<string, { kind: string; status?: { support: Record<string, string | undefined> } }>;
};
const { browsers: releases, features } = data as unknown as Data;
import { needs } from "@/content/support";

export const browsers = [
  { id: "chrome", name: "Chrome" },
  { id: "edge", name: "Edge" },
  { id: "firefox", name: "Firefox" },
  { id: "safari", name: "Safari" },
] as const;

export type Status = "supported" | "fallback" | "unsupported";
export const statusLabel: Record<Status, string> = {
  supported: "Supported",
  fallback: "Uses fallback",
  unsupported: "Unsupported",
};

const num = (v: string) => parseFloat(v.replace(/^≤/, ""));

/** The newest stable release of a browser in the web-features data. */
function current(id: string) {
  const today = new Date().toISOString().slice(0, 10);
  const shipped = releases[id].releases.filter((r) => r.date <= today);
  return num(shipped[shipped.length - 1].version);
}

/** The version a browser shipped a feature in, or null if it hasn't. */
function since(feature: string, browser: string): number | null {
  const f = features[feature];
  if (!f || f.kind !== "feature") throw new Error(`Unknown web-features id: ${feature}`);
  const v = f.status?.support[browser];
  return v && num(v) <= current(browser) ? num(v) : null;
}

/** Status per browser for a component, and the version it reached that status in. */
export function supportFor(slug: string) {
  const { core = [], enhance: notes = {} } = needs[slug] ?? {};
  const enhance = Object.keys(notes);
  return browsers.map(({ id, name }) => {
    const coreSince = core.map((f) => since(f, id));
    const enhanceSince = enhance.map((f) => since(f, id));
    const status: Status = coreSince.includes(null) ? "unsupported" : enhanceSince.includes(null) ? "fallback" : "supported";
    const counted = status === "supported" ? [...coreSince, ...enhanceSince] : coreSince;
    const version = counted.length && status !== "unsupported" ? Math.max(...(counted as number[])) : null;
    // What a browser without some enhancement shows instead, each note once.
    const note = [...new Set(enhance.filter((_, i) => enhanceSince[i] === null).map((f) => notes[f]))].join(". ");
    return { id, name, status, version, note };
  });
}

const rank: Status[] = ["supported", "fallback", "unsupported"];
/** The weakest status in a list: one fallback makes the whole component "Uses fallback". */
export function worstStatus(statuses: Status[]): Status {
  return rank[Math.max(...statuses.map((s) => rank.indexOf(s)))];
}
