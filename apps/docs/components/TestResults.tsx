import audit from "@/content/a11y.json";
import manual from "@/content/a11y-manual.json";

type Audit = {
  date: string;
  browser: string;
  axe: string;
  patterns: Record<string, { axe: { light: string[]; dark: string[] }; keyboard: string[]; tree: { label: string; snapshot: string }[]; motion: string[] }>;
};
type ScreenReaderResult = { date: string; result: string; notes?: string };
type Manual = {
  visual: { date: string; browser: string; how: string };
  screenReaders: { name: string; platform: string }[];
  results: Record<string, Record<string, ScreenReaderResult>>;
};

const date = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Collapse repeats: a carousel keeps focus on the list while Tab walks its browser-made buttons and dots. */
function stops(list: string[]) {
  const out: { name: string; count: number }[] = [];
  for (const name of list) {
    const last = out.at(-1);
    if (last?.name === name) last.count++;
    else out.push({ name, count: 1 });
  }
  return out;
}

/**
 * The "Test results" section on a component page: what the automated audit
 * (scripts/a11y-audit.mjs) found, the by-eye checks, and the screen reader
 * passes, which are filled in by hand and say so when they haven't happened.
 */
export function TestResults({ slug }: { slug: string }) {
  const result = (audit as Audit).patterns[slug];
  const { visual, screenReaders, results } = manual as Manual;
  if (!result) return null;
  const violations = [...new Set([...result.axe.light, ...result.axe.dark])];
  const tabStops = stops(result.keyboard);

  return (
    // A closed card: the results are one click away, and find-in-page still opens it.
    <details>
      <summary>
        <h2 id="test-results">Test results</h2>
      </summary>
      <p>
        Automated checks ran on {date((audit as Audit).date)} in {(audit as Audit).browser} with axe-core {(audit as Audit).axe}.
        Screen reader passes are done by hand.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Check</th>
            <th scope="col">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">axe-core, light and dark</th>
            <td>{violations.length ? `Violations: ${violations.join(", ")}` : "No violations"}</td>
          </tr>
          <tr>
            <th scope="row">Keyboard</th>
            <td>
              {tabStops.length ? (
                <ol>
                  {tabStops.map((s, i) => (
                    <li key={i}>
                      {s.name}
                      {s.count > 1 && `, then ${s.count - 1} more stops on the buttons and dots the browser draws for it`}
                    </li>
                  ))}
                </ol>
              ) : (
                "Nothing in the example takes focus."
              )}
            </td>
          </tr>
          <tr>
            <th scope="row">Reduced motion</th>
            <td>{result.motion.length ? `Still moving: ${result.motion.join(", ")}` : "Nothing moves"}</td>
          </tr>
          <tr>
            <th scope="row">Forced colors, right to left, print</th>
            <td>Checked by eye on {date(visual.date)} in {visual.browser}</td>
          </tr>
          {screenReaders.map((sr) => {
            const done = results[slug]?.[sr.name];
            return (
              <tr key={sr.name}>
                <th scope="row">
                  {sr.name} <small>({sr.platform})</small>
                </th>
                <td>{done ? `${done.result}, ${date(done.date)}${done.notes ? `. ${done.notes}` : ""}` : "Not tested yet"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <details>
        <summary>Accessibility tree in Chromium</summary>
        {result.tree.map((t) => (
          <pre key={t.label} tabIndex={0}>
            <code>{t.snapshot}</code>
          </pre>
        ))}
      </details>
    </details>
  );
}
