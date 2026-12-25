import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

/** An add-on's gzipped size, such as "0.8 KB". */
export const addOnSize = (name: string) =>
  `${(gzipSync(readFileSync(`public/add-ons/${name}.css`)).length / 1024).toFixed(1)} KB`;
