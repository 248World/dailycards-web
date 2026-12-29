// The sandbox page and worker source for running learner JavaScript. Pure strings, so it can be reviewed in one place.
//
// Defences, from the outside in:
//  1. An iframe with sandbox="allow-scripts" and NO allow-same-origin: the page has an opaque origin, so it cannot read cookies,
//     storage or the parent page, and cannot call this site's API as the learner.
//  2. A Content-Security-Policy inside the iframe with default-src 'none': no network requests of any kind. (unsafe-eval is allowed on purpose: evaluating the learner's code is the job, and the page is already isolated and offline.)
//  3. The code runs in a Web Worker that the iframe terminates after a time limit, so an infinite loop cannot freeze the page.
//  4. Output is capped in count and length.
// The server never executes learner code.

export const RUN_TIMEOUT_MS = 3000;
/** Python gets longer because the engine is heavier than a browser's own JavaScript. */
export const PY_TIMEOUT_MS = 6000;

const WORKER = `
onmessage = function (e) {
  var d = e.data, logs = [];
  function fmt(v) {
    if (typeof v === 'string') return v;
    try { var j = JSON.stringify(v); return j === undefined ? String(v) : j; } catch (_) { return String(v); }
  }
  function push() { if (logs.length < 200) logs.push(Array.prototype.map.call(arguments, fmt).join(' ').slice(0, 500)); }
  var fakeConsole = { log: push, info: push, warn: push, error: push, debug: push };
  function assert(c, m) { if (!c) throw new Error(m || 'Assertion failed'); }
  var results = [];
  function run(i, fn) {
    try { fn(); results[i] = { ok: true }; }
    catch (err) { results[i] = { ok: false, msg: String((err && err.message) || err).slice(0, 300) }; }
  }
  var body = d.code + '\\n;' + d.checks.map(function (c, i) { return '__run(' + i + ', function () {' + c.check + '\\n});'; }).join('\\n');
  var fn;
  try { fn = new Function('console', 'assert', 'logs', '__run', body); }
  catch (err) { postMessage({ error: 'Syntax error: ' + err.message, logs: logs, results: [] }); return; }
  try { fn(fakeConsole, assert, logs, run); }
  catch (err) { postMessage({ error: String((err && err.name) || 'Error') + ': ' + String((err && err.message) || err).slice(0, 300), logs: logs, results: results }); return; }
  postMessage({ logs: logs, results: results });
};
`;

// Python runs with Pyodide (Python compiled to WebAssembly). The sandbox is offline, so the parent page downloads the engine files from this site
// and hands them over in memory; the worker serves them to Pyodide through a replaced fetch and refuses everything else. The worker keeps the
// engine loaded between runs, and is thrown away and restarted if a run takes too long.
const PY_WORKER = String.raw`
var py = null;
onmessage = async function (e) {
  var d = e.data;
  if (d.type === 'init') {
    try {
      var a = d.assets;
      var url = function (t) { return URL.createObjectURL(new Blob([t], { type: 'text/javascript' })); };
      self.fetch = async function (u) {
        u = String(u);
        if (u.indexOf('pyodide.asm.wasm') >= 0) return new Response(a.wasm, { headers: { 'content-type': 'application/wasm' } });
        if (u.indexOf('python_stdlib.zip') >= 0) return new Response(a.zip);
        throw new Error('There is no network in the code sandbox.');
      };
      var mod = await import(url(a.mjs));
      var asm = (await import(url(a.asm))).default;
      py = await mod.loadPyodide({ indexURL: 'https://pyodide.invalid/', createPyodideModule: asm, lockFileContents: a.lock, fullStdLib: false });
      py.runPython(d.harness);
      postMessage({ type: 'ready' });
    } catch (err) { postMessage({ type: 'fail', error: String((err && err.message) || err).slice(0, 300) }); }
    return;
  }
  if (d.type === 'run') {
    try {
      py.globals.set('__dc_code', d.code); py.globals.set('__dc_checks', JSON.stringify(d.checks));
      var out = py.runPython('__dc_run(__dc_code, __dc_checks)');
      postMessage({ type: 'result', data: JSON.parse(out) });
    } catch (err) { postMessage({ type: 'result', data: { error: String((err && err.message) || err).slice(0, 300), logs: [], results: [] } }); }
  }
};
`;

