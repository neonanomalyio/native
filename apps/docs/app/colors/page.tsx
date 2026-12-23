import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { Chip, Contents } from "@/components/Guide";
import { pageMeta } from "@/lib/site";
import { contrast, schemes, toHex } from "@/lib/tokens";

export const metadata: Metadata = pageMeta({
  title: "Colors",
  description: "native's color roles, status colors and neutral palette, in light and dark mode, with their contrast ratios.",
  path: "/colors/",
});

/* What native paints with. Values come from the library source, see lib/tokens.ts. */
const roles: [name: string, use: string][] = [
  ["--bg", "Page background"],
  ["--fg", "Text"],
  ["--surface", "Code, hover and pressed fills"],
  ["--muted", "Secondary text and captions"],
  ["--border", "Dividers, cards and table rows"],
  ["--border-strong", "Field outlines"],
  ["--accent", "Primary buttons"],
  ["--accent-fg", "Text on the accent"],
];

const status: [name: string, use: string][] = [
  ["--danger", "Errors and destructive buttons"],
  ["--warning", "Meters past their limit"],
  ["--success", "Meters in their good range"],
  ["--info", "Yours to use; native doesn't"],
];

/* The neutral scale. Each shade is an achromatic oklch() lightness. */
const palette = [
  { name: "White", color: "oklch(1 0 0)", use: "Light background" },
  { name: "Neutral 100", color: "oklch(0.97 0 0)", use: "Light muted fills" },
  { name: "Neutral 200", color: "oklch(0.922 0 0)", use: "Light hairlines" },
  { name: "Neutral 400", color: "oklch(0.708 0 0)", use: "Muted text, dark mode" },
  { name: "Neutral 600", color: "oklch(0.53 0 0)", use: "Muted text, light mode" },
  { name: "Neutral 800", color: "oklch(0.269 0 0)", use: "Dark muted fills" },
  { name: "Neutral 900", color: "oklch(0.205 0 0)", use: "Primary buttons, light mode" },
  { name: "Neutral 950", color: "oklch(0.145 0 0)", use: "Dark background, light text" },
];

/* The pairs that have to pass WCAG 2.2: 4.5:1 for text (1.4.3), 3:1 for control outlines (1.4.11). */
const pairs: [label: string, front: string, back: string, needs: number][] = [
  ["Text", "--fg", "--bg", 4.5],
  ["Text on a muted fill", "--fg", "--surface", 4.5],
  ["Secondary text", "--muted", "--bg", 4.5],
  ["Secondary text on a muted fill", "--muted", "--surface", 4.5],
  ["Primary button", "--accent-fg", "--accent", 4.5],
  ["Danger", "--danger", "--bg", 4.5],
  ["Warning", "--warning", "--bg", 4.5],
  ["Success", "--success", "--bg", 4.5],
  ["Info", "--info", "--bg", 4.5],
  ["Field outline", "--border-strong", "--bg", 3],
];

const ratios = pairs.map(([label, front, back, needs]) => {
  const [f, b] = [schemes(front), schemes(back)];
  const [light, dark] = [contrast(f.light, b.light), contrast(f.dark, b.dark)];
  // The page promises these pass, so a build where one doesn't is a bug in the tokens.
  if (Math.min(light, dark) < needs) throw new Error(`${front} on ${back} is under ${needs}:1`);
  return { label, front, back, needs, light, dark };
});
/** Rounded down, so a ratio never reads better than it is. */
const ratio = (n: number) => `${(Math.floor(n * 10) / 10).toFixed(1)}:1`;

function Roles({ rows, label }: { rows: [string, string][]; label: string }) {
  return (
    <table aria-labelledby={label}>
      <thead>
        <tr>
          <th scope="col">Token</th>
          <th scope="col">Light</th>
          <th scope="col">Dark</th>
          <th scope="col">Used for</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, use]) => {
          const { light, dark } = schemes(name);
          return (
            <tr key={name}>
              <th scope="row">
                <code>{name}</code>
              </th>
              <td>
                <Chip fill={light} width={20} height={20} /> {light}
              </td>
              <td>
                <Chip fill={dark} width={20} height={20} /> {dark}
              </td>
              <td>{use}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/*
 * The same markup in each scheme, each in its own document. The scheme comes from
 * <meta name="color-scheme">, which native honors: no class, no style attribute.
 */
function sample(scheme: "light" | "dark") {
  const title = scheme === "light" ? "Light mode" : "Dark mode";
  return `<!doctype html><html lang="en"><head><meta name="color-scheme" content="${scheme}"><link rel="stylesheet" href="../native.css"><title>${title}</title></head><body><main><p><strong>${title}</strong></p><p>Body text in <code>--fg</code>, with <a href="#">a link</a>.</p><p><small>Small print for captions and hints.</small></p><form action="#"><button>Primary</button> <button type="button">Default</button></form></main></body></html>`;
}

function Sample({ scheme }: { scheme: "light" | "dark" }) {
  return <iframe title={`${scheme === "light" ? "Light" : "Dark"} mode sample`} srcDoc={sample(scheme)} height="230" />;
}

export default function Colors() {
  return (
    <Shell current="/colors/">
      <hgroup>
        <h1>Colors</h1>
        <p>Grays with no hue, so nothing tints your content, and a few colors that only appear when they mean something.</p>
      </hgroup>
      <Contents
        items={[
          ["roles", "Roles"],
          ["status", "Status"],
          ["modes", "Light and dark"],
          ["contrast", "Contrast"],
          ["palette", "Palette"],
        ]}
      />

      <section aria-labelledby="roles">
        <h2 id="roles">Roles</h2>
        <p>Use these in your CSS. Each one is a token that already has a light and a dark side.</p>
        <Roles rows={roles} label="roles" />
      </section>

      <section aria-labelledby="status">
        <h2 id="status">Status</h2>
        <p>Each is darker in light mode and lighter in dark mode, so it stays readable as text.</p>
        <Roles rows={status} label="status" />
      </section>

      <section aria-labelledby="modes">
        <h2 id="modes">Light and dark</h2>
        <p>
          Pages follow the reader&apos;s system setting. To choose one, add{" "}
          <code>&lt;meta name=&quot;color-scheme&quot; content=&quot;dark&quot;&gt;</code>. To flip one
          area, set <code>color-scheme</code> on it in CSS and every token inside follows.
        </p>
        <ul>
          <li><figure><Sample scheme="light" /></figure></li>
          <li><figure><Sample scheme="dark" /></figure></li>
        </ul>
      </section>

      <section aria-labelledby="contrast">
        <h2 id="contrast">Contrast</h2>
        <p>
          Every pair passes WCAG AA. The ratios are worked out from the stylesheet when these docs
          build, and the build stops if one falls short.
        </p>
        <table aria-labelledby="contrast">
          <thead>
            <tr>
              <th scope="col">Pair</th>
              <th scope="col">Light</th>
              <th scope="col">Dark</th>
              <th scope="col">Needs</th>
            </tr>
          </thead>
          <tbody>
            {ratios.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>{ratio(r.light)}</td>
                <td>{ratio(r.dark)}</td>
                <td>{r.needs}:1</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="palette">
        <h2 id="palette">Palette</h2>
        <p>The grays behind the roles, for when you need the raw values.</p>
        <ul>
          {palette.map((c) => (
            <li key={c.name}>
              <figure>
                <Chip fill={c.color} height={96} />
                <figcaption>
                  <strong>{c.name}</strong>
                  <br />
                  <code>{c.color}</code>
                  <br />
                  {toHex(c.color)}
                  <br />
                  {c.use}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
