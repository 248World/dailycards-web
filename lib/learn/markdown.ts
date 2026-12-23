import type { Block } from './types.ts';

/**
 * Lesson source format (a small, safe subset of Markdown):
 *   ## Heading / ### Subheading
 *   blank-line separated paragraphs
 *   - list items
 *   ```language ... ```   code blocks
 *   > Important: ... / > Mistake: ... / > Tip: ...   callouts
 *   ![alt text](https://... or /path.png)   images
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
