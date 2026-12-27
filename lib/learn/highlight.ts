// A small, dependency-free syntax highlighter. It returns tokens, never HTML, so the browser only
// ever receives text inside React elements and nothing here can inject markup.

export type TokType = 'kw' | 'str' | 'com' | 'num' | 'fn' | 'type' | 'tag' | 'attr' | 'plain';
export type Tok = { t: TokType; v: string };

type Spec = { kw: Set<string>; line?: string[]; block?: [string, string]; quotes: string; multiline?: string };
const set = (s: string) => new Set(s.split(/\s+/).filter(Boolean));

const C_LIKE = 'if else for while do switch case break continue return function class extends new this super import export from default const let var async await try catch finally throw typeof instanceof in of delete void yield static public private protected final abstract interface enum implements package namespace using struct union template typename null true false undefined void int double float bool boolean string char long short byte late required override get set with as is on';
const SPECS: Record<string, Spec> = {
  clike: { kw: set(C_LIKE), line: ['//'], block: ['/*', '*/'], quotes: '"\'`', multiline: '`' },
  python: { kw: set('def class if elif else for while return import from as with try except finally raise pass break continue lambda yield in is not and or None True False self async await global nonlocal del assert'), line: ['#'], quotes: '"\'' },
  shell: { kw: set('if then else elif fi for while do done case esac function in echo cd ls mkdir rm cp mv cat grep sudo export git npm npx node flutter dart pip python curl'), line: ['#'], quotes: '"\'' },
  sql: { kw: set('select from where insert into values update set delete create table alter drop join left right inner outer on group by order having limit offset as and or not null primary key foreign references index distinct union all count sum avg min max like in is'), line: ['--'], block: ['/*', '*/'], quotes: '"\'' },
  css: { kw: new Set(), block: ['/*', '*/'], quotes: '"\'' },
  html: { kw: new Set(), block: ['<!--', '-->'], quotes: '"\'' },
};
const ALIAS: Record<string, string> = {
  js: 'clike', javascript: 'clike', jsx: 'clike', ts: 'clike', typescript: 'clike', tsx: 'clike', json: 'clike', dart: 'clike', java: 'clike', kotlin: 'clike', swift: 'clike',
  c: 'clike', cpp: 'clike', 'c++': 'clike', cs: 'clike', csharp: 'clike', go: 'clike', php: 'clike', rust: 'clike',
  py: 'python', python: 'python', sh: 'shell', bash: 'shell', shell: 'shell', zsh: 'shell', terminal: 'shell', console: 'shell', cmd: 'shell', powershell: 'shell',
  sql: 'sql', css: 'css', scss: 'css', html: 'html', xml: 'html', svg: 'html',
};

const isIdStart = (c: string) => /[A-Za-z_$]/.test(c);
const isIdChar = (c: string) => /[\w$]/.test(c);

/** Splits `code` into tokens for the given language name. Unknown languages come back as one plain token. */
export function highlight(code: string, language: string): Tok[] {
  const fam = ALIAS[(language || '').toLowerCase()];
  if (!fam || code.length > 20000) return [{ t: 'plain', v: code }];
  const spec = SPECS[fam];
  const out: Tok[] = [];
  const push = (t: TokType, v: string) => {
    if (!v) return;
    const last = out[out.length - 1];
    if (last && last.t === t && t === 'plain') last.v += v; else out.push({ t, v });
  };
  const n = code.length;
  let i = 0, depth = 0;

  const readString = (q: string) => {
    let j = i + 1;
    while (j < n) {
      if (code[j] === '\\') { j += 2; continue; }
      if (code[j] === q) { j++; break; }
      if (code[j] === '\n' && !(spec.multiline ?? '').includes(q)) break;
      j++;
    }
    push('str', code.slice(i, j)); i = j;
  };

  while (i < n) {
    const c = code[i];
    if (spec.block && code.startsWith(spec.block[0], i)) {
      const end = code.indexOf(spec.block[1], i + spec.block[0].length);
      const j = end < 0 ? n : end + spec.block[1].length;
      push('com', code.slice(i, j)); i = j; continue;
    }
    if (spec.line?.some((p) => code.startsWith(p, i))) {
      const end = code.indexOf('\n', i); const j = end < 0 ? n : end;
      push('com', code.slice(i, j)); i = j; continue;
    }
    if (fam === 'html' && c === '<' && /[A-Za-z/!]/.test(code[i + 1] ?? '')) {
      const m = /^<\/?[A-Za-z][\w:-]*|^<!\w+/.exec(code.slice(i));
      if (m) {
        push('tag', m[0]); i += m[0].length;
        while (i < n && code[i] !== '>') {
          const d = code[i];
          if (spec.quotes.includes(d)) readString(d);
          else if (/[A-Za-z_:@-]/.test(d)) { let j = i; while (j < n && /[\w:@.-]/.test(code[j])) j++; push('attr', code.slice(i, j)); i = j; }
          else { push('plain', d); i++; }
        }
        if (i < n) { push('tag', '>'); i++; }
        continue;
      }
    }
    if (spec.quotes.includes(c)) { readString(c); continue; }
    if (fam === 'css') {
      if (c === '{') depth++; else if (c === '}') depth = Math.max(0, depth - 1);
      if (c === '#' && /[0-9a-fA-F]/.test(code[i + 1] ?? '')) { const m = /^#[0-9a-fA-F]{3,8}\b/.exec(code.slice(i)); if (m) { push('num', m[0]); i += m[0].length; continue; } }
      if (c === '@') { const m = /^@[\w-]+/.exec(code.slice(i)); if (m) { push('kw', m[0]); i += m[0].length; continue; } }
    }
    if (/\d/.test(c) && (i === 0 || !isIdChar(code[i - 1]))) {
      const m = /^(?:0x[\da-fA-F_]+|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?)(?:%|[a-z]{1,4})?/.exec(code.slice(i));
      if (m) { push('num', m[0]); i += m[0].length; continue; }
    }
    if (fam === 'shell' && c === '$' && /[\w{]/.test(code[i + 1] ?? '')) { const m = /^\$\{?\w+\}?/.exec(code.slice(i)); if (m) { push('attr', m[0]); i += m[0].length; continue; } }
    if (isIdStart(c) || (fam === 'css' && c === '-' && /[a-z]/i.test(code[i + 1] ?? ''))) {
      let j = i + 1; while (j < n && (isIdChar(code[j]) || (fam === 'css' && code[j] === '-'))) j++;
      const w = code.slice(i, j);
      const rest = code.slice(j).match(/^[ \t]*(.)/)?.[1];
      const key = fam === 'sql' ? w.toLowerCase() : w;
      if (fam === 'css') push(depth > 0 && rest === ':' ? 'attr' : 'plain', w);
      else if (spec.kw.has(key)) push('kw', w);
      else if (rest === '(') push('fn', w);
      else if (/^[A-Z]/.test(w) && fam !== 'shell') push('type', w);
      else push('plain', w);
      i = j; continue;
    }
    push('plain', c); i++;
  }
  return out;
}
