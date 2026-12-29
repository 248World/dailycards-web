'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { api } from '@/lib/client-account';
import { useT } from './I18n';

type Task = { task: string; hint?: string };
type Line = { kind: 'cmd' | 'out' | 'err' | 'info'; text: string };
type Props = { exerciseId: string; tasks: Task[]; startStep: number; backHref: string; solutionUrl: string; next: { href: string; label: string; sub: string } };

/** A guided terminal. Each command is sent to the server, which checks it against the current step. Nothing is run. */
export default function TerminalLab({ exerciseId, tasks, startStep, backHref, solutionUrl, next }: Props) {
  const router = useRouter();
  const { t } = useT();
  const total = tasks.length;
  const [step, setStep] = useState(Math.min(startStep, total));
  const [lines, setLines] = useState<Line[]>(() => [
    { kind: 'info', text: t('Guided terminal. Type the command for the current task. Type help for tips.') },
    ...(startStep > 0 ? [{ kind: 'info' as const, text: t('Welcome back: {n} of {total} steps already done.', { n: Math.min(startStep, total), total }) }] : []),
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [solution, setSolution] = useState<string | null>(null);
  const history = useRef<string[]>([]); const hi = useRef(-1);
  const logRef = useRef<HTMLDivElement>(null);
  const done = step >= total;

  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight }); }, [lines]);

  const add = (...l: Line[]) => setLines((x) => [...x, ...l].slice(-300));

  async function post(payload: Record<string, unknown>) {
    let r = await api('/api/learn/terminal', 'POST', { exerciseId, ...payload });
    if (r.status === 401) { await api('/api/learner/guest', 'POST'); r = await api('/api/learn/terminal', 'POST', { exerciseId, ...payload }); }
    return r;
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const cmd = input.trim();
    if (!cmd || busy) return;
    setInput(''); hi.current = -1;
    history.current = [cmd, ...history.current].slice(0, 50);
    add({ kind: 'cmd', text: cmd });
    if (cmd === 'clear') return setLines([]);
    if (cmd === 'help') return add({ kind: 'info', text: t('Type the command that does what the task says. Words in a command are separated by spaces.') + '\n' + t('help  show this   hint  a nudge for this step   clear  empty the screen') });
    if (cmd === 'hint') return add({ kind: 'info', text: tasks[step]?.hint || t('No hint for this step. Re-read the task carefully.') });
    if (done) return add({ kind: 'info', text: t('This exercise is finished. Use "Practise again" to restart it.') });
    setBusy(true);
    const r = await post({ command: cmd });
    setBusy(false);
    if (!r.ok) return add({ kind: 'err', text: t(r.data.error || 'Something went wrong. Try again.') });
    if (r.data.matched) {
      if (r.data.output) add({ kind: 'out', text: r.data.output });
      setStep(r.data.step);
      if (r.data.done) {
        add({ kind: 'info', text: t('All steps complete.') });
        setMsg(r.data.unlockedChapter ? t('Exercise complete. “{title}” is now unlocked.', { title: r.data.unlockedChapter }) : t('Exercise complete. Progress saved.'));
        router.refresh();
      }
    } else add({ kind: 'err', text: r.data.message });
  }

  async function restart() {
    const r = await post({ reset: true });
    if (!r.ok) return setMsg(t(r.data.error || 'Could not restart.'));
    setStep(0); setMsg(''); setSolution(null); setLines([{ kind: 'info', text: t('Restarted from step 1.') }]);
  }

  async function showSolution() {
    const r = await fetch(solutionUrl); const j = await r.json().catch(() => ({}));
    setMsg(r.ok ? '' : t(j.error || 'Could not load the answers.')); if (r.ok) setSolution(j.solution);
  }

  return (
    <div className="term">
      <ol className="term-steps" aria-label={t('Steps')}>
        {tasks.map((tk, i) => (
          <li key={i} className={i < step ? 'done' : i === step ? 'now' : ''} aria-current={i === step ? 'step' : undefined}>
            <span className="term-n" aria-hidden="true">{i < step ? '✓' : i + 1}</span>
            <span>{i <= step ? tk.task : t('Locked until the previous step is done.')}</span>
          </li>
        ))}
      </ol>
      <div className="term-box">
        <div className="term-log" ref={logRef} role="log" aria-live="polite" tabIndex={0} aria-label={t('Terminal output')}>
          {lines.map((l, i) => (<div key={i} className={`term-${l.kind}`}>{l.kind === 'cmd' ? <><span className="term-ps">$</span> {l.text}</> : l.text}</div>))}
        </div>
        <form onSubmit={submit} className="term-in">
          <label htmlFor="term-input" className="sr-only">{t('Terminal command')}</label>
          <span className="term-ps" aria-hidden="true">$</span>
          <input
            id="term-input" value={input} onChange={(e) => setInput(e.target.value)} disabled={busy} maxLength={200}
            autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} placeholder={done ? t('All steps complete') : t('type a command and press Enter')}
            onKeyDown={(e) => {
              if (e.key === 'ArrowUp' && history.current.length) { e.preventDefault(); hi.current = Math.min(hi.current + 1, history.current.length - 1); setInput(history.current[hi.current]); }
              if (e.key === 'ArrowDown') { e.preventDefault(); hi.current = Math.max(hi.current - 1, -1); setInput(hi.current < 0 ? '' : history.current[hi.current]); }
            }}
          />
        </form>
      </div>
      {msg && <p className="msg-ok" role="status">{msg}</p>}
      <div className="lab-actions">
        {done && <button className="btn" onClick={restart}>{t('Practise again')}</button>}
        {done && <button className="btn" onClick={showSolution}>{t('Show the commands')}</button>}
        {!done && step > 0 && <button className="btn" onClick={restart}>{t('Start over')}</button>}
        {done && <Link className="btn btn-primary" href={next.href}>{next.label}: {next.sub}</Link>}
        <Link className={done ? 'linkbtn' : 'btn'} href={backHref}>{t('Back to the course')}</Link>
      </div>
      {solution !== null && <pre className="lab-console">{solution}</pre>}
    </div>
  );
}
