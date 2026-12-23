import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/**
 * The address of a file in public/, with a hash of its content. The host lets browsers keep
 * files for ten minutes, so without it a new page could load with the old stylesheet or icons.
 */
export const asset = (path: string) =>
  `${path}?${createHash("sha256").update(readFileSync(`public${path}`)).digest("hex").slice(0, 8)}`;

const sprite = asset("/icons.svg");

/** The address of an icon in the sprite, for <use href>. */
export const icon = (name: string) => `${sprite}#${name}`;
