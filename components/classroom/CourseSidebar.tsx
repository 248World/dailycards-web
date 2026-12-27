'use client';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import ProgressBar from '@/components/ui/ProgressBar';
import Icon from './icons';
import type { ClassroomData, OutlineChapter } from './types';

const KEY = 'dc-cr-open';
const STATE_TEXT = { locked: 'Locked', available: 'Not started', in_progress: 'In progress', completed: 'Completed' } as const;

function Mark({ c }: { c: OutlineChapter }) {
  return (
    <span className={`cr-mark cr-mark-${c.state}`} aria-hidden="true">
      {c.state === 'completed' ? <Icon n="check" size={13} /> : c.state === 'locked' ? <Icon n="lock" size={12} /> : String(c.n).padStart(2, '0')}
    </span>
  );
}

/** The course outline: chapters expand and collapse, the lesson being read is marked, locked chapters show no lesson titles. */
export default function CourseSidebar({ data, onNavigate }: { data: ClassroomData; onNavigate: () => void }) {
  const current = data.chapters.find((c) => c.current)?.id;
  const [open, setOpen] = useState<Set<string>>(() => new Set(current ? [current] : []));
  const nav = useRef<HTMLElement>(null);

  // Restore which chapters the learner had open in this course, always keeping the current chapter open.
  useLayoutEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(`${KEY}:${data.courseId}`) || '[]') as string[];
      setOpen(new Set([...saved, ...(current ? [current] : [])]));
    } catch { /* storage unavailable: the default stays */ }
  }, [data.courseId, current]);

  useEffect(() => { try { sessionStorage.setItem(`${KEY}:${data.courseId}`, JSON.stringify([...open])); } catch { /* ignore */ } }, [open, data.courseId]);
  useEffect(() => { nav.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' }); }, [data.lessonId]);

  const toggle = (id: string) => setOpen((o) => { const n = new Set(o); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const pct = data.lessonsTotal ? Math.round((data.lessonsDone / data.lessonsTotal) * 100) : 0;

  return (
    <nav className="cr-nav" aria-label="Course contents" ref={nav}>
      <div className="cr-course">
        <span className="cr-tile" aria-hidden="true">{data.tech.slice(0, 2)}</span>
        <div>
          <p className="cr-course-t">{data.courseTitle}</p>
          <p className="cr-course-s">{data.tech}</p>
        </div>
      </div>
      <div className="cr-prog">
        <ProgressBar value={data.lessonsDone} max={data.lessonsTotal} label="Course progress" />
        <p>{data.lessonsDone} of {data.lessonsTotal} lessons &middot; {pct}%</p>
      </div>
      <Link className="btn btn-sm cr-overview" href={`/learn/${data.courseId}`} onClick={onNavigate}><Icon n="book" size={16} />Course overview</Link>

      <ol className="cr-chapters">
        {data.chapters.map((c) => {
          const isOpen = open.has(c.id);
          const panelId = `cr-ch-${c.id}`;
          return (
            <li key={c.id} className={`cr-ch cr-ch-${c.state}${c.current ? ' is-current' : ''}`}>
              <button type="button" className="cr-ch-h" aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggle(c.id)}>
                <Mark c={c} />
                <span className="cr-ch-t">{c.title}<span className="sr-only"> ({STATE_TEXT[c.state]})</span></span>
                <span className="cr-ch-n">{c.state === 'locked' ? '' : `${c.done}/${c.total}`}</span>
                <span className={`cr-chev${isOpen ? ' is-open' : ''}`}><Icon n="chev" size={16} /></span>
              </button>
              {isOpen && (
                <div id={panelId} className="cr-ch-b">
                  {c.state === 'locked' && <p className="cr-locked-note">Finish the chapter before this one to unlock {c.total} {c.total === 1 ? 'lesson' : 'lessons'}.</p>}
                  <ol className="cr-lessons">
                    {c.lessons.map((l, i) => l.title === null ? (
                      <li key={l.id} className="cr-l is-locked"><span className="cr-l-in"><Icon n="lock" size={14} /><span>Lesson {i + 1}<span className="sr-only"> (locked)</span></span></span></li>
                    ) : (
                      <li key={l.id} className={`cr-l${l.current ? ' is-current' : ''}${l.done ? ' is-done' : ''}`}>
                        <Link href={`/learn/${data.courseId}/${l.id}`} className="cr-l-in" aria-current={l.current ? 'page' : undefined} onClick={onNavigate}>
                          <span className="cr-l-mark" aria-hidden="true">{l.done ? <Icon n="check" size={12} /> : l.current ? <Icon n="right" size={12} /> : null}</span>
                          <span>{l.title}{l.done && <span className="sr-only"> (completed)</span>}</span>
                        </Link>
                      </li>
                    ))}
                    {c.exercises.map((x) => (
                      <li key={x.id} className={`cr-l cr-l-x${x.done ? ' is-done' : ''}`}>
                        <Link href={`/learn/${data.courseId}/lab/${x.id}`} className="cr-l-in" onClick={onNavigate}>
                          <span className="cr-l-mark" aria-hidden="true">{x.done ? <Icon n="check" size={12} /> : <Icon n="code" size={12} />}</span>
                          <span>{x.title}<span className="cr-l-tag">{x.required ? 'Practice' : 'Optional'}</span>{x.done && <span className="sr-only"> (completed)</span>}</span>
                        </Link>
                      </li>
                    ))}
                    {c.assessment && (
                      <li className={`cr-l cr-l-x${c.assessment.status === 'passed' ? ' is-done' : ''}`}>
                        {c.assessment.status === 'waiting' ? (
                          <span className="cr-l-in is-wait"><span className="cr-l-mark" aria-hidden="true"><Icon n="flag" size={12} /></span><span>Chapter assessment<span className="cr-l-tag">Finish the lessons first</span></span></span>
                        ) : (
                          <Link href={c.assessment.href} className="cr-l-in" onClick={onNavigate}>
                            <span className="cr-l-mark" aria-hidden="true">{c.assessment.status === 'passed' ? <Icon n="check" size={12} /> : <Icon n="flag" size={12} />}</span>
                            <span>Chapter assessment<span className="cr-l-tag">{c.assessment.status === 'passed' ? `Passed ${c.assessment.pct ?? ''}%` : 'Ready'}</span></span>
                          </Link>
                        )}
                      </li>
                    )}
                  </ol>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
