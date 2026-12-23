import { readFileSync } from "node:fs";
import { join } from "node:path";

/** native's tokens, read from the library source at build time so these docs can't drift from it. */
export const tokens: ReadonlyMap<string, string> = (() => {
  const css = readFileSync(join(process.cwd(), "node_modules/@neonanomaly/native/src/01-tokens.css"), "utf8");
  const root = css.slice(css.indexOf(":root"), css.indexOf("@media"));
  return new Map([...root.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));
})();

/** A token's value, with var() references followed. */
export function token(name: string): string {
  const value = tokens.get(name);
  if (!value) throw new Error(`native has no ${name} token`);
  const ref = value.match(/^var\((--[\w-]+)\)$/);
  return ref ? token(ref[1]) : value;
}

type RGB = [number, number, number];

/** oklch() or hex to sRGB, 0 to 1 (Björn Ottosson's OKLab), over a background when it is translucent. */
function rgb(color: string, over: RGB = [1, 1, 1]): RGB {
  if (color.startsWith("#")) return [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255) as RGB;
  const m = color.match(/^oklch\(([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+)%)?\)$/);
  if (!m) throw new Error(`Can't read the color ${color}`);
  const [L, C, H] = m.slice(1, 4).map(Number);
  const alpha = m[4] ? Number(m[4]) / 100 : 1;
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const n = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const linear = [
    4.0767416621 * l - 3.3077115913 * n + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * n - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * n + 1.707614701 * s,
  ];
  return linear.map((c, i) => {
    const x = Math.min(1, Math.max(0, c));
    const v = x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
    return v * alpha + over[i] * (1 - alpha);
  }) as RGB;
}

const hex = (c: RGB) => `#${c.map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("")}`.toUpperCase();

/** A color token's two sides as hex, the way each looks on its scheme's background. */
export function schemes(name: string): { light: string; dark: string } {
  const sides = (value: string) => value.match(/^light-dark\((.+?\)|#\w+), (.+)\)$/)?.slice(1) ?? [value, value];
  const [light, dark] = sides(token(name));
  const [bgLight, bgDark] = sides(token("--bg"));
  return { light: hex(rgb(light, rgb(bgLight))), dark: hex(rgb(dark, rgb(bgDark))) };
}

/** Any single color as hex. */
export const toHex = (color: string) => hex(rgb(color));

/** WCAG contrast ratio of two hex colors. */
export function contrast(a: string, b: string): number {
  const luminance = (h: string) => {
    const [r, g, bl] = rgb(h).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
