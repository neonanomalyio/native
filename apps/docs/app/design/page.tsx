import { Shell } from "@/components/Shell";
import type { Metadata } from "next";
import { Code, Command } from "@/components/Guide";
import { pageSeo } from "@/content/seo";
import { icon } from "@/lib/asset";
import { designMd } from "@/lib/design-md";
import { pageMeta, site } from "@/lib/site";

export const metadata: Metadata = pageMeta("/design/", pageSeo.design);

export default function Design() {
  return (
    <Shell current="/design/">
      <hgroup>
        <h1>DESIGN.md</h1>
        <p>One file that teaches a coding agent to write HTML native can style.</p>
      </hgroup>

      <p>
        Most <code>DESIGN.md</code> files describe a look for the agent to copy. native already has the
        look, so this one covers the HTML: which element to use for what, how a page is put together,
        three pages to start from, and a list the agent checks its own work against.
      </p>
      <p>
        It follows <a href="https://github.com/google-labs-code/design.md">Google’s DESIGN.md format</a>,
        which is still in alpha. The colors, type and spacing at the top come from the stylesheet.
      </p>

      <h2 id="add">Add it to your project</h2>
      <p>Save it in the root of your project:</p>
      <Command label="download">{`curl -o DESIGN.md ${site.url}/design.md`}</Command>
      <p>
        Then mention it in the file your agent reads first, such as <code>AGENTS.md</code> or{" "}
        <code>CLAUDE.md</code>:
      </p>
      <Code>Read DESIGN.md before you write any HTML.</Code>
      <p>
        If you use a <a href="/themes/">theme</a>, change the colors at the top of your copy to match.
        The agent needs them only to match other tools. Your pages get theirs from the CSS.
      </p>

      <h2 id="file">The file</h2>
      <p>
        You can also open it <a href="/design.md">as plain text</a>.
      </p>
      <figure>
        <pre tabIndex={0}>
          <code>{designMd()}</code>
        </pre>
        <button type="button" aria-label="Copy DESIGN.md" hidden>
          <svg aria-hidden="true">
            <use href={icon("copy")} />
          </svg>
        </button>
      </figure>
    </Shell>
  );
}
