import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/* The sprite's hash is in its address, so a browser never pairs a new page with an old cached sprite. */
const hash = createHash("sha256").update(readFileSync("public/icons.svg")).digest("hex").slice(0, 8);

/** The address of an icon in the sprite, for <use href>. */
export const icon = (name: string) => `/icons.svg?${hash}#${name}`;
