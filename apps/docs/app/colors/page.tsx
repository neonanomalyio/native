import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Colors",
  description: "The neutral palette, status colors, and how they map to light and dark mode.",
  path: "/colors/",
});

type Swatch = { name: string; token: string; hex: string; use: string };

/* The neutral scale. Each shade is an achromatic oklch() lightness. */
const palette: Swatch[] = [
  { name: "White", token: "oklch(1 0 0)", hex: "#FFFFFF", use: "Light background" },
  { name: "Neutral 100", token: "oklch(0.97 0 0)", hex: "#F5F5F5", use: "Light muted fills" },
  { name: "Neutral 200", token: "oklch(0.922 0 0)", hex: "#E5E5E5", use: "Light hairlines" },
  { name: "Neutral 400", token: "oklch(0.708 0 0)", hex: "#A1A1A1", use: "Muted text, dark mode" },
  { name: "Neutral 600", token: "oklch(0.53 0 0)", hex: "#6C6C6C", use: "Muted text, light mode" },
  { name: "Neutral 800", token: "oklch(0.269 0 0)", hex: "#262626", use: "Dark muted fills" },
  { name: "Neutral 900", token: "oklch(0.205 0 0)", hex: "#171717", use: "Primary buttons, light mode" },
  { name: "Neutral 950", token: "oklch(0.145 0 0)", hex: "#0A0A0A", use: "Dark background, light text" },
];

const status: (Swatch & { light: string; dark: string })[] = [
  { name: "Success", token: "--success", hex: "#22C55E", light: "#15803D", dark: "#4ADE80", use: "Meters in their good range" },
  { name: "Warning", token: "--warning", hex: "#FFC857", light: "#88703E", dark: "#FFC857", use: "Meters past their limit" },
  { name: "Danger", token: "--danger", hex: "#E7000B", light: "#E7000B", dark: "#FF6467", use: "Errors, destructive actions, alerts" },
  { name: "Info", token: "--info", hex: "#084C61", light: "#084C61", dark: "#759BA7", use: "Status messages" },
];

/* Resolved values of each token, measured in the browser. */
const semantic = [
  { token: "--bg", light: "#FFFFFF", dark: "#0A0A0A", use: "Page background" },
  { token: "--fg", light: "#0A0A0A", dark: "#FAFAFA", use: "Text" },
  { token: "--accent", light: "#171717", dark: "#E5E5E5", use: "Primary buttons" },
  { token: "--surface", light: "#F5F5F5", dark: "#262626", use: "Code, hover, pressed, the tab track" },
  { token: "--muted", light: "#6C6C6C", dark: "#A1A1A1", use: "Secondary text, captions, focus rings" },
  { token: "--border", light: "#E5E5E5", dark: "#222222", use: "Hairlines: dividers, cards, table rows (white at 10% in dark mode)" },
  { token: "--border-strong", light: "#929292", dark: "#636363", use: "Field outlines (3:1)" },
];

