import { readFileSync } from "node:fs";
import { join } from "node:path";

/** packages/native/DESIGN.md, the file agents read. The library's build fills in its tokens. */
export const designMd = () => readFileSync(join(process.cwd(), "..", "..", "packages", "native", "DESIGN.md"), "utf8");
