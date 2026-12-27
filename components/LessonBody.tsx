import CopyButton from '@/components/CopyButton';
import { headingId, parseBody, parseInline } from '@/lib/learn/markdown';
import { highlight } from '@/lib/learn/highlight';
import type { Block } from '@/lib/learn/types';

function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((s, i) =>
        s.t === 'code' ? <code key={i}>{s.v}</code>
        : s.t === 'bold' ? <strong key={i}>{s.v}</strong>
        : s.t === 'link' ? <a key={i} href={s.href} rel="noopener noreferrer" target="_blank">{s.v}</a>
        : <span key={i}>{s.v}</span>)}
    </>
  );
}

const NOTE_LABEL = { important: 'Important', mistake: 'Common mistake', tip: 'Tip' } as const;
const plain = (t: string) => parseInline(t).map((s) => s.v).join('');

function BlockView({ b, i }: { b: Block; i: number }) {
  switch (b.type) {
    case 'heading': {
      const id = headingId(i, plain(b.text));
      return b.level === 2 ? <h2 id={id}><Inline text={b.text} /></h2> : <h3 id={id}><Inline text={b.text} /></h3>;
    }
    case 'text': return <p><Inline text={b.text} /></p>;
    case 'list': return <ul>{b.items.map((t, k) => <li key={k}><Inline text={t} /></li>)}</ul>;
    case 'code': return (
      <figure className="codeblock">
        <figcaption><span>{b.language}</span><CopyButton text={b.code} /></figcaption>
        <pre tabIndex={0}><code>{highlight(b.code, b.language).map((t, k) => t.t === 'plain' ? t.v : <span key={k} className={`tk-${t.t}`}>{t.v}</span>)}</code></pre>
      </figure>
    );
    case 'note': return (
      <aside className={`note note-${b.kind}`}>
        <strong>{NOTE_LABEL[b.kind]}</strong>
        <p><Inline text={b.text} /></p>
      </aside>
    );
    case 'table': return (
      <div className="table-wrap" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead><tr>{b.head.map((h, k) => <th key={k} scope="col"><Inline text={h} /></th>)}</tr></thead>
          <tbody>{b.rows.map((r, k) => <tr key={k}>{r.map((c, m) => <td key={m}><Inline text={c} /></td>)}</tr>)}</tbody>
        </table>
      </div>
    );
    // Images are limited to https or site-relative sources by the parser.
    case 'image': return <figure className="lesson-img"><img src={b.src} alt={b.alt} loading="lazy" /></figure>;
  }
}

/** Renders restricted-Markdown lesson text as React elements. No raw HTML is ever injected. */
export default function LessonBody({ body }: { body: string }) {
  return <div className="lesson-body">{parseBody(body).map((b, i) => <BlockView key={i} b={b} i={i} />)}</div>;
}
