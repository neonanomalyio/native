export interface Theme {
  /** Six hex digits, no #. */
  base: string;
  /** Six hex digits, no #. */
  accent: string;
  radius: string;
  density: string;
  font: string;
}

export interface ThemeEngine {
  /** Suggested base colors: hex (no #) to label. */
  bases: Record<string, string>;
  /** Suggested accents: hex (no #) to label. */
  accents: Record<string, string>;
  radii: string[];
  densities: Record<string, { label: string; control: string }>;
  fonts: Record<string, { label: string; stack: string }>;
  fallback: Theme;
  /** Normalizes "#ABC", "aabbcc" etc. to six lowercase hex digits, or null. */
  hex(value: string): string | null;
  /** Reads a theme hash (15 characters, or a legacy 5-letter one). Bad parts fall back to the default. */
  decode(hash: string): Theme;
  encode(theme: Theme): string;
  oklch(hex: string): { l: number; c: number; h: number };
  /** The custom properties a theme sets, as [property, value] pairs. */
  tokens(theme: Theme): [string, string][];
  /** The theme as a stylesheet to load after native.css. */
  css(theme: Theme): string;
}

export function themeEngine(): ThemeEngine;
