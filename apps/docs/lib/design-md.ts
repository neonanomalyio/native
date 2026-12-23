import { readFileSync } from "node:fs";
import { join } from "node:path";

/** packages/native/DESIGN.md, the file agents read. */
export const designMd = () => readFileSync(join(process.cwd(), "..", "..", "packages", "native", "DESIGN.md"), "utf8");
