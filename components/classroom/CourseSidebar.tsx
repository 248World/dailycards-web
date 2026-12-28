'use client';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import ProgressBar from '@/components/ui/ProgressBar';
import type { ClassroomData, OutlineChapter } from './types';

const KEY = 'dc-cr-open';
const STATE_TEXT = { locked: 'Locked', available: 'Not started', in_progress: 'In progress', completed: 'Completed' } as const;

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
  useEffect(() => { nav.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' }); }, [data.lessonId, data.activeId]);

  const toggle = (id: string) => setOpen((o) => { const n = new Set(o); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const pct = data.lessonsTotal ? Math.round((data.lessonsDone / data.lessonsTotal) * 100) : 0;

  return (
    <nav className="cr-nav" aria-label="Course contents" ref={nav}>
      <div className="cr-course">
        <p className="cr-course-s">{data.tech}</p>
        <p className="cr-course-t">{data.courseTitle}</p>
      </div>
      <div className="cr-prog">
        <ProgressBar value={data.lessonsDone} max={data.lessonsTotal} label="Course progress" />
        <p>{data.lessonsDone} of {data.lessonsTotal} lessons &middot; {pct}%</p>
      </div>
      <Link className="cr-overview" href={`/learn/${data.courseId}`} onClick={onNavigate}>Course overview</Link>

      <ol className="cr-chapters">
        {data.chapters.map((c) => {
          const isOpen = open.has(c.id);
          const panelId = `cr-ch-${c.id}`;
          return (
            <li key={c.id} className={`cr-ch cr-ch-${c.state}${c.current ? ' is-current' : ''}`}>
              <button type="button" className="cr-ch-h" aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggle(c.id)}>
                <span className="cr-ch-no" aria-hidden="true">{c.n}.</span>
                <span className="cr-ch-t">{c.title}<span className="sr-only"> ({STATE_TEXT[c.state]})</span></span>
                <span className="cr-ch-n">{c.state === 'locked' ? 'Locked' : c.state === 'completed' ? 'Done' : `${c.done}/${c.total}`}</span>
              </button>
              {isOpen && (
                <div id={panelId} className="cr-ch-b">
                  {c.state === 'locked' && <p className="cr-locked-note">Finish the chapter before this one to unlock {c.total} {c.total === 1 ? 'lesson' : 'lessons'}.</p>}
                  <ol className="cr-lessons">
                    {c.lessons.map((l, i) => l.title === null ? (
                      <li key={l.id} className="cr-l is-locked"><span className="cr-l-in"><span>Lesson {i + 1}</span><span className="cr-l-tag">Locked</span></span></li>
                    ) : (
                      <li key={l.id} className={`cr-l${l.current ? ' is-current' : ''}${l.done ? ' is-done' : ''}`}>
                        <Link href={`/learn/${data.courseId}/${l.id}`} className="cr-l-in" aria-current={l.current ? 'page' : undefined} onClick={onNavigate}>
                          <span>{l.title}</span>
                          {l.done && <span className="cr-l-tag">Done</span>}
                        </Link>
                      </li>
                    ))}
                    {c.exercises.map((x) => (
                      <li key={x.id} className={`cr-l cr-l-x${x.done ? ' is-done' : ''}${data.kind === 'exercise' && data.activeId === x.id ? ' is-current' : ''}`}>
                        <Link href={`/learn/${data.courseId}/lab/${x.id}`} className="cr-l-in" aria-current={data.kind === 'exercise' && data.activeId === x.id ? 'page' : undefined} onClick={onNavigate}>
                          <span>{x.title}<span className="cr-l-sub">{x.required ? 'Practice' : 'Optional practice'}</span></span>
                          {x.done && <span className="cr-l-tag">Done</span>}
                        </Link>
                      </li>
                    ))}
                    {c.assessment && (
                      <li className={`cr-l cr-l-x${c.assessment.status === 'passed' ? ' is-done' : ''}${data.kind === 'assessment' && data.activeId === c.id ? ' is-current' : ''}`}>
                        {c.assessment.status === 'waiting' ? (
                          <span className="cr-l-in is-wait"><span>Chapter assessment<span className="cr-l-sub">Finish the lessons first</span></span></span>
                        ) : (
                          <Link href={c.assessment.href} className="cr-l-in" aria-current={data.kind === 'assessment' && data.activeId === c.id ? 'page' : undefined} onClick={onNavigate}>
                            <span>Chapter assessment<span className="cr-l-sub">{c.assessment.status === 'passed' ? `Passed, ${c.assessment.pct ?? ''}%` : 'Ready to start'}</span></span>
                            {c.assessment.status === 'passed' && <span className="cr-l-tag">Done</span>}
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
