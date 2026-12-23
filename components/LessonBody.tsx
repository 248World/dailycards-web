import { parseBody, parseInline } from '@/lib/learn/markdown';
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

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case 'heading': return b.level === 2 ? <h2><Inline text={b.text} /></h2> : <h3><Inline text={b.text} /></h3>;
    case 'text': return <p><Inline text={b.text} /></p>;
    case 'list': return <ul>{b.items.map((t, i) => <li key={i}><Inline text={t} /></li>)}</ul>;
    case 'code': return (
      <figure className="codeblock">
        <figcaption>{b.language}</figcaption>
        <pre tabIndex={0}><code>{b.code}</code></pre>
      </figure>
    );
    case 'note': return (
      <aside className={`note note-${b.kind}`}>
        <strong>{NOTE_LABEL[b.kind]}</strong>
        <p><Inline text={b.text} /></p>
      </aside>
    );
    // Images are limited to https or site-relative sources by the parser.
    case 'image': return <figure className="lesson-img"><img src={b.src} alt={b.alt} loading="lazy" /></figure>;
  }
}

/** Renders restricted-Markdown lesson text as React elements. No raw HTML is ever injected. */
export default function LessonBody({ body }: { body: string }) {
  return <div className="lesson-body">{parseBody(body).map((b, i) => <BlockView key={i} b={b} />)}</div>;
}
