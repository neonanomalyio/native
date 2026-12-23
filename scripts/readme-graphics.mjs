#!/usr/bin/env node
/**
 * The pictures in README.md, taken from the built docs so they always show the real thing.
 * Writes light and dark versions of each to .github/readme/.
 *
 *   hero        the home page's hero with the x-ray gliding over it (animated WebP, plays twice)
 *   hero-still  one frame of it, for people who prefer reduced motion
 *   diff        the same dialog in a component library and in native
 *   components  real controls, styled by native.css alone
 *   themes      the four theme cards
 *
 * Usage: pnpm --filter docs build && pnpm graphics   (needs ffmpeg with libwebp)
 */
import { execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";
import { chromium } from "playwright";

const root = resolve(import.meta.dirname, "..");
const site = join(root, "apps/docs/out");
const out = join(root, ".github/readme");
await mkdir(out, { recursive: true });

const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const server = createServer(async (req, res) => {
  let path = new URL(req.url, "http://x").pathname;
  if (path.endsWith("/")) path += "index.html";
  try {
    const body = await readFile(join(site, path));
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();

/** The area around an element, with even room on every side. */
const around = async (locator, x, y = x) => {
  const box = await locator.boundingBox();
  return { x: box.x - x, y: box.y - y, width: box.width + 2 * x, height: box.height + 2 * y };
};

async function open(path, scheme, css, scale = 2) {
  const page = await browser.newPage({ viewport: { width: 1056, height: 1600 }, colorScheme: scheme, deviceScaleFactor: scale });
  await page.clock.install();
  await page.goto(base + path);
  await page.addStyleTag({ content: `body > header, body > footer { display: none !important; } ${css}` });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function stills(scheme) {
  // A panel's own background, so the pictures sit on GitHub's page without a box around them.
  const shot = async (page, name, clip) => page.screenshot({ path: join(out, `${name}-${scheme}.png`), clip, fullPage: true, omitBackground: true });
  const clear = "html, body { background: none !important; }";

  const home = await open("/", scheme, `${clear}
    body > div[aria-hidden] { display: none !important; }
    /* Small enough for the longest line. */
    #content [aria-labelledby="diff"] pre { padding-inline: 1rem !important; font-size: 11.75px !important; }
    #content [aria-labelledby="diff"] h3 { padding-inline: 1rem !important; }
  `);
  await home.clock.runFor(500);
  await shot(home, "diff", await around(home.locator('section[aria-labelledby="diff"] > div'), 1));
  await shot(home, "themes", await around(home.locator('section[aria-labelledby="brand"] > ul'), 1));
  await home.close();

  const themes = await open("/themes/", scheme, `${clear}
    main > section > div { display: block !important; }
    main > section > div > form { display: none !important; }
    #theme-preview { grid-template: none !important; grid-auto-flow: row !important; grid-template-columns: repeat(3, 1fr) !important; overflow: visible !important; align-items: stretch !important; }
  `);
  // Six of the builder's cards, in two even rows.
  await themes.evaluate((names) => {
    const preview = document.getElementById("theme-preview");
    const cards = [...preview.children];
    preview.replaceChildren(...names.map((name) => cards.find((card) => card.querySelector("h2")?.textContent === name)));
  }, ["Create project", "Usage", "Notifications", "Invite your team", "Checkout", "Settings"]);
  await themes.clock.runFor(500);
  await shot(themes, "components", await around(themes.locator("#theme-preview"), 0));
  await themes.close();
}

/* The pointer's path over the hero: [seconds, x, y] as shares of the picture. */
const path = [[0, 0.1, 0.72], [1, 0.1, 0.72], [2.4, 0.22, 0.42], [3.2, 0.24, 0.44], [4.6, 0.66, 0.42], [5.4, 0.71, 0.585], [6.8, 0.71, 0.585], [8.2, 0.3, 0.72], [9.4, 0.3, 0.72]];
/* The x-ray is on between these times, so the picture starts and ends as the plain page. */
const xray = [0.8, 8.2];
const still = 6.4;
const at = (t) => {
  const i = Math.max(1, path.findIndex(([s]) => s >= t));
  const [[t0, x0, y0], [t1, x1, y1]] = [path[i - 1], path[i]];
  const k = Math.min(1, (t - t0) / (t1 - t0));
  const ease = k * k * (3 - 2 * k);
  return [x0 + (x1 - x0) * ease, y0 + (y1 - y0) * ease];
};

async function hero(scheme) {
  const fps = 25;
  const page = await open("/", scheme, `
    /* A card with clear corners, since GitHub's dark background isn't ours. */
    html, body { background: none !important; }
    main { padding: 0 !important; }
    main > section:first-child { max-inline-size: none !important; padding: 2.5rem !important; background: var(--bg); border: 1px solid var(--border); border-radius: 1rem; }
    main > section:first-child > div > :is(p:first-child, div) { display: none !important; }
  `, 1.5);
  const section = page.locator('section[aria-labelledby="hero"]');
  const box = await section.boundingBox();
  const clip = { x: 0, y: Math.round(box.y), width: 1056, height: 4 * Math.round(box.height / 4) };
  // Screenshots leave the pointer out, so draw the page's own cursor image where it is.
  await page.evaluate(() => {
    const cursor = Object.assign(new Image(), { id: "cursor" });
    cursor.style.cssText = "position:fixed;z-index:9;pointer-events:none;max-width:none";
    document.body.append(cursor);
  });
  const point = async (t) => {
    const [x, y] = at(t);
    const [px, py] = [clip.x + x * clip.width, clip.y + y * clip.height];
    await page.mouse.move(px, py);
    return [px, py];
  };
  const drawCursor = ([x, y]) =>
    page.evaluate(async ([x, y]) => {
      const cursor = document.getElementById("cursor");
      const match = getComputedStyle(document.elementFromPoint(x, y)).cursor.match(/url\("(.*?)"\) (\d+) (\d+)/s);
      cursor.hidden = !match;
      if (!match) return;
      if (cursor.src !== match[1]) { cursor.src = match[1]; await cursor.decode(); }
      cursor.style.left = `${x - match[2]}px`;
      cursor.style.top = `${y - match[3]}px`;
    }, [x, y]);

  const toggle = () => page.evaluate(() => document.getElementById("xray").click());
  await point(0);
  await toggle();
  await page.clock.runFor(4000);
  const frames = await mkdtemp(join(tmpdir(), "native-hero-"));
  const count = Math.round(path.at(-1)[0] * fps);
  for (let i = 0; i < count; i++) {
    if (xray.some((t) => Math.round(t * fps) === i)) await toggle();
    const p = await point(i / fps);
    await page.clock.runFor(1000 / fps);
    await drawCursor(p);
    await page.screenshot({ path: join(frames, `${String(i).padStart(4, "0")}.png`), clip, omitBackground: true });
  }
  await writeFile(join(out, `hero-still-${scheme}.png`), await readFile(join(frames, `${String(still * fps).padStart(4, "0")}.png`)));
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", join(frames, "%04d.png"),
    "-c:v", "libwebp_anim", "-quality", "82", "-compression_level", "5", "-loop", "2", join(out, `hero-${scheme}.webp`)]);
  await rm(frames, { recursive: true });
  await page.close();
}

await Promise.all(["light", "dark"].flatMap((scheme) => [stills(scheme), hero(scheme)]));
await browser.close();
server.close();
