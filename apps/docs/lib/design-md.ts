import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const native = join(process.cwd(), "..", "..", "packages", "native");

/** packages/native/DESIGN.md, the file agents read. */
export const designMd = () => readFileSync(join(native, "DESIGN.md"), "utf8");

/** The example pages it links to, from packages/native/examples/. */
export const designExamples = readdirSync(join(native, "examples")).map((file) => {
  const text = readFileSync(join(native, "examples", file), "utf8");
  return { file, text, title: text.match(/^# (.+)$/m)?.[1] ?? file };
});
