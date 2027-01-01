'use client';
import { useEffect, useRef, useState } from 'react';
import { useT } from './I18n';
import { webDoc } from '@/lib/learn/web-harness';

export type Check = { name: string; check: string };
export type RunResult = { timeout?: boolean; error?: string; logs: string[]; results: { ok: boolean; msg?: string }[] };

type Props = {
  language?: 'javascript' | 'python' | 'web';
  starter: string; checks: Check[]; hints?: string[];
  /** Called when every test passes. */
  onPass?: () => void;
  /** True once the learner has completed the exercise. */
  passed?: boolean;
  /** Where to fetch the reference solution (the server only allows it after completion). */
  solutionUrl?: string;
  storageKey?: string;
};

type PyAssets = { mjs: string; asm: string; wasm: ArrayBuffer; zip: ArrayBuffer; lock: string };
const WEB_TIMEOUT_MS = 4000;
let pyAssets: Promise<PyAssets> | null = null;
/** Downloads the Python engine from this site once per page visit. It is handed to the sandbox in memory because the sandbox has no network. */
function loadPyAssets(): Promise<PyAssets> {
  if (!pyAssets) {
    const get = async (f: string, buf: boolean) => { const r = await fetch(`/pyodide/${f}`); if (!r.ok) throw new Error('Could not download Python.'); return buf ? r.arrayBuffer() : r.text(); };
    pyAssets = Promise.all([get('pyodide.mjs', false), get('pyodide.asm.mjs', false), get('pyodide.asm.wasm', true), get('python_stdlib.zip', true), get('pyodide-lock.json', false)])
      .then(([mjs, asm, wasm, zip, lock]) => ({ mjs, asm, wasm, zip, lock }) as PyAssets).catch((e) => { pyAssets = null; throw e; });
  }
  return pyAssets;
}

