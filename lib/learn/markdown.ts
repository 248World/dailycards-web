import type { Block } from './types.ts';

/**
 * Lesson source format (a small, safe subset of Markdown):
 *   ## Heading / ### Subheading
 *   blank-line separated paragraphs
 *   - list items
 *   ```language ... ```   code blocks
 *   > Important: ... / > Mistake: ... / > Tip: ...   callouts
 *   ![alt text](https://... or /path.png)   images
 *   | a | b |  then  |---|---|  then rows   tables
 * Inline: `code`, **bold**, [text](https://...). Nothing is ever rendered as raw HTML.
 */
export function parseBody(md: string): Block[] {
  const lines = md.replace(/\r\n?/g, '\n').split('\n');
  const out: Block[] = [];
  let para: string[] = [];
  const flush = () => { if (para.length) { out.push({ type: 'text', text: para.join(' ') }); para = []; } };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fence = line.match(/^```\s*([\w+#.-]*)\s*$/);
    if (fence) {
      flush();
      const code: string[] = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) code.push(lines[i++]);
      out.push({ type: 'code', language: fence[1] || 'text', code: code.join('\n') });
      continue;
    }
    if (!line.trim()) { flush(); continue; }
    const h = line.match(/^(#{2,3})\s+(.+)$/);
    if (h) { flush(); out.push({ type: 'heading', level: h[1].length as 2 | 3, text: h[2].trim() }); continue; }
    const img = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/);
    if (img) {
      flush();
      if (safeUrl(img[2], true)) out.push({ type: 'image', alt: img[1], src: img[2] });
      continue;
    }
    if (/^>\s?/.test(line)) {
      flush();
      const parts = [line.replace(/^>\s?/, '')];
      while (i + 1 < lines.length && /^>\s?/.test(lines[i + 1])) parts.push(lines[++i].replace(/^>\s?/, ''));
      const text = parts.join(' ').trim();
      const m = text.match(/^(Important|Mistake|Tip):\s*(.*)$/i);
      out.push({ type: 'note', kind: (m ? m[1].toLowerCase() : 'important') as 'important' | 'mistake' | 'tip', text: m ? m[2] : text });
      continue;
    }
    if (line.trim().startsWith('|') && i + 1 < lines.length && isTableRule(lines[i + 1])) {
      flush();
      const head = cells(line);
      const rows: string[][] = [];
      i++;
      while (i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) rows.push(fit(cells(lines[++i]), head.length));
      out.push({ type: 'table', head, rows });
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      flush();
      const items = [line.replace(/^[-*]\s+/, '')];
      while (i + 1 < lines.length && /^[-*]\s+/.test(lines[i + 1])) items.push(lines[++i].replace(/^[-*]\s+/, ''));
      out.push({ type: 'list', items });
      continue;
    }
    para.push(line.trim());
  }
  flush();
  return out;
}

const cells = (l: string) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
const isTableRule = (l: string) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l) && l.includes('-') && l.includes('|');
const fit = (r: string[], n: number) => Array.from({ length: n }, (_, k) => r[k] ?? '');

/** Stable anchor id for a heading, from its position and text. Used by the lesson body and the section list. */
export const headingId = (index: number, text: string) =>
  `s${index}-${text.toLowerCase().replace(/`|\*\*/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)}`;

/** Facts the classroom side panel shows, taken straight from the lesson text. Nothing here is generated. */
export function lessonFacts(md: string) {
  const blocks = parseBody(md);
  const plain = (t: string) => parseInline(t).map((s) => s.v).join('');
  const sections: { id: string; text: string; level: 2 | 3 }[] = [];
  const concepts: string[] = [];
  const resources: { text: string; href: string }[] = [];
  const seen = new Set<string>();
  const scan = (t: string) => { for (const s of parseInline(t)) if (s.t === 'link' && !seen.has(s.href)) { seen.add(s.href); resources.push({ text: s.v, href: s.href }); } };
  blocks.forEach((b, i) => {
    if (b.type === 'heading') { sections.push({ id: headingId(i, plain(b.text)), text: plain(b.text), level: b.level }); scan(b.text); }
    else if (b.type === 'text') scan(b.text);
    else if (b.type === 'list') b.items.forEach(scan);
    else if (b.type === 'note') { scan(b.text); if (b.kind === 'important') concepts.push(plain(b.text)); }
  });
  return { sections, concepts, resources };
}

/** Only https links and site-relative paths are allowed, which blocks javascript: and data: URLs. */
export function safeUrl(u: string, allowRelative = false): boolean {
  if (/^https:\/\/[^\s"'<>]+$/i.test(u)) return true;
  return allowRelative && /^\/[^\s"'<>/][^\s"'<>]*$/.test(u);
}

export type Inline = { t: 'text'; v: string } | { t: 'code'; v: string } | { t: 'bold'; v: string } | { t: 'link'; v: string; href: string };

export function parseInline(s: string): Inline[] {
  const out: Inline[] = [];
  const re = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0, m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ t: 'text', v: s.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ t: 'code', v: m[1] });
    else if (m[2] !== undefined) out.push({ t: 'bold', v: m[2] });
    else if (safeUrl(m[4])) out.push({ t: 'link', v: m[3], href: m[4] });
    else out.push({ t: 'text', v: m[3] });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ t: 'text', v: s.slice(last) });
  return out;
}

/** Rough reading time in minutes (at least 1). */
export const readingMinutes = (md: string) => Math.max(1, Math.round(md.split(/\s+/).filter(Boolean).length / 200));
