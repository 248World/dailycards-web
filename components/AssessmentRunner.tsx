'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/client-account';
import { useT } from './I18n';
import ProgressBar from './ui/ProgressBar';

type Q = { id: string; kind: string; prompt: string; code?: string; options: { id: string; text: string }[] };
type Result = {
  correct: number; total: number; pct: number; passed: boolean; passMark: number; seconds: number; number: number;
  review: { id: string; prompt: string; yourAnswer: string | null; correctAnswer: string; right: boolean; explanation: string }[];
  chapterCompleted: boolean; unlockedChapter: string | null; courseCompleted: boolean;
};
type Hist = { number: number; pct: number; passed: boolean; submittedAt: string; seconds: number };

export default function AssessmentRunner({ chapterId, courseId, chapterTitle, courseTitle, count, passMark }: {
  chapterId: string; courseId: string; chapterTitle: string; courseTitle: string; count: number; passMark: number;
}) {
  const { t } = useT();
  const [stage, setStage] = useState<'intro' | 'taking' | 'review' | 'result'>('intro');
  const [qs, setQs] = useState<Q[]>([]);
  const [attemptId, setAttemptId] = useState('');
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [hist, setHist] = useState<Hist[]>([]);

  useEffect(() => { fetch(`/api/learn/assessment/history?chapterId=${chapterId}`, { cache: 'no-store' }).then((r) => r.json()).then((d) => setHist(d.attempts ?? [])).catch(() => {}); }, [chapterId, stage]);

  async function start() {
    setBusy(true); setErr('');
    let r = await api('/api/learn/assessment/start', 'POST', { chapterId });
    if (r.status === 401) { await api('/api/learner/guest', 'POST'); r = await api('/api/learn/assessment/start', 'POST', { chapterId }); }
    setBusy(false);
    if (!r.ok) return setErr(t(r.data.error || 'Could not start the assessment.'));
    setQs(r.data.questions); setAttemptId(r.data.attemptId); setAnswers({}); setI(0); setStage('taking');
  }

  async function submit() {
    setBusy(true); setErr('');
    const r = await api('/api/learn/assessment/submit', 'POST', { attemptId, answers });
    setBusy(false);
    if (!r.ok) { setErr(t(r.data.error || 'Could not submit.')); return; }
    setResult(r.data); setStage('result');
  }

  const q = qs[i];
  const answered = Object.keys(answers).length;

  if (stage === 'intro') return (
    <section className="assess-card">
      <p className="crumbs">{courseTitle}</p>
      <h1>{t('{title}: assessment', { title: chapterTitle })}</h1>
      <ul className="checks">
        <li>{t('{n} questions, one at a time.', { n: count })}</li>
        <li>{t('You need {n}% to pass and finish this chapter.', { n: passMark })}</li>
        <li>{t('If you do not pass, you can try again. Each new attempt uses different questions where possible.')}</li>
        <li>{t('Your score is checked on our server.')}</li>
      </ul>
      {hist.length > 0 && (
        <div className="hist"><h2>{t('Your attempts')}</h2>
          <ul>{hist.map((h) => <li key={h.number}>{t('Attempt {n}', { n: h.number })}{t(': ')}<strong>{h.pct}%</strong> {h.passed ? `· ${t('Passed')}` : `· ${t('Not passed')}`}</li>)}</ul>
        </div>
      )}
      {err && <p className="msg-error" role="alert">{err}</p>}
      <div className="row-btns">
        <button className="btn btn-accent" onClick={start} disabled={busy}>{hist.length ? t('Start a new attempt') : t('Start Assessment')}</button>
        <Link className="btn" href={`/learn/${courseId}`}>{t('Back to course')}</Link>
      </div>
    </section>
  );

  if (stage === 'taking' && q) return (
    <section className="assess-card" aria-labelledby="qh">
      <p className="meta" aria-live="polite">{t('Question {n} of {total}', { n: i + 1, total: qs.length })}</p>
      <ProgressBar value={i + 1} max={qs.length} label={t('Assessment progress')} />
      <h1 id="qh" className="q-prompt">{q.prompt}</h1>
      {q.code && <figure className="codeblock"><pre tabIndex={0}><code>{q.code}</code></pre></figure>}
      <fieldset className="options">
        <legend className="sr-only">{t('Choose one answer')}</legend>
        {q.options.map((o) => (
          <label key={o.id} className={`option${answers[q.id] === o.id ? ' picked' : ''}`}>
            <input type="radio" name={q.id} value={o.id} checked={answers[q.id] === o.id} onChange={() => setAnswers({ ...answers, [q.id]: o.id })} />
            <span>{o.text}</span>
          </label>
        ))}
      </fieldset>
      <div className="row-btns">
        <button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>{t('Previous')}</button>
        {i < qs.length - 1
          ? <button className="btn btn-primary" onClick={() => setI(i + 1)}>{t('Next question')}</button>
          : <button className="btn btn-primary" onClick={() => setStage('review')}>{t('Review answers')}</button>}
      </div>
    </section>
  );

  if (stage === 'review') return (
    <section className="assess-card">
      <h1>{t('Ready to submit?')}</h1>
      <p>{t('You answered {n} of {total} questions. Unanswered questions count as wrong. You cannot change answers after submitting.', { n: answered, total: qs.length })}</p>
      <ol className="review-list">
        {qs.map((x, n) => <li key={x.id}><button className="linkbtn" onClick={() => { setI(n); setStage('taking'); }}>{t('Question {n}', { n: n + 1 })}</button> {answers[x.id] ? `· ${t('answered')}` : `· ${t('not answered')}`}</li>)}
      </ol>
      {err && <p className="msg-error" role="alert">{err}</p>}
      <div className="row-btns">
        <button className="btn" onClick={() => { setI(0); setStage('taking'); }}>{t('Go back')}</button>
        <button className="btn btn-accent" onClick={submit} disabled={busy}>{t('Submit assessment')}</button>
      </div>
    </section>
  );

  if (stage === 'result' && result) return (
    <section className="assess-card" aria-live="polite">
      <p className="meta">{t('Attempt {n}', { n: result.number })} · {t('{m}m {s}s', { m: Math.floor(result.seconds / 60), s: result.seconds % 60 })}</p>
      <h1>{result.passed ? t('You passed') : t('Not passed yet')}</h1>
      <p className="score">{result.pct}%</p>
      <div className="scorebar" role="img" aria-label={t('Score {pct}%, pass mark {mark}%', { pct: result.pct, mark: result.passMark })}>
        <span className={result.passed ? 'ok' : ''} style={{ width: `${result.pct}%` }} />
        <i style={{ left: `${result.passMark}%` }} title={t('{n}% to pass', { n: result.passMark })} />
      </div>
      <p className="muted">{t('{n} of {total} correct. The line marks the {mark}% needed to pass.', { n: result.correct, total: result.total, mark: result.passMark })}</p>
      {result.unlockedChapter && <p className="msg-ok">{t('Chapter complete. “{title}” is now unlocked.', { title: result.unlockedChapter })}</p>}
      {result.courseCompleted && <p className="msg-ok">{t('Course complete. Well done!')}</p>}
      <div className="row-btns">
        {result.passed
          ? <Link className="btn btn-accent" href={`/learn/${courseId}`}>{t('Continue course')}</Link>
          : <button className="btn btn-accent" onClick={() => { setStage('intro'); setResult(null); }}>{t('Try again with new questions')}</button>}
        {!result.passed && <Link className="btn" href={`/learn/${courseId}`}>{t('Review the lessons')}</Link>}
      </div>
      <h2 className="section-h">{t('Review')}</h2>
      <ol className="review-detail">
        {result.review.map((r) => (
          <li key={r.id} className={r.right ? 'right' : 'wrong'}>
            <p><strong>{r.prompt}</strong></p>
            <p>{t('Your answer:')} {r.yourAnswer ?? <em>{t('none')}</em>} {r.right ? '✓' : '✗'}</p>
            {!r.right && <p>{t('Correct answer:')} {r.correctAnswer}</p>}
            <p className="muted">{r.explanation}</p>
          </li>
        ))}
      </ol>
    </section>
  );
  return null;
}
