/*
 * Home page only. X-ray: a liquid window that shows each element without its styles.
 *
 * Every element is copied into a shadow root, where the page's stylesheets don't reach, and the
 * copy is laid exactly over the original. The whole layer of copies is clipped to a blob made of
 * a few drops on springs, joined by strings that stretch and snap.
 * Nothing is added to the page's own markup, and without this script the page is just the page.
 *
 * It follows the pointer, which turns into a pixel cursor inside it, and the keyboard: Tab sends it to whatever has focus.
 */
{
  const root = document.documentElement;
  const toggle = document.getElementById("xray");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  /* Copied one by one. Where one holds another, only the outer one is copied. */
  const parts = ["#content", "body > footer"]
    .map((area) => `${area} :is(h1, h2, h3, p, pre, dialog, figure button, form button, label, a, figcaption, samp, li:not(:has(*)))`)
    .join() + ", body > a, body > header :is(a, button, label)";

  /* Page furniture: the copies, the outline and the tag label, inside a stage that never widens the page. */
  const make = (name, css, ns = "http://www.w3.org/1999/xhtml") => {
    const el = document.createElementNS(ns, name);
    el.style.cssText = css;
    return el;
  };
  const SVG = "http://www.w3.org/2000/svg";
  const stage = make("div", "position:absolute;inset:0 0 auto;z-index:1;overflow:clip;pointer-events:none;opacity:1");
  const layer = make("div", "position:absolute;inset:0;overflow:hidden;background:white");
  const lines = make("svg", "position:absolute;inset:0;width:100%;height:100%;max-width:none;fill:none", SVG);
  const halo = make("path", "stroke:white;stroke-width:6", SVG);
  const edge = make("path", "stroke:black;stroke-width:3", SVG);
  const tag = make("code", "position:absolute;left:0;top:0;background:black;color:white;border-radius:99px;padding:4px 10px;font-size:13px;line-height:1.4");
  lines.append(halo, edge);
  stage.append(layer, lines, tag);
  stage.ariaHidden = "true";
  stage.inert = true;
  document.body.append(stage);

  /*
   * Inside the blob the pointer is unstyled too: a pixel arrow, or a pixel hand over anything
   * clickable. Real cursors, not an element chasing the mouse. # is black, . is white.
   */
  const arrow = `
#
##
#.#
#..#
#...#
#....#
#.....#
#......#
#.......#
#........#
#.....####
#..#..#
#.# #..#
##  #..#
#    #..#
      ##`;
  const hand = `
    ##
   #..#
   #..#
   #..#
   #..###
   #..#..###
   #..#..#..##
## #..#..#..#.#
#.##..#..#..#.#
#..#..........#
 #.#..........#
  #...........#
  #..........#
   #.........#
    #.......#
    #########`;
  const cursor = (art, x, y, fallback) => {
    const pixels = art.slice(1).split("\n").flatMap((row, j) => [...row].map((dot, i) =>
      dot === " " ? "" : `<path fill="${dot === "#" ? "black" : "white"}" d="M${i} ${j}h1v1h-1z"/>`)).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16" shape-rendering="crispEdges">${pixels}</svg>`;
    return `cursor: url("data:image/svg+xml,${encodeURIComponent(svg)}") ${x} ${y}, ${fallback} !important`;
  };
  const cursors = new CSSStyleSheet();
  cursors.replaceSync(`
    * { ${cursor(arrow, 0, 0, "default")} }
    :is(a, button, label, summary, input, p:has(> kbd)), :is(a, button, label, summary, p:has(> kbd)) * { ${cursor(hand, 9, 0, "pointer")} }`);
  cursors.disabled = true;
  document.adoptedStyleSheets.push(cursors);

  /* 1. The copies */
  let stale = true;
  let spots = [];
  let twin = null; /* The focused element's copy, which can sit elsewhere in its block. */
  let focused = null; /* The element Tab last moved to, until the pointer moves again. */
  const build = () => {
    stale = false;
    spots = [];
    twin = null;
    stage.style.height = "0";
    stage.style.height = `${root.scrollHeight}px`;
    layer.replaceChildren();
    if (focused?.closest("body > header")) {
      /* Blank out whatever has scrolled under the header. Added first here, raised above the rest below. */
      const bar = document.querySelector("body > header").getBoundingClientRect();
      layer.append(make("div", `position:absolute;z-index:1;left:0;right:0;top:${bar.y + scrollY}px;height:${bar.height}px;background:white`));
    }
    for (const el of document.querySelectorAll(parts)) {
      const box = el.getBoundingClientRect();
      if (!box.width || !box.height || el.parentElement.closest(parts) || el.matches(":modal")) continue;
      /* The header sits above the x-ray, so its links only matter when one has focus. */
      if (el.matches("body > a") && el !== focused) continue;
      if (el.closest("body > header") && !focused?.closest("body > header")) continue;
      const x = box.x + scrollX;
      const y = box.y + scrollY;
      const centered = el.matches("h1, h2, h3, label, button, samp, li a, li");
      const host = make("div", `all:initial;position:absolute;left:${x}px;top:${y}px;width:${box.width}px;color:black;color-scheme:light;` +
        (centered ? `height:${box.height}px;display:grid;align-content:center;justify-items:start` : `display:flow-root;overflow-x:${el.matches("pre") ? "clip" : "visible"}`));
      const copy = el.cloneNode(true);
      /* Without styles, the icons would fill the page. */
      copy.querySelectorAll("svg").forEach((svg) => { svg.setAttribute("width", 16); svg.setAttribute("height", 16); });
      if (focused && el.contains(focused)) {
        /* The browser's own focus ring, on the copy. */
        twin = el === focused ? copy : copy.querySelectorAll("*")[[...el.querySelectorAll("*")].indexOf(focused)];
        twin.style.outline = "auto 1px";
        twin.style.outline = "-webkit-focus-ring-color auto 1px";
      }
      /* The copy's outer margin would shift it off the original. */
      copy.style.margin = "0";
      if (el.closest("body > header") || el.matches("body > a")) host.style.zIndex = 1;
      host.attachShadow({ mode: "open" }).append(copy);
      layer.append(host);
      spots.push({ x, y, w: box.width, h: box.height });
    }
  };

  /*
   * 2. The liquid. `size` is each drop's share of the blob's radius (their squares add up to 1, so
   *    the blob keeps its volume), `x`/`y` where it rests, and `pull` how tightly it follows.
   */
  const drops = [
    { size: 0.65, rest: [0, 0], pull: 170 },
    { size: 0.45, rest: [0.42, -0.12], pull: 90 },
    { size: 0.37, rest: [-0.44, 0.14], pull: 62 },
    { size: 0.32, rest: [0.1, 0.4], pull: 44 },
    { size: 0.28, rest: [-0.16, -0.42], pull: 32 },
    { size: 0.24, rest: [0.5, 0.26], pull: 23 },
  ].map((drop) => ({ ...drop, x: 0, y: 0, vx: 0, vy: 0 }));
  const swell = { now: 0, v: 0, goal: 0 };
  const radius = () => Math.min(120, innerWidth * 0.21);

  const step = (dt, target) => {
    const R = radius();
    for (const drop of drops) {
      const drag = 1.35 * Math.sqrt(drop.pull); /* thick, but under 2√pull, so it still wobbles */
      drop.vx += ((target.x + drop.rest[0] * R - drop.x) * drop.pull - drop.vx * drag) * dt;
      drop.vy += ((target.y + drop.rest[1] * R - drop.y) * drop.pull - drop.vy * drag) * dt;
      drop.x += drop.vx * dt;
      drop.y += drop.vy * dt;
    }
    swell.v += ((swell.goal - swell.now) * 140 - swell.v * 15) * dt;
    swell.now += swell.v * dt;
  };

  /* The blob's outline: marching squares over the drops' combined field, joined into smooth loops. */
  const T = 0, RIGHT = 1, B = 2, L = 3;
  const cases = [[], [L, B], [B, RIGHT], [L, RIGHT], [RIGHT, T], [L, B, RIGHT, T], [B, T], [L, T], [T, L], [T, B], [T, L, B, RIGHT], [T, RIGHT], [RIGHT, L], [RIGHT, B], [B, L], []];
  const outline = () => {
    const R = radius() * Math.max(0, swell.now);
    if (R < 4) return "";
    const cell = 10;
    const pad = R + cell * 2;
    const x0 = Math.min(...drops.map((d) => d.x)) - pad;
    const y0 = Math.min(...drops.map((d) => d.y)) - pad;
    const cols = Math.ceil((Math.max(...drops.map((d) => d.x)) + pad - x0) / cell) + 1;
    const rows = Math.ceil((Math.max(...drops.map((d) => d.y)) + pad - y0) / cell) + 1;
    const field = new Float32Array(cols * rows);
    for (const drop of drops) {
      const power = (drop.size * R) ** 2;
      for (let j = 0, k = 0; j < rows; j++) {
        const dy = (y0 + j * cell - drop.y) ** 2;
        for (let i = 0; i < cols; i++, k++) field[k] += power / ((x0 + i * cell - drop.x) ** 2 + dy + 1);
      }
    }
    /* Goo: a string joins each drop to the next. It appears as they part, thins as it stretches, then snaps. */
    for (let n = 1; n < drops.length; n++) {
      const a = drops[n - 1];
      const dx = drops[n].x - a.x;
      const dy = drops[n].y - a.y;
      const length = Math.hypot(dx, dy) / R;
      const width = R * 0.2 * Math.min(1, Math.max(0, (length - 1) * 2)) * Math.max(0, 1 - length / 4.5);
      if (!width) continue;
      const span = dx * dx + dy * dy;
      for (let j = 0, k = 0; j < rows; j++) {
        const py = y0 + j * cell - a.y;
        for (let i = 0; i < cols; i++, k++) {
          const px = x0 + i * cell - a.x;
          const t = Math.min(1, Math.max(0, (px * dx + py * dy) / span));
          field[k] += width ** 2 / ((px - t * dx) ** 2 + (py - t * dy) ** 2 + 1);
        }
      }
    }
    const next = new Map();
    const points = new Map();
    const cross = (i, j, side) => {
      const down = side === L || side === RIGHT;
      const ci = side === RIGHT ? i + 1 : i;
      const cj = side === B ? j + 1 : j;
      const k = cj * cols + ci;
      const id = k * 2 + (down ? 1 : 0);
      if (!points.has(id)) {
        const a = field[k];
        const t = (1 - a) / (field[down ? k + cols : k + 1] - a);
        points.set(id, [x0 + (ci + (down ? 0 : t)) * cell, y0 + (cj + (down ? t : 0)) * cell]);
      }
      return id;
    };
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const k = j * cols + i;
        const sides = cases[(field[k] >= 1) * 8 + (field[k + 1] >= 1) * 4 + (field[k + cols + 1] >= 1) * 2 + (field[k + cols] >= 1) * 1];
        for (let s = 0; s < sides.length; s += 2) next.set(cross(i, j, sides[s]), cross(i, j, sides[s + 1]));
      }
    }
    let path = "";
    while (next.size) {
      const loop = [];
      let id = next.keys().next().value;
      while (next.has(id)) {
        loop.push(points.get(id));
        const to = next.get(id);
        next.delete(id);
        id = to;
      }
      /* Curve through the midpoints, so the grid never shows. */
      const mid = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
      path += `M${mid(loop.at(-1), loop[0])}`;
      loop.forEach((p, i) => { path += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mid(p, loop[(i + 1) % loop.length])}`; });
      path += "Z";
    }
    return path;
  };

  /* 3. The loop. It runs while the liquid moves and stops when it has settled. */
  let pointer = null;
  let frame = 0;
  let last = 0;
  /* Where the blob is heading, in page coordinates. */
  const aim = () => {
    swell.goal = 0;
    if (!toggle.checked) return null;
    const R = radius();
    if (focused) {
      const box = (twin ?? focused).getBoundingClientRect();
      swell.goal = 1;
      tag.textContent = `<${focused.localName}>`;
      return { x: box.x + scrollX + Math.min(box.width / 2, R * 0.8), y: box.y + scrollY + Math.min(box.height / 2, R * 0.8) };
    }
    if (!pointer) return null;
    const x = pointer.x + scrollX;
    const y = pointer.y + scrollY;
    const under = document.elementFromPoint(pointer.x, pointer.y);
    /* With nothing to see through here, drain away instead of covering the page. */
    if (under && !under.closest("body > header") && spots.some((s) => x > s.x - R && x < s.x + s.w + R && y > s.y - R && y < s.y + s.h + R)) {
      swell.goal = 1;
      tag.textContent = `<${under.localName}>`;
    }
    return { x, y };
  };
  const paint = () => {
    const path = outline();
    stage.style.visibility = path ? "visible" : "hidden";
    if (!path) return;
    layer.style.clipPath = `path("${path}")`;
    halo.setAttribute("d", path);
    edge.setAttribute("d", path);
    const R = radius() * swell.now;
    tag.style.translate = `calc(${drops[0].x}px - 50%) ${drops[0].y + R * 0.78}px`;
    tag.style.opacity = Math.min(1, Math.max(0, swell.now * 2 - 1));
  };
  const tick = (now) => {
    if (stale) build();
    const aimed = aim();
    const plain = !swell.goal || !!focused || !!document.querySelector("dialog:modal");
    if (cursors.disabled !== plain) cursors.disabled = plain;
    const target = aimed ?? { x: drops[0].x, y: drops[0].y };
    const R = radius();
    if (calm.matches || (swell.now < 0.02 && swell.goal)) {
      /* Reduced motion, or just appearing: start in place rather than flying in. */
      for (const drop of drops) Object.assign(drop, { x: target.x + drop.rest[0] * R, y: target.y + drop.rest[1] * R, vx: 0, vy: 0 });
      if (calm.matches) Object.assign(swell, { now: swell.goal, v: 0 });
    }
    if (!calm.matches) {
      const time = Math.min(0.05, (now - last) / 1000 || 0.016);
      const steps = Math.ceil(time * 240);
      for (let i = 0; i < steps; i++) step(time / steps, target);
    }
    last = now;
    paint();
    const moving = Math.abs(swell.goal - swell.now) + Math.abs(swell.v) > 0.004 ||
      (swell.goal && drops.some((d) => Math.hypot(d.vx, d.vy) > 2 || Math.hypot(target.x + d.rest[0] * R - d.x, target.y + d.rest[1] * R - d.y) > 0.5));
    frame = moving && !calm.matches ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  const refresh = () => { stale = true; wake(); };

  const look = (el) => {
    if (el === focused) return;
    focused = el;
    /* Above the header while the keyboard drives, since focus goes there too. */
    stage.style.zIndex = el ? 3 : 1;
    refresh();
  };
  let tabbing = false;
  addEventListener("keydown", (event) => { tabbing = event.key === "Tab"; });
  addEventListener("focusin", (event) => { if (event.target.closest("dialog:modal")) look(null); else if (tabbing) look(event.target); });
  addEventListener("focusout", (event) => { if (!event.relatedTarget) look(null); });
  /* Clicking the hint does what it says: focus moves on to the next control. */
  const hint = document.querySelector("#content kbd").parentElement;
  hint.style.cursor = "pointer";
  hint.addEventListener("click", () => {
    tabbing = true;
    document.querySelector("#content pre > button").focus({ focusVisible: true });
  });

  const follow = (event) => {
    /* Some browsers send one empty move on load. */
    if (event.clientX || event.clientY) pointer = { x: event.clientX, y: event.clientY };
    look(null);
    wake();
  };
  addEventListener("pointermove", follow);
  addEventListener("pointerdown", (event) => {
    tabbing = false;
    follow(event);
    /* A press splashes the smaller drops outward. */
    for (const drop of drops.slice(1)) {
      const far = Math.hypot(...drop.rest);
      drop.vx += (drop.rest[0] / far) * 800;
      drop.vy += (drop.rest[1] / far) * 800;
    }
  });
  root.addEventListener("pointerleave", (event) => { if (event.pointerType === "mouse") { pointer = null; wake(); } });
  addEventListener("scroll", wake, { passive: true });
  addEventListener("input", refresh);
  /* The dialog opens and closes. */
  document.querySelector("dialog").addEventListener("toggle", refresh);
  new ResizeObserver(refresh).observe(document.querySelector("main"));
  addEventListener("resize", refresh);
  /* Rest over the headline on load, so the x-ray is visible before anyone moves. */
  document.fonts.ready.then(() => {
    const box = document.querySelector("h1").getBoundingClientRect();
    pointer ??= { x: box.x + radius() * 0.8, y: box.y + box.height * 0.8 };
    refresh();
  });
  toggle.closest("label").hidden = false;
}
