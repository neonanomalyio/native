// Concatenate src/*.css (in filename order) into dist/native.css, and copy each optional add-on beside it.
import { readdir, readFile, mkdir, rm, writeFile } from "node:fs/promises";

const src = new URL("./src/", import.meta.url);
const dist = new URL("./dist/", import.meta.url);
const files = (await readdir(src)).filter((f) => f.endsWith(".css")).sort();
const parts = await Promise.all(files.map((f) => readFile(new URL(f, src), "utf8")));
const { version } = JSON.parse(await readFile(new URL("./package.json", import.meta.url), "utf8"));

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await writeFile(
  new URL("native.css", dist),
  `/*! @neonanomaly/native v${version} | MIT | https://github.com/neonanomalyio/native */\n` + parts.join("\n"),
);
console.log(`dist/native.css <- ${files.join(", ")}`);

// Add-ons: one file each, loaded after native.css by the apps that want them.
const addons = new URL("./addons/", import.meta.url);
const names = (await readdir(addons)).filter((f) => f.endsWith(".css")).sort();
for (const f of names) {
  const css = await readFile(new URL(f, addons), "utf8");
  await writeFile(new URL(f, dist), `/*! @neonanomaly/native/${f} v${version} | MIT */\n` + css);
}
console.log(`dist/ <- ${names.join(", ")}`);
