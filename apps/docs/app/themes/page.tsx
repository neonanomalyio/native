import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/JsonLd";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { pageSeo } from "@/content/seo";
import { pageMeta } from "@/lib/site";
import { themeEngine, themeScript } from "@/lib/theme";
import { icon } from "@/lib/asset";

export const metadata: Metadata = pageMeta("/themes/", pageSeo.themes);

const E = themeEngine();
const defaults = E.fallback;
const defaultCss = E.css(defaults);
// Invoker commands aren't in React's types yet.
const openUse = { commandfor: "use-theme", command: "show-modal" };
const closeUse = { commandfor: "use-theme", command: "close" };
const radiusLabels = ["None", "Small", "Default", "Medium", "Large", "Extra large"];

function ColorChoice({ name, label }: { name: "base" | "accent"; label: string }) {
  const value = `#${defaults[name]}`;
  return (
    <>
      <label htmlFor={`theme-${name}`}>{label}</label>
      <div>
        <input
          id={`theme-${name}`}
          name={name}
          defaultValue={value}
          pattern="#?([0-9a-fA-F]{3}){1,2}"
          maxLength={7}
          spellCheck={false}
          autoComplete="off"
        />
        <input type="color" defaultValue={value} aria-label={`Pick ${label.toLowerCase()}`} />
      </div>
    </>
  );
}

function Choice({
  name,
  label,
  options,
}: {
  name: keyof typeof defaults;
  label: string;
  options: [string, string][];
}) {
  return (
    <>
      <label htmlFor={`theme-${name}`}>{label}</label>
      <select id={`theme-${name}`} name={name} defaultValue={defaults[name]}>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </>
  );
}

