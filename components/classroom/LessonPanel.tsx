'use client';
import { useEffect, useState } from 'react';
import { useT } from '@/components/I18n';
import type { PanelData } from './types';

/** Facts about this lesson, all taken from the lesson and chapter data. Groups with nothing to show are left out. */
export default function LessonPanel({ p, lessonId, onNavigate }: { p: PanelData; lessonId: string; onNavigate: () => void }) {
  const { t } = useT();
  const [active, setActive] = useState('');

  // Highlight the section being read.
  useEffect(() => {
    setActive('');
    const els = p.sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (seen) setActive(seen.target.id);
    }, { rootMargin: '-72px 0px -65% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [p.sections, lessonId]);

  return (
    <div className="cr-pan">
      <section className="cr-sec">
        <h2 className="cr-h">{t('This lesson')}</h2>
        <p className={`cr-status${p.done ? ' is-done' : ''}`} role="status">{p.done ? t('Completed') : t('Not completed yet')}</p>
        <p className="cr-sub">{t('{done} of {total} lessons done in this chapter', { done: p.chapterDone, total: p.chapterTotal })}</p>
      </section>

      {p.sections.length > 0 && (
        <section className="cr-sec">
          <h2 className="cr-h">{t('In this lesson')}</h2>
          <ol className="cr-toc">
            {p.sections.map((s) => (
              <li key={s.id} className={s.level === 3 ? 'is-sub' : ''}>
                <a href={`#${s.id}`} className={active === s.id ? 'is-active' : ''} aria-current={active === s.id ? 'location' : undefined} onClick={onNavigate}>{s.text}</a>
              </li>
            ))}
          </ol>
        </section>
      )}

      {p.objectives.length > 0 && (
        <section className="cr-sec">
          <h2 className="cr-h">{t('Chapter objectives')}</h2>
          <ul className="cr-list">{p.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
        </section>
      )}

      {p.concepts.length > 0 && (
        <section className="cr-sec">
          <h2 className="cr-h">{t('Important concepts')}</h2>
          <ul className="cr-list">{p.concepts.map((o) => <li key={o}>{o}</li>)}</ul>
        </section>
      )}

      {p.resources.length > 0 && (
        <section className="cr-sec">
          <h2 className="cr-h">{t('Resources')}</h2>
          <ul className="cr-list cr-res">{p.resources.map((r) => <li key={r.href}><a href={r.href} target="_blank" rel="noopener noreferrer">{r.text}<span className="sr-only"> {t('(opens in a new tab)')}</span></a></li>)}</ul>
        </section>
      )}
    </div>
  );
}
