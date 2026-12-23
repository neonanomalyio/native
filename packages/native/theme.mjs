/**
 * native's theme engine, shared by the docs' theme builder and the CLI.
 *
 * A theme hash is 15 characters: the base color and the accent as hex (6 each),
 * then one character each for radius, density and font.
 * "7373731717172ci" is native's default. The older 5-letter hashes ("nn2ci")
 * still decode. Keep this one self-contained function: the docs inline its source.
 */
export function themeEngine() {
  // Suggested colors. Any hex works; these are just starting points.
  const bases = {
    "737373": "Neutral",
    "78716c": "Stone",
    "71717a": "Zinc",
    "6b7280": "Gray",
    "64748b": "Slate",
  };
  const accents = {
    "171717": "Ink",
    "2563eb": "Blue",
    "7c3aed": "Violet",
    "16a34a": "Green",
    "ea580c": "Orange",
    "e11d48": "Rose",
  };
  const radii = ["0", "0.25rem", "0.375rem", "0.5rem", "0.75rem", "1rem"];
  const densities = {
    c: { label: "Compact", control: "2rem" },
    d: { label: "Comfortable", control: "2.25rem" },
    r: { label: "Roomy", control: "2.5rem" },
  };
  const fonts = {
    i: { label: "Inter", stack: '"Inter Variable", Inter, system-ui, sans-serif' },
    s: { label: "System", stack: "system-ui, sans-serif" },
    e: { label: "Serif", stack: "ui-serif, Georgia, serif" },
    m: { label: "Mono", stack: "ui-monospace, Menlo, monospace" },
  };

  const fallback = { base: "737373", accent: "171717", radius: "2", density: "c", font: "i" };
  // The first 5-letter hashes, by letter.
  const legacyBases = { n: "737373", s: "78716c", z: "71717a", g: "6b7280", l: "64748b" };
  const legacyAccents = { n: "171717", b: "2563eb", v: "7c3aed", g: "16a34a", o: "ea580c", r: "e11d48" };

  const isHex = (h) => /^[0-9a-f]{6}$/.test(h);
  const hex = (value) => {
    const h = String(value || "").trim().toLowerCase().replace(/^#/, "");
    const full = /^[0-9a-f]{3}$/.test(h) ? h.replace(/./g, "$&$&") : h;
    return isHex(full) ? full : null;
  };

  const decode = (input) => {
    const h = String(input || "").trim().toLowerCase();
    if (/^[nszgl][nbvgor][0-5][cdr][isem]$/.test(h)) {
      return { base: legacyBases[h[0]], accent: legacyAccents[h[1]], radius: h[2], density: h[3], font: h[4] };
    }
    const [b, a, r, d, f] = [h.slice(0, 6), h.slice(6, 12), h[12], h[13], h[14]];
    return {
      base: isHex(b) ? b : fallback.base,
      accent: isHex(a) ? a : fallback.accent,
      radius: r !== undefined && radii[Number(r)] !== undefined ? r : fallback.radius,
      density: d in densities ? d : fallback.density,
      font: f in fonts ? f : fallback.font,
    };
  };
  const encode = (t) => t.base + t.accent + t.radius + t.density + t.font;

  // Hex to OKLCH (Björn Ottosson's OKLab), so the CSS uses the same space as native.
  const oklch = (h) => {
    const lin = [0, 2, 4].map((i) => {
      const c = parseInt(h.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    const [r, g, b] = lin;
    const l = Math.cbrt(0.4122214708 * r + 0.5363137922 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    const C = Math.hypot(A, B);
    const H = C < 0.0001 ? 0 : (Math.atan2(B, A) * 180) / Math.PI;
    return { l: L, c: C, h: (H + 360) % 360 };
  };
  const round = (n, d = 3) => +n.toFixed(d);
  const color = (l, c, h) => `oklch(${round(l)} ${round(c)} ${round(h, 1)})`;

  // WCAG relative luminance of a hex color. White text needs it at 0.183 or lower for 4.5:1.
  const luminance = (h) => {
    const [r, g, b] = [0, 2, 4].map((i) => {
      const c = parseInt(h.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const white = "oklch(1 0 0)";
  const black = "oklch(0 0 0)";

  const tokens = (t) => {
    // The base only tints the neutrals: its hue, at a whisper of its chroma.
    const base = oklch(t.base);
    const tint = Math.min(base.c * 0.5, 0.03);
    const n = (l, k = 1) => color(l, tint * k, base.h);
    const ld = (light, dark) => `light-dark(${light}, ${dark})`;
    // The accent is the brand color itself in light mode, lifted for dark backgrounds.
    // A gray accent is ink: near-black in light, near-white in dark.
    const a = oklch(t.accent);
    const ink = a.c < 0.02;
    const darkL = Math.max(a.l, 0.72);
    // White text where it reaches 4.5:1, black where it doesn't: one of the two always does.
    const whiteText = 1.05 / (luminance(t.accent) + 0.05) >= 4.5;
    const onLight = whiteText ? white : black;
    const onDark = darkL > 0.65 ? "oklch(0.145 0 0)" : "oklch(0.985 0 0)";
    return [
      ["--bg", ld("oklch(1 0 0)", n(0.145))],
      ["--fg", ld(n(0.145), n(0.985, 0.3))],
      ["--surface", ld(n(0.97, 0.6), n(0.269))],
      ["--muted", ld(n(0.53), n(0.708))],
      ["--border", ld(n(0.922, 0.8), "oklch(1 0 0 / 10%)")],
      ["--border-strong", ld(n(0.66), n(0.5))],
      ["--accent", ink ? ld(n(0.205), n(0.922)) : ld(color(a.l, a.c, a.h), color(darkL, a.c, a.h))],
      ["--accent-fg", ink ? ld(n(0.985, 0.3), n(0.205)) : ld(onLight, onDark)],
      // Hover moves the button away from its text color, so the text only gets easier to read.
      ["--accent-hover", ink ? "var(--bg)" : ld(whiteText ? black : white, white)],
      ["--radius", radii[Number(t.radius)]],
      ["--control", densities[t.density].control],
      ["--font", fonts[t.font].stack],
    ];
  };

  const css = (t) =>
    [
      `/* Load after native.css. */`,
      `@layer native.tokens {`,
      `  :root {`,
      ...tokens(t).map(([k, v]) => `    ${k}: ${v};`),
      `  }`,
      `  @media (prefers-contrast: more) {`,
      `    :root { --muted: var(--fg); --border: var(--fg); }`,
      `  }`,
      `}`,
    ].join("\n");

  return { bases, accents, radii, densities, fonts, fallback, hex, decode, encode, oklch, tokens, css };
}