/** Editor + sandboxed runner. Learner code runs only inside a sandboxed iframe's worker; see lib/learn/sandbox.ts. */
export default function CodeRunner({ language = 'javascript', starter, checks, hints = [], onPass, passed = false, solutionUrl, storageKey }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const { t } = useT();
  const nonce = useRef('');
  const pending = useRef<((r: RunResult) => void) | null>(null);
  const [ready, setReady] = useState(false);
  const [code, setCode] = useState(starter);
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<RunResult | null>(null);
  const [shownHints, setShownHints] = useState(0);
  const [solution, setSolution] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const py = language === 'python';
  const web = language === 'web';
  const prev = useRef<HTMLIFrameElement>(null);
  const [doc, setDoc] = useState('');
  const [pk, setPk] = useState(0);
  const watchdog = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [pyState, setPyState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    if (!storageKey) return;
    try { const v = localStorage.getItem(storageKey); if (v !== null) setCode(v); } catch { /* storage can be unavailable */ }
  }, [storageKey]);

  useEffect(() => {
    function onMsg(e: MessageEvent) {
      if (e.source !== frame.current?.contentWindow && e.source !== prev.current?.contentWindow) return; // only our own sandbox or preview may talk to us
      const d = e.data as { type?: string; nonce?: string } & Partial<RunResult>;
      if (d?.type === 'ready') return setReady(true);
      if (d?.type === 'pyready') return setPyState('ready');
      if (d?.type === 'pyfail') { setPyState('error'); setMsg(t((d as { error?: string }).error || 'Python could not start.')); return; }
      if (d?.type === 'webloaded' && e.source === prev.current?.contentWindow && pending.current) {
        prev.current?.contentWindow?.postMessage({ type: 'webtests', nonce: nonce.current, checks }, '*');
        return;
      }
      if (d?.type === 'result' && d.nonce === nonce.current && pending.current) {
        if (watchdog.current) clearTimeout(watchdog.current);
        const cb = pending.current; pending.current = null;
        cb({ timeout: d.timeout, error: d.error, logs: Array.isArray(d.logs) ? d.logs.map(String) : [], results: Array.isArray(d.results) ? d.results : [] });
      }
    }
    window.addEventListener('message', onMsg);
    // The sandbox can finish loading before this listener exists, so ask it until it answers.
    const ping = setInterval(() => frame.current?.contentWindow?.postMessage({ type: 'ping' }, '*'), 250);
    return () => { window.removeEventListener('message', onMsg); clearInterval(ping); };
  }, []);


  function edit(v: string) {
    setCode(v);
    if (storageKey) { try { localStorage.setItem(storageKey, v); } catch { /* ignore */ } }
  }

  function runWeb() {
    if (busy) return;
    setBusy(true); setMsg('');
    nonce.current = Math.random().toString(36).slice(2);
    pending.current = (r) => {
      setBusy(false); setRes(r);
      if (!r.timeout && !r.error && checks.length > 0 && checks.every((_, i) => r.results[i]?.ok)) onPass?.();
    };
    // A page that never finishes (an endless loop in a script) is thrown away: a fresh, empty preview replaces it.
    if (watchdog.current) clearTimeout(watchdog.current);
    watchdog.current = setTimeout(() => {
      const cb = pending.current; pending.current = null;
      setDoc(''); setPk((k) => k + 1);
      cb?.({ timeout: true, logs: [], results: [] });
    }, WEB_TIMEOUT_MS);
    setDoc(webDoc(code)); setPk((k) => k + 1);
  }
  // The preview shell has loaded: send it the learner's page. The page then says when it has finished loading, and the tests go in.
  function onPreviewLoad() {
    if (!doc) return;
    prev.current?.contentWindow?.postMessage({ type: 'webdoc', html: doc }, '*');
  }

  function run() {
    if (web) return runWeb();
    const win = frame.current?.contentWindow;
    if (!win || busy) return;
    setBusy(true); setMsg('');
    nonce.current = Math.random().toString(36).slice(2);
    pending.current = (r) => {
      setBusy(false); setRes(r);
      if (py && r.timeout) setPyState('loading'); // the sandbox restarts Python after a stuck run
      if (!r.timeout && !r.error && checks.length > 0 && checks.every((_, i) => r.results[i]?.ok)) onPass?.();
    };
    win.postMessage({ type: 'run', lang: language, nonce: nonce.current, code, checks }, '*');
  }

  // Python: once the sandbox is up, fetch the engine and hand it over. This happens once; later exercises reuse it.
  useEffect(() => {
    if (!py || !ready) return;
    let live = true;
    loadPyAssets().then((a) => { if (live) frame.current?.contentWindow?.postMessage({ type: 'pyinit', assets: a }, '*'); }).catch(() => { if (live) { setPyState('error'); setMsg(t('Could not download Python. Check your connection and reload the page.')); } });
    return () => { live = false; };
  }, [py, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  async function showSolution() {
    if (!solutionUrl) return;
    const r = await fetch(solutionUrl);
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setMsg(t(j.error || 'Could not load the solution.'));
    setSolution(j.solution);
  }

  const allOk = !!res && !res.timeout && !res.error && checks.length > 0 && checks.every((_, i) => res.results[i]?.ok);

  return (
    <div className="lab">
      {!web && <iframe ref={frame} title={t('Code sandbox')} sandbox="allow-scripts" src="/sandbox" className="lab-frame" aria-hidden="true" tabIndex={-1} />}
      <label className="lab-label" htmlFor="lab-code">{t('Your code')}</label>
      <textarea
        id="lab-code" className="lab-code" value={code} rows={web ? 18 : 14} spellCheck={false} autoCapitalize="off" autoCorrect="off"
        onChange={(e) => edit(e.target.value)}
        onKeyDown={(e) => {
          // Tab inserts spaces so the editor is usable. Press Escape first to let Tab leave the field (keyboard users).
          const t = e.currentTarget;
          if (e.key === 'Escape') { t.dataset.free = '1'; return; }
          if (e.key === 'Tab' && !e.shiftKey && t.dataset.free !== '1') {
            e.preventDefault();
            const s = t.selectionStart;
            edit(code.slice(0, s) + '  ' + code.slice(t.selectionEnd));
            requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = s + 2; });
          } else if (e.key !== 'Tab') delete t.dataset.free;
        }}
      />
      <div className="lab-actions">
        <button className="btn btn-accent" onClick={run} disabled={!(web ? true : py ? ready && pyState === 'ready' : ready) || busy}>{busy ? t('Running…') : py && pyState === 'loading' ? t('Loading Python…') : t('Run tests')}</button>
        <button className="btn" onClick={() => { edit(starter); setRes(null); }}>{t('Reset code')}</button>
        {shownHints < hints.length && <button className="btn" onClick={() => setShownHints((n) => n + 1)}>{t('Show a hint')}</button>}
        {solutionUrl && passed && <button className="btn" onClick={showSolution}>{t('Show the solution')}</button>}
      </div>
      {web && (
        <>
          <h3 className="lab-ph">{t('Preview')}</h3>
          {doc ? <iframe key={pk} ref={prev} title={t('Preview of your page')} sandbox="allow-scripts" src="/preview" onLoad={onPreviewLoad} className="lab-preview" /> : <p className="lab-preview lab-preview-empty">{t('Press Run tests to see your page here.')}</p>}
        </>
      )}
      {msg && <p className="msg-error" role="alert">{msg}</p>}
      {hints.slice(0, shownHints).map((h, i) => <p key={i} className="lab-hint"><strong>{t('Hint {n}:', { n: i + 1 })}</strong> {h}</p>)}

      {res && (
        <div className="lab-out" role="status" aria-live="polite">
          {res.timeout && <p className="msg-error">{t('Your code took longer than {n} seconds and was stopped. Check for a loop that never ends.', { n: py ? 6 : web ? 4 : 3 })}</p>}
          {res.error && <p className="msg-error">{res.error}</p>}
          {res.logs.length > 0 && (<><h3>{t('Console output')}</h3><pre className="lab-console">{res.logs.join('\n')}</pre></>)}
          {!res.timeout && (
            <>
              <h3>{t('Tests')}</h3>
              <ul className="lab-tests">
                {checks.map((c, i) => {
                  const r = res.results[i];
                  return (
                    <li key={i} className={r?.ok ? 'ok' : 'bad'}>
                      <span aria-hidden="true">{r?.ok ? '✓' : '✗'}</span> {t(c.name)}
                      {r && !r.ok && r.msg ? <span className="lab-why"> — {r.msg}</span> : null}
                      {!r ? <span className="lab-why"> — {t('did not run')}</span> : null}
                    </li>
                  );
                })}
              </ul>
              {allOk && <p className="msg-ok">{t('All tests passed.')}</p>}
            </>
          )}
        </div>
      )}
      {solution !== null && (<><h3>{t('Reference solution')}</h3><pre className="lab-console">{solution}</pre></>)}
    </div>
  );
}
