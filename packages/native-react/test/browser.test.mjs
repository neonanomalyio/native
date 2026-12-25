// What the components do in a real browser. Needs Chromium: pnpm exec playwright install chromium
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, before, test } from "node:test";
import { build } from "esbuild";
import { chromium } from "playwright";

const css = await readFile(new URL("../../native/dist/native.css", import.meta.url), "utf8");
const bundle = await build({
  entryPoints: [new URL("./fixture.mjs", import.meta.url).pathname],
  bundle: true,
  write: false,
  define: { "process.env.NODE_ENV": '"development"' },
});

const html = `<!doctype html><html lang="en"><title>Test</title><style>${css}</style><body><div id="root"></div></body></html>`;

/** A page with the fixture on it. It has a real address, because hover events go missing after setContent on about:blank. */
async function open(page) {
  page.setDefaultTimeout(5000);
  await page.route("http://native.test/", (route) => route.fulfill({ contentType: "text/html", body: html }));
  await page.goto("http://native.test/");
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  await page.getByRole("button", { name: "Delete…" }).waitFor();
}

/* Browsers without these APIs get the components' own handling, so every test runs both ways. */
const withoutInvokers = () => {
  delete HTMLButtonElement.prototype.commandForElement;
  delete HTMLButtonElement.prototype.interestForElement;
  // Taking the properties away doesn't stop the browser acting on the attributes, so rename those.
  const set = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    set.call(this, /^(commandfor|interestfor)$/.test(name) ? `x-${name}` : name, value);
  };
};

let browser;
before(async () => {
  browser = await chromium.launch();
});
after(() => browser?.close());

for (const old of [false, true]) {
  const check = (name, run) =>
    test(`${name}${old ? ", without invoker commands" : ""}`, async () => {
      const page = await browser.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      if (old) await page.addInitScript(withoutInvokers);
      await open(page);
      const log = () => page.evaluate(() => window.log ?? []);
      const button = (label) => page.getByRole("button", { name: label, exact: true });
      const isOpen = (id) => page.evaluate((id) => document.getElementById(id).matches(":open, :popover-open"), id);
      try {
        await run({ page, log, button, isOpen });
        assert.deepEqual(errors, []);
      } finally {
        await page.close();
      }
    });

  check("a dialog opens, confirms and gives focus back", async ({ page, log, button, isOpen }) => {
    await button("Delete…").click();
    assert.equal(await isOpen("confirm"), true);
    assert.equal(await page.evaluate(() => document.activeElement.textContent), "Cancel");
    await button("Delete project").click();
    assert.equal(await isOpen("confirm"), false);
    assert.equal(await page.evaluate(() => document.activeElement.textContent), "Delete…");
    await button("Delete…").click();
    await button("Cancel").click();
    assert.deepEqual(await log(), ["confirm true", "deleted", "confirm false", "confirm true", "confirm false"]);
  });

  check("a controlled dialog follows its state", async ({ page, log, button, isOpen }) => {
    await button("Open from state").click();
    assert.equal(await isOpen("controlled"), true);
    await page.keyboard.press("Escape");
    assert.equal(await isOpen("controlled"), false);
    await button("Open from state").click();
    await button("Lock").click();
    await button("Close it").click();
    await page.waitForTimeout(50);
    assert.equal(await isOpen("controlled"), true, "it stays open when the state says so");
    assert.deepEqual(await log(), ["controlled false", "controlled false"]);
  });

  check("a drawer closes when a router's link is followed", async ({ page, button, isOpen }) => {
    await button("Site menu").click();
    assert.equal(await isOpen("drawer"), true);
    await page.getByRole("link", { name: "Pricing" }).click();
    assert.equal(await isOpen("drawer"), false);
  });

  check("a menu closes after a choice, and on a second click", async ({ log, button, isOpen }) => {
    await button("More").click();
    assert.equal(await isOpen("menu"), true);
    await button("Rename").click();
    assert.equal(await isOpen("menu"), false);
    await button("More").click();
    await button("More").click();
    assert.equal(await isOpen("menu"), false);
    assert.ok((await log()).includes("renamed"));
  });

  check("a tooltip shows on hover and on keyboard focus", async ({ page, button }) => {
    const hint = page.getByText("Saves a copy");
    await button("Hint me").hover();
    await hint.waitFor({ state: "visible" });
    await page.mouse.move(600, 500);
    await hint.waitFor({ state: "hidden" });
    await button("More").focus();
    await page.keyboard.press("Tab");
    await hint.waitFor({ state: "visible" });
    await page.keyboard.press("Escape");
    await hint.waitFor({ state: "hidden" });
  });
}

const check = (name, run) =>
  test(name, async () => {
    const page = await browser.newPage();
    try {
      await open(page);
      await run(page, (label) => page.getByRole("button", { name: label, exact: true }));
    } finally {
      await page.close();
    }
  });
const log = (page) => page.evaluate(() => window.log ?? []);

check("tabs move with the arrow keys, skip disabled ones and wrap", async (page) => {
  await page.getByRole("tab", { name: "One" }).focus();
  await page.keyboard.press("ArrowRight");
  await page.getByText("Panel three").waitFor({ state: "visible" });
  assert.equal(await page.getByText("Panel one").isVisible(), false);
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.evaluate(() => document.activeElement.textContent), "One");
  await page.evaluate(() => (document.documentElement.dir = "rtl"));
  await page.keyboard.press("End");
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.evaluate(() => document.activeElement.textContent), "One");
  assert.deepEqual(await log(page), ["tab three", "tab one", "tab three", "tab one"]);
});

check("a form shows it's busy, then focuses the summary on each attempt", async (page, button) => {
  await button("Save").focus();
  await page.keyboard.press("Enter");
  await button("Saving…").waitFor();
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.textContent), "Saving…", "focus stays on the button");
  const summary = page.getByRole("group", { name: "There is 1 problem with the form." });
  await summary.waitFor();
  assert.equal(await summary.evaluate((el) => el === document.activeElement), true);
  await page.getByLabel("Email").fill("a");
  assert.equal(await page.evaluate(() => document.activeElement.id), "email", "typing keeps focus in the field");
  await button("Save").click();
  await page.waitForFunction(() => window.log?.filter((entry) => entry === "action").length === 2);
  await page.waitForFunction(() => document.activeElement.getAttribute("role") === "group");
});

check("toasts replace each other, act and go away", async (page, button) => {
  await button("Toast").click();
  await page.getByText("Changes saved.").waitFor();
  await button("Toast 2").click();
  await page.getByText("Second.").waitFor();
  assert.equal(await page.getByText("Changes saved.").count(), 0);
  await button("Toast").click();
  await button("Undo").click();
  await page.getByText("Changes saved.").waitFor({ state: "hidden" });
  assert.deepEqual(await log(page), ["undone"]);
});

check("toggles and part-checked boxes", async (page, button) => {
  await button("Bold").click();
  assert.equal(await button("Bold").getAttribute("aria-pressed"), "true");
  assert.deepEqual(await log(page), ["bold true"]);
  assert.equal(await page.getByLabel("Some").evaluate((el) => el.indeterminate), true);
});