function channels(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function luminance(hex: string) {
  const [r, g, b] = channels(hex).map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((hi + 0.05) / (lo + 0.05)).toFixed(2);
}

/**
 * A color chip, drawn with SVG presentation attributes (no style attribute).
 * Decorative: the hex value is always in the text next to it.
 */
function Chip({ fill, size = 96 }: { fill: string; size?: number }) {
  return (
    <svg width="100%" height={size} aria-hidden="true" focusable="false">
      <rect x="0.5" y="0.5" width="99%" height={size - 1} rx="4" fill={fill} stroke="currentColor" strokeOpacity="0.25" />
    </svg>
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
      <h1>Colors</h1>
      <p>
        A neutral oklch scale (after shadcn/ui&apos;s neutral theme) and three status colors. The
        semantic tokens use <code>light-dark()</code>, so they flip with the color scheme.
      </p>

      <nav aria-label="On this page">
        <ul>
          <li><a href="#palette">Palette</a></li>
          <li><a href="#status">Status</a></li>
          <li><a href="#modes">Modes</a></li>
          <li><a href="#semantic">Semantic tokens</a></li>
          <li><a href="#contrast">Contrast</a></li>
        </ul>
      </nav>

      <section aria-labelledby="palette">
        <h2 id="palette">Palette</h2>
        <p>Grays with no hue, so nothing tints your content. Light mode is near-black on white; dark mode is the reverse.</p>
        <ul>
          {palette.map((c) => (
            <li key={c.token}>
            <figure>
              <Chip fill={c.hex} />
              <figcaption>
                <strong>{c.name}</strong> <code>{c.token}</code>
                <br />
                {c.hex} · rgb({channels(c.hex).join(" ")})
                <br />
                {c.use}
              </figcaption>
            </figure>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="status">
        <h2 id="status">Status</h2>
        <p>
          Each status color is used as is where it reaches 4.5:1 against the background, and
          shifted just enough where it doesn&apos;t.
        </p>
        <ul>
          {status.map((c) => (
            <li key={c.token}>
            <figure>
              <Chip fill={c.hex} />
              <figcaption>
                <strong>{c.name}</strong> <code>{c.token}</code>
                <br />
                {c.hex} · rgb({channels(c.hex).join(" ")})
                <br />
                Light {c.light} · Dark {c.dark}
                <br />
                {c.use}
              </figcaption>
            </figure>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="modes">
        <h2 id="modes">Modes</h2>
        <p>
          The same markup in each scheme. A page picks one with{" "}
          <code>&lt;meta name=&quot;color-scheme&quot; content=&quot;dark&quot;&gt;</code>, and setting{" "}
          <code>color-scheme</code> on any element flips the tokens inside it, so a dark panel on a
          light page needs one line of CSS.
        </p>
        <ul>
          <li><figure><Sample scheme="light" /></figure></li>
          <li><figure><Sample scheme="dark" /></figure></li>
        </ul>
      </section>

      <section aria-labelledby="semantic">
        <h2 id="semantic">Semantic tokens</h2>
        <p>Use these in your CSS rather than the palette, so both schemes keep working.</p>
        <table>
          <thead>
            <tr>
              <th scope="col">Token</th>
              <th scope="col">Light</th>
              <th scope="col">Dark</th>
              <th scope="col">Used for</th>
            </tr>
          </thead>
          <tbody>
            {semantic.map((t) => (
              <tr key={t.token}>
                <th scope="row"><code>{t.token}</code></th>
                <td><Chip fill={t.light} size={24} /> {t.light}</td>
                <td><Chip fill={t.dark} size={24} /> {t.dark}</td>
                <td>{t.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="contrast">
        <h2 id="contrast">Contrast</h2>
        <p>Text needs 4.5:1 (WCAG 1.4.3). Field outlines and other UI parts need 3:1 (1.4.11).</p>
        <table>
          <thead>
            <tr>
              <th scope="col">Pair</th>
              <th scope="col">Ratio</th>
              <th scope="col">Use</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Text on background", "#0A0A0A", "#FFFFFF", "Text, light mode"],
              ["Text on background (dark)", "#FAFAFA", "#0A0A0A", "Text, dark mode"],
              ["Muted on muted fill", "#6C6C6C", "#F5F5F5", "Captions on code and tabs, light mode"],
              ["Muted on background (dark)", "#A1A1A1", "#0A0A0A", "Muted text, dark mode"],
              ["Muted on muted fill (dark)", "#A1A1A1", "#262626", "Captions on code and tabs, dark mode"],
              ["Field outline", "#929292", "#FFFFFF", "Field outlines, light mode"],
              ["Field outline (dark)", "#636363", "#0A0A0A", "Field outlines, dark mode"],
              ["Danger on background", "#E7000B", "#FFFFFF", "Error text, light mode"],
              ["Danger on background (dark)", "#FF6467", "#0A0A0A", "Error text, dark mode"],
              ["Info on background", "#084C61", "#FFFFFF", "Info, light mode"],
              ["Warning on background (dark)", "#FFC857", "#0A0A0A", "Warning, dark mode"],
            ].map(([label, a, b, use]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{contrast(a, b)}:1</td>
                <td>{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </Shell>
  );
}
