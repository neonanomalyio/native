/**
 * Docs only: syntax colors for code blocks, painted with the CSS Custom
 * Highlight API. The script registers text ranges by name and docs.css colors
 * them with ::highlight(). No spans, classes or attributes are added, so the
 * markup stays plain. Without JavaScript, or in a browser without the API,
 * code is still readable, in one color.
 */
const source = () => {
  if (!("highlights" in CSS) || typeof Highlight !== "function") return;

  const names = ["tag", "attr", "string", "comment", "keyword", "number", "punct", "property", "command"] as const;
  type Name = (typeof names)[number];
  type Token = [start: number, end: number, name: Name];

  const js =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(?<=\s)([a-zA-Z][\w-]*)(?==[{\"'])|\b(import|export|from|default|const|let|var|function|return|async|await|if|else|for|new|type|interface|extends|true|false|null|undefined|use server|use client)\b|(<\/?[A-Za-z][\w.]*|\/?>)|\b(\d+(?:\.\d+)?)\b/g;
  const css =
    /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(@[\w-]+|!important)|^\s*(-{0,2}[a-zA-Z][\w-]*)(?=\s*:(?![^\n]*\{))|((?<![\w-])-?\d*\.?\d+(?:%|[a-z]+)?)\b|([{}();:,])/gm;
  const shell = /(#[^\n]*)|("(?:\\.|[^"\\\n])*"|'[^'\n]*')|^(\s*(?:\$\s+)?[\w@.\/-]+)|(\s--?[\w-]+)/gm;
  const markdown = /^(#{1,6} [^\n]*)|(`[^`\n]+`)|(\[[^\]\n]+\])(\([^)\n]+\))|^(\s*(?:[-*+]|\d+\.)\s)/gm;

  function html(text: string, offset = 0): Token[] {
    const out: Token[] = [];
    const tags = /(<!--[\s\S]*?-->)|<(\/?)([A-Za-z][\w:-]*)([^>]*?)(\/?)>/g;
    for (const m of text.matchAll(tags)) {
      const at = offset + m.index;
      if (m[1]) { out.push([at, at + m[0].length, "comment"]); continue; }
      out.push([at, at + 1 + m[2].length, "punct"]);
      out.push([at + 1 + m[2].length, at + 1 + m[2].length + m[3].length, "tag"]);
      const attrsAt = at + 1 + m[2].length + m[3].length;
      for (const a of m[4].matchAll(/([^\s=\/"']+)(?:(=)("[^"]*"|'[^']*'|[^\s"']+))?/g)) {
        const s = attrsAt + a.index;
        out.push([s, s + a[1].length, "attr"]);
        if (a[3]) {
          out.push([s + a[1].length, s + a[1].length + 1, "punct"]);
          out.push([s + a[1].length + 1, s + a[0].length, "string"]);
        }
      }
      out.push([at + m[0].length - 1 - m[5].length, at + m[0].length, "punct"]);
    }
    return out;
  }

  function scan(text: string, re: RegExp, groups: (Name | null)[]): Token[] {
    const out: Token[] = [];
    for (const m of text.matchAll(re)) {
      let at = m.index;
      for (let g = 1; g < m.length; g++) {
        if (m[g] === undefined) continue;
        const start = text.indexOf(m[g], at);
        const name = groups[g - 1];
        if (name) out.push([start, start + m[g].length, name]);
        at = start + m[g].length;
      }
    }
    return out;
  }

  function tokens(text: string): Token[] {
    // Leading comments say nothing about the language, so look past them.
    const t = text.replace(/^(\s*(\/\*[\s\S]*?\*\/|\/\/[^\n]*))*\s*/, "");
    if (/^(#{1,6} |---\n)/.test(t)) return scan(text, markdown, ["keyword", "string", "attr", "comment", "punct"]);
    if (/^(\$ |(npm|pnpm|npx|yarn|curl|git) )/.test(t)) return scan(text, shell, ["comment", "string", "command", "attr"]);
    if (/^(import|export|const|function|"use |'use )/m.test(t)) return scan(text, js, ["comment", "string", "attr", "keyword", "tag", "number"]);
    if (t.startsWith("<")) return html(text);
    if (/^(@[\w-]+|:root|[\w\s.:#\[\]="*^$|>~+(),-]+\{)/.test(t)) return scan(text, css, ["comment", "string", "keyword", "property", "number", "punct"]);
    return [];
  }

  const sets = new Map(names.map((n) => [n, new Highlight()]));
  sets.forEach((h, n) => CSS.highlights.set(`code-${n}`, h));

  function paint() {
    sets.forEach((h) => h.clear());
    document.querySelectorAll("pre > code").forEach((code) => {
      const node = code.firstChild;
      if (!node || node !== code.lastChild || node.nodeType !== Node.TEXT_NODE) return;
      const text = node.textContent ?? "";
      for (const [start, end, name] of tokens(text)) {
        if (end <= start) continue;
        const range = new Range();
        range.setStart(node, start);
        range.setEnd(node, end);
        sets.get(name)!.add(range);
      }
    });
  }

  paint();
  // The theme builder rewrites its CSS as you pick; repaint when any code changes.
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; paint(); });
  }).observe(document.body, { subtree: true, childList: true, characterData: true });
};

export const highlightScript = `(${source.toString()})();`;
