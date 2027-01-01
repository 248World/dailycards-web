// The HTML/CSS/JS exercise runner. The learner's page is shown in a sandboxed iframe (no same-origin, no forms, no popups, no network),
// and this small script is placed in front of their code so it can answer the tests once the page has loaded. Tests are written as plain
// JavaScript and get a few helpers: $ and $$ (querySelector), css(el, prop) (computed style), text(sel), media() (the media queries in the
// page's CSS), click/type helpers, and assert.

// The preview page (/preview) is served with this policy and sandbox. The learner's page is written into it, so it runs under the same rules:
// no network, no forms, no popups, no same-origin access. unsafe-eval is allowed only so the tests (plain JavaScript text) can run.
export const WEB_PREVIEW_CSP = "sandbox allow-scripts; default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline' 'unsafe-eval'; img-src data: blob:; font-src data:; form-action 'none'; base-uri 'none'; frame-ancestors 'self'";
export const PREVIEW_HTML = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Preview</title></head><body><script>
window.addEventListener('message', function (e) {
  var d = e.data;
  if (e.source !== parent || !d || d.type !== 'webdoc' || typeof d.html !== 'string') return;
  document.open(); document.write(d.html); document.close();
});
</script></body></html>`;

export const WEB_HARNESS = String.raw`
(function () {
  var logs = [];
  function fmt(v) {
    if (typeof v === 'string') return v;
    if (v instanceof Error) return v.name + ': ' + v.message;
    try { var j = JSON.stringify(v); return j === undefined ? String(v) : j; } catch (_) { return String(v); }
  }
  function push() { if (logs.length < 100) logs.push(Array.prototype.map.call(arguments, fmt).join(' ').slice(0, 400)); }
  var c = window.console || {};
  ['log', 'info', 'warn', 'error', 'debug'].forEach(function (k) { c[k] = push; });
  window.addEventListener('error', function (e) { push('Error: ' + (e.message || 'script error') + (e.lineno ? ' (line ' + e.lineno + ')' : '')); });
  window.addEventListener('unhandledrejection', function (e) { push('Error: ' + fmt(e.reason)); });
  function assert(cond, msg) { if (!cond) throw new Error(msg || 'Assertion failed'); }
  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function css(el, prop) { if (typeof el === 'string') el = $(el); if (!el) throw new Error('Element not found'); return getComputedStyle(el).getPropertyValue(prop).trim(); }
  function text(s) { var el = typeof s === 'string' ? $(s) : s; return el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function media() {
    var out = [];
    function walk(rules) { Array.prototype.forEach.call(rules || [], function (r) { if (r.media) { out.push(r.media.mediaText); walk(r.cssRules); } }); }
    Array.prototype.forEach.call(document.styleSheets, function (s) { try { walk(s.cssRules); } catch (_) { /* ignore */ } });
    return out;
  }
  function click(s) { var el = typeof s === 'string' ? $(s) : s; assert(el, 'Element not found: ' + s); el.click(); }
  function type(s, v) { var el = typeof s === 'string' ? $(s) : s; assert(el, 'Element not found: ' + s); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }
  window.addEventListener('load', function () { parent.postMessage({ type: 'webloaded' }, '*'); });
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (e.source !== parent || !d || d.type !== 'webtests' || !Array.isArray(d.checks)) return;
    var results = [];
    d.checks.forEach(function (ck, i) {
      try { new Function('$', '$$', 'css', 'text', 'media', 'click', 'type', 'assert', 'console', String(ck.check))($, $$, css, text, media, click, type, assert, c); results[i] = { ok: true }; }
      catch (err) { results[i] = { ok: false, msg: String((err && err.message) || err).slice(0, 300) }; }
    });
    parent.postMessage({ type: 'result', nonce: d.nonce, logs: logs.slice(), results: results }, '*');
  });
})();
`;

// A page whose script never stops would freeze the learner's browser tab, because the preview shares it. So loops in the page's own inline
// scripts get a guard that stops them after about a second and a half of running without a break. It covers for, while and do loops;
// anything it cannot read safely (a loop body without braces that is not a lone semicolon, code inside event attributes) is left alone.
const GUARD = "function __lp(i){var s=__L[i]||(__L[i]={t:Date.now(),l:Date.now()}),n=Date.now();if(n-s.t>1500&&n-s.l<=200)throw new Error('This loop ran for too long and was stopped (is it infinite?)');if(n-s.l>200)s.t=n;s.l=n}var __L={};";

function skipString(js: string, i: number): number {
  const q = js[i]; i++;
  while (i < js.length && js[i] !== q) { if (js[i] === '\\') i++; if (q !== '`' && js[i] === '\n') return i; i++; }
  return i + 1;
}

export function protectLoops(js: string): string {
  let out = ''; let i = 0; let id = 0;
  while (i < js.length) {
    const c = js[i];
    if (c === '"' || c === "'" || c === '`') { const e = skipString(js, i); out += js.slice(i, e); i = e; continue; }
    if (c === '/' && js[i + 1] === '/') { const e = js.indexOf('\n', i); const end = e < 0 ? js.length : e; out += js.slice(i, end); i = end; continue; }
    if (c === '/' && js[i + 1] === '*') { const e = js.indexOf('*/', i + 2); const end = e < 0 ? js.length : e + 2; out += js.slice(i, end); i = end; continue; }
    const prev = i === 0 ? '' : js[i - 1];
    if (!/[\w$.]/.test(prev)) {
      const m = /^(for|while|do)\b/.exec(js.slice(i, i + 6));
      if (m) {
        let j = i + m[1].length;
        if (m[1] !== 'do') {
          while (/\s/.test(js[j] ?? '')) j++;
          if (js[j] !== '(') { out += c; i++; continue; }
          let depth = 0;
          for (; j < js.length; j++) {
            const ch = js[j];
            if (ch === '"' || ch === "'" || ch === '`') { j = skipString(js, j) - 1; continue; }
            if (ch === '(') depth++;
            else if (ch === ')') { depth--; if (depth === 0) { j++; break; } }
          }
          if (depth !== 0) { out += c; i++; continue; }
        }
        let k = j;
        while (/\s/.test(js[k] ?? '')) k++;
        const call = `__lp(${id++});`;
        if (js[k] === '{') { out += js.slice(i, k + 1) + call; i = k + 1; continue; }
        if (js[k] === ';' && m[1] !== 'do' && !/\}\s*$/.test(out)) { out += js.slice(i, j) + `{${call}}`; i = k + 1; continue; }
        out += js.slice(i, j); i = j; continue;
      }
    }
    out += c; i++;
  }
  return out;
}

/** Builds the page shown in the preview: the test harness goes in front of the learner's code. */
export function webDoc(code: string): string {
  code = code.replace(/(<script(?![^>]*\bsrc\s*=)[^>]*>)([\s\S]*?)(<\/script>)/gi, (_m, open: string, body: string, close: string) => open + (/\b(for|while|do)\b/.test(body) ? GUARD + protectLoops(body) : body) + close);
  const head = `<script>${WEB_HARNESS}</script>`;
  const m = /^\s*(<!doctype[^>]*>)/i.exec(code);
  return m ? m[0] + head + code.slice(m[0].length) : head + code;
}
