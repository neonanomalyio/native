#!/usr/bin/env node
/**
 * The pictures shown when someone shares a link: one per section, in apps/docs/public/og/.
 * They match og.png, the home page's card. pageMeta() in apps/docs/lib/site.ts picks one by address.
 *
 * Usage: pnpm --filter docs build && pnpm social-cards
 */
import { mkdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { chromium } from "playwright";

const root = resolve(import.meta.dirname, "..");
const out = join(root, "apps/docs/public/og");
await mkdir(out, { recursive: true });

const cards = {
  docs: ["Documentation", "Add one stylesheet, in any framework or none."],
  components: ["Components", "For any framework. No classes. No JavaScript."],
  examples: ["Examples", "Real HTML from React, Next.js, Markdown and a CMS."],
  compare: ["How it compares", "native next to shadcn/ui, Radix, Bootstrap and more."],
  themes: ["Your brand, native.", "Pick colors, corners and a font. Run one command."],
};

const font = (await readFile(join(root, "apps/docs/public/fonts/inter-latin-wght-normal.woff2"))).toString("base64");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

for (const [name, [title, line]] of Object.entries(cards)) {
  await page.setContent(`<!doctype html><style>
    @font-face { font-family: Inter; font-weight: 100 900; src: url(data:font/woff2;base64,${font}); }
    body { margin: 0; background: #fff; color: #171717; font-family: Inter; }
    header, h1, p { position: absolute; left: 96px; margin: 0; white-space: nowrap; }
    header { top: 195px; display: flex; align-items: center; gap: 20px; font-size: 67px; font-weight: 600; line-height: 60px; letter-spacing: -0.045em; }
    /* The mark: a 12 by 12 checkerboard, top left filled. */
    i { width: 60px; height: 60px; background: repeating-conic-gradient(from 270deg, #171717 0 25%, transparent 0 50%) 0 0 / 10px 10px; }
    h1 { top: 312px; font-size: 76px; font-weight: 600; line-height: 92px; letter-spacing: -0.035em; }
    p { top: 408px; color: #666; font-size: 31px; line-height: 38px; }
  </style><header><i></i>native</header><h1>${title}</h1><p>${line}</p>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(out, `${name}.png`) });
}
await browser.close();
console.log(`social-cards: wrote ${Object.keys(cards).length} cards`);
