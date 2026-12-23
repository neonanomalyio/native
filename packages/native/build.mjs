// Concatenate src/*.css (in filename order) into dist/native.css, and write its tokens into DESIGN.md.
import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { designMd } from "./design.mjs";

const src = new URL("./src/", import.meta.url);
const dist = new URL("./dist/", import.meta.url);
const files = (await readdir(src)).filter((f) => f.endsWith(".css")).sort();
const parts = await Promise.all(files.map((f) => readFile(new URL(f, src), "utf8")));
const { version } = JSON.parse(await readFile(new URL("./package.json", import.meta.url), "utf8"));

await mkdir(dist, { recursive: true });
await writeFile(
  new URL("native.css", dist),
  `/*! @neonanomaly/native v${version} | MIT | https://github.com/neonanomalyio/native */\n` + parts.join("\n"),
);
await writeFile(new URL("./DESIGN.md", import.meta.url), designMd());
console.log(`dist/native.css <- ${files.join(", ")}`);
