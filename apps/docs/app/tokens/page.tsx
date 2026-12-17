import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const metadata: Metadata = pageMeta({
  title: "Tokens",
  description: "Every custom property in native: colors, type, spacing, sizes, radius and motion, and how to override them.",
  path: "/tokens/",
});

async function readTokens() {
  // Runs at build time only. The workspace package is linked into node_modules.
  const pkg = path.join(process.cwd(), "node_modules/@neonanomaly/native");
  const css = await readFile(path.join(pkg, "src/01-tokens.css"), "utf8");
  const root = css.slice(css.indexOf(":root"), css.indexOf("@media"));
  return [...root.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => ({
    name,
    value: value.trim(),
  }));
}

export default async function Tokens() {
  const tokens = await readTokens();
  return (
    <Shell current="/tokens/">
      <h1>Tokens</h1>
      <p>
        All tokens are custom properties on <code>:root</code>. Colors use{" "}
        <code>light-dark()</code>, so they follow the visitor&apos;s color scheme. This table is
        read from the library source at build time.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {tokens.map((t) => (
            <tr key={t.name}>
              <td><code>{t.name}</code></td>
              <td><code>{t.value}</code></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Shell>
  );
}
