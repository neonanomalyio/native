// A sign-up form rendered and validated on the server. No framework, no client script.
// Run it: node examples/server-form/server.mjs, then open http://localhost:3000
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const escape = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const plans = ["Hobby", "Pro", "Team"];

export function validate(values) {
  const errors = {};
  if (!values.name?.trim()) errors.name = "Enter your name.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email ?? "")) errors.email = "Enter an email address like name@example.com.";
  if (!plans.includes(values.plan)) errors.plan = "Choose a plan.";
  if (values.terms !== "on") errors.terms = "Accept the terms to continue.";
  return errors;
}

/** One field: label, control, then the hint and the error, wired up with aria-describedby. */
function field({ id, label, control, hint, error }) {
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  const attrs = `id="${id}" name="${id}"${described ? ` aria-describedby="${described}"` : ""}${error ? ' aria-invalid="true"' : ""}`;
  return `
      <div>
        <label for="${id}">${label}</label>
        ${control(attrs)}
        ${hint ? `<small id="${id}-hint">${hint}</small>` : ""}
        ${error ? `<small id="${id}-error" role="alert">${escape(error)}</small>` : ""}
      </div>`;
}

/** Every error at the top, linked to its field. autofocus moves focus here when the page loads. */
function summary(errors) {
  const entries = Object.entries(errors);
  if (!entries.length) return "";
  return `
      <div role="group" aria-labelledby="errors" tabindex="-1" autofocus>
        <p id="errors" role="alert">There ${entries.length === 1 ? "is 1 problem" : `are ${entries.length} problems`} with the form.</p>
        <ul>
          ${entries.map(([id, error]) => `<li><a href="#${id}">${escape(error)}</a></li>`).join("\n          ")}
        </ul>
      </div>`;
}

export function renderPage({ values = {}, errors = {}, done = false } = {}) {
  const count = Object.keys(errors).length;
  const body = done
    ? `<h1>You&rsquo;re in</h1><p>We sent a confirmation to ${escape(values.email)}.</p><p><a href="/">Start over</a></p>`
    : `
    <hgroup>
      <h1>Create your account</h1>
      <p>Free for 14 days. No card needed.</p>
    </hgroup>
    <form method="post" action="/" novalidate>${summary(errors)}
      ${field({ id: "name", label: "Full name", error: errors.name,
        control: (a) => `<input ${a} autocomplete="name" required value="${escape(values.name)}">` })}
      ${field({ id: "email", label: "Work email", hint: "We'll send a confirmation here.", error: errors.email,
        control: (a) => `<input ${a} type="email" autocomplete="email" required value="${escape(values.email)}">` })}
      ${field({ id: "plan", label: "Plan", error: errors.plan,
        control: (a) => `<select ${a} required><option value="">Choose a plan</option>${plans.map((p) => `<option${p === values.plan ? " selected" : ""}>${p}</option>`).join("")}</select>` })}
      <fieldset>
        <legend>Billing</legend>
        <label><input type="radio" name="billing" value="monthly"${values.billing !== "yearly" ? " checked" : ""}> Monthly</label>
        <label><input type="radio" name="billing" value="yearly"${values.billing === "yearly" ? " checked" : ""}> Yearly (2 months free)</label>
      </fieldset>
      ${field({ id: "about", label: "What will you build? (optional)",
        control: (a) => `<textarea ${a} rows="3">${escape(values.about)}</textarea>` })}
      <div>
        <label><input id="terms" type="checkbox" name="terms"${values.terms === "on" ? " checked" : ""}${errors.terms ? ' aria-invalid="true" aria-describedby="terms-error"' : ""}> I accept the <a href="#terms">terms</a></label>
        ${errors.terms ? `<small id="terms-error" role="alert">${escape(errors.terms)}</small>` : ""}
      </div>
      <button>Create account</button>
    </form>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${count ? "Fix the form: " : ""}Create your account</title>
  <link rel="stylesheet" href="/native.css">
</head>
<body>
  <main>${body}
  </main>
</body>
</html>`;
}

async function readBody(req) {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  return Object.fromEntries(new URLSearchParams(raw));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const require = createRequire(import.meta.url);
  const css = await readFile(require.resolve("@neonanomaly/native/native.css"), "utf8");
  createServer(async (req, res) => {
    if (req.url === "/native.css") {
      res.writeHead(200, { "content-type": "text/css" }).end(css);
      return;
    }
    if (req.method === "POST") {
      const values = await readBody(req);
      const errors = validate(values);
      const ok = Object.keys(errors).length === 0;
      res.writeHead(ok ? 200 : 422, { "content-type": "text/html; charset=utf-8" });
      res.end(renderPage({ values, errors, done: ok }));
      return;
    }
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(renderPage());
  }).listen(3000, () => console.log("http://localhost:3000"));
}