export default function Themes() {
  return (
    <>
      <SiteHeader section="themes" current="/themes/" />
      <Breadcrumbs trail={[["Themes", "/themes/"]]} />
      <main id="content" tabIndex={-1}>
        <section aria-labelledby="themes-title">
          <h1 id="themes-title">Your brand, native.</h1>

          <div>
            <form aria-label="Theme">
              <ColorChoice name="accent" label="Brand color" />
              <ColorChoice name="base" label="Base color" />
              <Choice name="radius" label="Radius" options={E.radii.map((_, i) => [String(i), radiusLabels[i]])} />
              <Choice name="density" label="Density" options={Object.entries(E.densities).map(([k, v]) => [k, v.label])} />
              <Choice name="font" label="Font" options={Object.entries(E.fonts).map(([k, v]) => [k, v.label])} />
              <div>
                <button type="button" {...openUse}>
                  Use theme
                </button>
                <button type="reset">Reset</button>
              </div>
            </form>

            <section id="theme-preview" aria-label="Preview" tabIndex={0}>
              <article>
                <h2>Create project</h2>
                <p>Deploy a new site from a Git repository.</p>
                <form action="#theme-preview">
                  <label htmlFor="tp-name">Project name</label>
                  <input id="tp-name" name="name" defaultValue="Marketing site" required />
                  <label htmlFor="tp-plan">Plan</label>
                  <select id="tp-plan" name="plan" defaultValue="Pro">
                    <option>Hobby</option>
                    <option>Pro</option>
                    <option>Team</option>
                  </select>
                  <label>
                    <input type="checkbox" name="previews" defaultChecked /> Deploy previews
                  </label>
                  <div>
                    <button type="reset">Undo changes</button>
                    <button>Create project</button>
                  </div>
                </form>
              </article>

              <article>
                <h2>Usage</h2>
                <p>
                  <label htmlFor="tp-usage">Build minutes</label>
                  <progress id="tp-usage" max={100} value={64}>
                    64%
                  </progress>
                </p>
                <table>
                  <caption>Recent deploys</caption>
                  <thead>
                    <tr>
                      <th scope="col">Branch</th>
                      <th scope="col">Status</th>
                      <th scope="col">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>main</td>
                      <td>Ready</td>
                      <td>42s</td>
                    </tr>
                    <tr>
                      <td>docs</td>
                      <td>Building</td>
                      <td>18s</td>
                    </tr>
                  </tbody>
                </table>
              </article>

              <article>
                <h2>Settings</h2>
                <details name="tp-settings" open>
                  <summary>Notifications</summary>
                  <p>Email me when a deploy fails.</p>
                </details>
                <details name="tp-settings">
                  <summary>Domains</summary>
                  <p>Point your domain&apos;s DNS at native.</p>
                </details>
              </article>

              <article>
                <h2>Sign in</h2>
                <p>Welcome back. Use your work email.</p>
                <form action="#theme-preview">
                  <label htmlFor="tp-email">Email</label>
                  <input id="tp-email" name="email" type="email" autoComplete="off" placeholder="you@example.com" />
                  <label htmlFor="tp-password">Password</label>
                  <input id="tp-password" name="password" type="password" autoComplete="off" />
                  <label>
                    <input type="checkbox" name="remember" /> Keep me signed in
                  </label>
                  <div>
                    <button>Sign in</button>
                  </div>
                  <p>
                    <a href="#theme-preview">Forgot your password?</a>
                  </p>
                </form>
              </article>

              <article>
                <h2>Notifications</h2>
                <p>Choose what reaches you.</p>
                <form action="#theme-preview">
                  <fieldset>
                    <legend>Email me about</legend>
                    <label>
                      <input type="radio" name="tp-notify" value="all" defaultChecked /> Everything
                    </label>
                    <label>
                      <input type="radio" name="tp-notify" value="mentions" /> Mentions only
                    </label>
                    <label>
                      <input type="radio" name="tp-notify" value="none" /> Nothing
                    </label>
                  </fieldset>
                  <label>
                    <input type="checkbox" role="switch" name="push" defaultChecked /> Push notifications
                  </label>
                  <label htmlFor="tp-volume">Volume</label>
                  <input id="tp-volume" name="volume" type="range" defaultValue={60} />
                </form>
              </article>

              <article>
                <h2>Write an update</h2>
                <p>Posted to the #launch channel.</p>
                <menu aria-label="Formatting">
                  <li>
                    <button type="button" aria-pressed="true">
                      Bold
                    </button>
                  </li>
                  <li>
                    <button type="button" aria-pressed="false">
                      Italic
                    </button>
                  </li>
                  <li>
                    <button type="button">Link</button>
                  </li>
                </menu>
                <form action="#theme-preview">
                  <label htmlFor="tp-update">Update</label>
                  <textarea id="tp-update" name="update" rows={3} defaultValue="Shipping the new theme builder today." />
                  <div>
                    <button type="reset">Discard</button>
                    <button>Post</button>
                  </div>
                </form>
              </article>

              <article>
                <h2>Checkout</h2>
                <p>Step 3 of 4.</p>
                <nav aria-label="Checkout progress">
                  <ol>
                    <li>Cart</li>
                    <li>Shipping</li>
                    <li aria-current="step">Payment</li>
                    <li>Review</li>
                  </ol>
                </nav>
                <p>
                  <label htmlFor="tp-storage">Storage used</label>
                  <meter id="tp-storage" min={0} max={100} low={70} high={90} optimum={20} value={46}>
                    46%
                  </meter>
                </p>
                <nav aria-label="Pagination">
                  <ul>
                    <li>
                      <a href="#theme-preview" rel="prev">
                        Previous
                      </a>
                    </li>
                    <li>
                      <a href="#theme-preview">1</a>
                    </li>
                    <li>
                      <a href="#theme-preview" aria-current="page">
                        2
                      </a>
                    </li>
                    <li>
                      <a href="#theme-preview">3</a>
                    </li>
                    <li>
                      <a href="#theme-preview" rel="next">
                        Next
                      </a>
                    </li>
                  </ul>
                </nav>
              </article>

              <article>
                <h2>Invite your team</h2>
                <p>They&apos;ll get an email with a link.</p>
                <form action="#theme-preview">
                  <label htmlFor="tp-invite">Email</label>
                  <input
                    id="tp-invite"
                    name="invite"
                    type="email"
                    required
                    defaultValue="alex@"
                    aria-invalid="true"
                    aria-describedby="tp-invite-error"
                  />
                  <small id="tp-invite-error" role="alert">
                    Enter a full email address.
                  </small>
                  <label htmlFor="tp-role">Role</label>
                  <select id="tp-role" name="role" defaultValue="Editor">
                    <option>Viewer</option>
                    <option>Editor</option>
                    <option>Admin</option>
                  </select>
                  <div>
                    <button>Send invite</button>
                  </div>
                </form>
              </article>
            </section>
          </div>
        </section>

        <dialog id="use-theme" closedby="any" aria-labelledby="use-theme-title">
          <h2 id="use-theme-title">Use this theme</h2>
          <div data-layout="tabs">
            <details name="use-theme-tabs" open>
              <summary>CLI</summary>
              <ol>
                <li>
                  Install native.
                  <pre>
                    <code>npm install @neonanomaly/native</code>
                    <button type="button" aria-label="Copy install command" hidden suppressHydrationWarning>
                    <svg aria-hidden="true">
                      <use href={icon("copy")} />
                    </svg>
                  </button>
                  </pre>
                </li>
                <li>
                  Write the theme to <code>native-theme.css</code>.
                  <pre>
                    <code id="theme-init" suppressHydrationWarning>
                      {`npx @neonanomaly/native init ${E.encode(defaults)}`}
                    </code>
                    <button type="button" aria-label="Copy init command" hidden suppressHydrationWarning>
                    <svg aria-hidden="true">
                      <use href={icon("copy")} />
                    </svg>
                  </button>
                  </pre>
                </li>
                <li>Load <code>native-theme.css</code> after native.css.</li>
              </ol>
            </details>
            <details name="use-theme-tabs">
              <summary>Copy and paste</summary>
              <ol>
                <li>
                  Install native.
                  <pre>
                    <code>npm install @neonanomaly/native</code>
                    <button type="button" aria-label="Copy install command" hidden suppressHydrationWarning>
                    <svg aria-hidden="true">
                      <use href={icon("copy")} />
                    </svg>
                  </button>
                  </pre>
                </li>
                <li>
                  Save this as <code>native-theme.css</code>.
                  <pre>
                    <code id="theme-css" suppressHydrationWarning>{defaultCss}</code>
                    <button type="button" aria-label="Copy theme CSS" hidden suppressHydrationWarning>
                    <svg aria-hidden="true">
                      <use href={icon("copy")} />
                    </svg>
                  </button>
                  </pre>
                </li>
                <li>Load it after native.css.</li>
              </ol>
            </details>
          </div>
          <footer>
            <button type="button" {...closeUse} autoFocus>
              Done
            </button>
          </footer>
        </dialog>
      </main>
      <SiteFooter />
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
    </>
  );
}