const PY_HARNESS = String.raw`
import sys, json, traceback

def __dc_run(code, checks_json):
    checks = json.loads(checks_json)
    logs = []
    class Out:
        def __init__(self): self.buf = ''
        def write(self, t):
            self.buf += t
            while '\n' in self.buf:
                line, self.buf = self.buf.split('\n', 1)
                if len(logs) < 200: logs.append(line[:500])
            return len(t)
        def flush(self): pass
    class NoInput:
        def readline(self, *a): raise EOFError('input() is not available in this editor.')
        read = readline
    out = Out()
    saved = (sys.stdout, sys.stderr, sys.stdin)
    sys.stdout = sys.stderr = out
    sys.stdin = NoInput()
    g = {'__name__': '__main__'}
    err = None
    results = []
    try:
        try:
            exec(compile(code, '<your code>', 'exec'), g)
        except BaseException as e:
            line = getattr(e, 'lineno', None) if isinstance(e, SyntaxError) else None
            if line is None:
                for fr in reversed(traceback.extract_tb(e.__traceback__)):
                    if fr.filename == '<your code>':
                        line = fr.lineno
                        break
            msg = (e.msg if isinstance(e, SyntaxError) else str(e))[:200]
            err = type(e).__name__ + ': ' + msg + (' (line %d)' % line if line else '')
        if out.buf and len(logs) < 200: logs.append(out.buf[:500])
        if err is None:
            g['logs'] = list(logs)
            g['output'] = '\n'.join(logs)
            for c in checks:
                try:
                    exec(compile(c['check'], '<test>', 'exec'), g)
                    results.append({'ok': True})
                except BaseException as e:
                    results.append({'ok': False, 'msg': (str(e) or type(e).__name__)[:300]})
    finally:
        sys.stdout, sys.stderr, sys.stdin = saved
    r = {'logs': logs, 'results': results}
    if err: r['error'] = err
    return json.dumps(r)
`;

const PY_PAGE = String.raw`
var pyAssets = null, pyW = null, pyCur = null;
function pyStart() {
  try { if (pyW) pyW.terminate(); } catch (_) {}
  pyW = null;
  var w;
  try { w = new Worker(URL.createObjectURL(new Blob([PY_SRC], { type: 'text/javascript' }))); }
  catch (err) { parent.postMessage({ type: 'pyfail', error: 'This browser cannot run Python here.' }, '*'); return; }
  pyW = w;
  w.onmessage = function (m) {
    var x = m.data || {};
    if (x.type === 'ready') parent.postMessage({ type: 'pyready' }, '*');
    else if (x.type === 'fail') parent.postMessage({ type: 'pyfail', error: x.error }, '*');
    else if (x.type === 'result' && pyCur) pyCur(x.data);
  };
  w.onerror = function (ev) { parent.postMessage({ type: 'pyfail', error: String(ev.message || 'Python could not start.') + ' [' + (ev.filename || '') + ']' }, '*'); };
  w.postMessage({ type: 'init', assets: pyAssets, harness: PY_HARNESS });
}
function pyRun(d) {
  if (!pyW || pyCur) { parent.postMessage({ type: 'result', nonce: d.nonce, error: 'Python is not ready yet.', logs: [], results: [] }, '*'); return; }
  var t = setTimeout(function () {
    pyCur = null; parent.postMessage({ type: 'result', nonce: d.nonce, timeout: true, logs: [], results: [] }, '*');
    pyStart(); // the stuck run is thrown away together with its worker; a fresh one loads in the background
  }, PY_TIMEOUT);
  pyCur = function (r) { clearTimeout(t); pyCur = null; r.type = 'result'; r.nonce = d.nonce; parent.postMessage(r, '*'); };
  pyW.postMessage({ type: 'run', code: d.code, checks: d.checks });
}
`;

/** The srcdoc of the sandboxed iframe. It relays one run request to a worker and posts the result back to its parent. */
export const SANDBOX_HTML = `<!doctype html><html><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' blob:; worker-src blob:">
</head><body><script>
var WORKER_SRC = ${JSON.stringify(WORKER)};
var PY_SRC = ${JSON.stringify(PY_WORKER)}, PY_HARNESS = ${JSON.stringify(PY_HARNESS)}, PY_TIMEOUT = ${PY_TIMEOUT_MS};
${PY_PAGE}
window.addEventListener('message', function (e) {
  if (e.source !== parent) return;
  var d = e.data;
  if (d && d.type === 'ping') { parent.postMessage({ type: 'ready' }, '*'); return; }
  if (d && d.type === 'pyinit' && d.assets && !pyAssets) { pyAssets = d.assets; pyStart(); return; }
  if (d && d.type === 'pyinit' && pyW) { parent.postMessage({ type: 'pyready' }, '*'); return; }
  if (!d || d.type !== 'run' || typeof d.code !== 'string' || !Array.isArray(d.checks)) return;
  if (d.lang === 'python') { pyRun(d); return; }
  var done = false, w;
  function finish(msg) { if (done) return; done = true; clearTimeout(t); try { w.terminate(); } catch (_) {} msg.type = 'result'; msg.nonce = d.nonce; parent.postMessage(msg, '*'); }
  var t = setTimeout(function () { finish({ timeout: true, logs: [], results: [] }); }, ${RUN_TIMEOUT_MS});
  try { w = new Worker(URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }))); }
  catch (err) { finish({ error: 'This browser cannot run the sandbox.', logs: [], results: [] }); return; }
  w.onmessage = function (m) { finish(m.data || {}); };
  w.onerror = function (ev) { finish({ error: String(ev.message || 'Error'), logs: [], results: [] }); };
  w.postMessage({ code: d.code, checks: d.checks });
});
parent.postMessage({ type: 'ready' }, '*');
</script></body></html>`;
