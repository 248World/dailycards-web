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

/** The srcdoc of the sandboxed iframe. It relays one run request to a worker and posts the result back to its parent. */
export const SANDBOX_HTML = `<!doctype html><html><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:">
</head><body><script>
var WORKER_SRC = ${JSON.stringify(WORKER)};
window.addEventListener('message', function (e) {
  if (e.source !== parent) return;
  var d = e.data;
  if (d && d.type === 'ping') { parent.postMessage({ type: 'ready' }, '*'); return; }
  if (!d || d.type !== 'run' || typeof d.code !== 'string' || !Array.isArray(d.checks)) return;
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
