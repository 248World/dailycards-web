import test, { beforeEach } from 'node:test';
import { exercises } from '../lib/learn/exercises.ts';
import assert from 'node:assert/strict';
import { parseBody, parseInline, safeUrl, readingMinutes } from '../lib/learn/markdown.ts';
import { parseChapter, parseCourse, parseLesson, parseTechnology } from '../lib/learn/validate.ts';
import { chapters, courses, lessons, lessonsOf, lessonVersions, saveLessonVersioned, technologies, versionsOf } from '../lib/learn/repo.ts';
import { catalog, courseOutline, lessonPage } from '../lib/learn/public.ts';
import { questions } from '../lib/learn/questions.ts';
import { SEED_LESSONS } from '../lib/learn/seed.ts';

beforeEach(() => { for (const c of [technologies, courses, chapters, lessons, lessonVersions, questions, exercises]) c.clearMemory(); });

test('markdown: headings, paragraphs, lists, code, callouts, images', () => {
  const b = parseBody('## Title\n\nHello\nworld\n\n- a\n- b\n\n```javascript\nlet x = 1;\n\nlet y = 2;\n```\n\n> Mistake: oops\n> more\n\n![alt](/a.png)');
  assert.deepEqual(b.map((x) => x.type), ['heading', 'text', 'list', 'code', 'note', 'image']);
  assert.equal((b[1] as any).text, 'Hello world');
  assert.deepEqual((b[2] as any).items, ['a', 'b']);
  assert.equal((b[3] as any).code, 'let x = 1;\n\nlet y = 2;');
  assert.equal((b[3] as any).language, 'javascript');
  assert.equal((b[4] as any).kind, 'mistake'); assert.equal((b[4] as any).text, 'oops more');
});
test('markdown: an unclosed code fence does not swallow the page into an error', () => {
  const b = parseBody('intro\n\n```js\nlet a');
  assert.deepEqual(b.map((x) => x.type), ['text', 'code']);
});
test('markdown never produces raw HTML and blocks dangerous URLs', () => {
  assert.equal(safeUrl('javascript:alert(1)'), false);
  assert.equal(safeUrl('data:text/html,x'), false);
  assert.equal(safeUrl('http://insecure.example'), false);
  assert.equal(safeUrl('https://ok.example/x'), true);
  assert.equal(safeUrl('//evil.example/x', true), false);
  assert.equal(safeUrl('/img/a.png', true), true);
  const inl = parseInline('click [here](javascript:alert(1)) and <script>x</script> `a<b`');
  assert.ok(!inl.some((i) => i.t === 'link'));
  assert.ok(inl.some((i) => i.t === 'code' && i.v === 'a<b'));
  assert.ok(!parseBody('![x](javascript:alert(1))').some((b) => b.type === 'image'));
});
test('inline: code, bold, links', () => {
  const r = parseInline('a **b** `c` [d](https://x.example) e');
  assert.deepEqual(r.map((x) => x.t), ['text', 'bold', 'text', 'code', 'text', 'link', 'text']);
});
test('reading time is at least a minute', () => { assert.equal(readingMinutes('hi'), 1); assert.equal(readingMinutes('word '.repeat(600)), 3); });

test('validators accept good input and reject bad input', () => {
  assert.equal(typeof parseTechnology({ id: 'rust', name: 'Rust', category: 'fundamentals' }), 'object');
  assert.equal(typeof parseTechnology({ id: 'Bad Id', name: 'x', category: 'web' }), 'string');
  assert.equal(typeof parseTechnology({ id: 'ok-id', name: 'x', category: 'nope' }), 'string');
  assert.equal(typeof parseCourse({ id: 'c1', techId: 'js', title: 'T', category: 'web', difficulty: 'beginner' }), 'object');
  assert.equal(typeof parseCourse({ id: 'c1', techId: 'js', title: 'T', category: 'web', difficulty: 'expert' }), 'string');
  const ch = parseChapter({ id: 'ch1', courseId: 'c1', title: 'T', status: 'published', passMark: 10 }) as any;
  assert.equal(ch.passMark, 80); // out-of-range pass marks fall back to the default
  const l = parseLesson({ id: 'l1', chapterId: 'ch1', title: 'T', body: 'x'.repeat(30000), status: 'weird' }) as any;
  assert.equal(l.body.length, 20000); assert.equal(l.status, 'draft');
  assert.equal(typeof parseLesson(null), 'string');
});

test('seed content parses cleanly and every lesson has headings or text', () => {
  assert.equal(SEED_LESSONS.length, 8);
  for (const l of SEED_LESSONS) { const b = parseBody(l.body); assert.ok(b.length > 3, l.id); assert.ok(b.some((x) => x.type === 'code'), l.id); }
});

test('public catalog hides drafts and anything under an unpublished parent', async () => {
  const c0 = await catalog();
  assert.equal(c0.technologies.length, 10); assert.equal(c0.courses.length, 2); // JavaScript and Flutter sample courses
  await courses.put({ ...(await courses.get('javascript-fundamentals'))!, status: 'draft' });
  assert.deepEqual((await catalog()).courses.map((c) => c.id), ['flutter-mobile-basics']);
  assert.equal(await courseOutline('javascript-fundamentals'), null);
  assert.equal(await lessonPage('variables'), null); // lesson itself is published, but its course is not
});
test('lesson page: previous/next follow the whole course order, drafts are skipped', async () => {
  await catalog();
  const first = await lessonPage('what-is-javascript');
  assert.equal(first?.prev, null); assert.equal(first?.next?.id, 'how-javascript-works'); assert.equal(first?.total, 8);
  const edge = await lessonPage('first-program');
  assert.equal(edge?.next?.id, 'variables'); // crosses the chapter boundary
  await lessons.put({ ...(await lessons.get('variables'))!, status: 'draft' });
  assert.equal((await lessonPage('first-program'))?.next?.id, 'let-const-var');
  assert.equal(await lessonPage('variables'), null);
  assert.equal(await lessonPage('does-not-exist'), null);
});
test('editing a lesson keeps the previous text as a version', async () => {
  await catalog();
  const l = (await lessons.get('variables'))!;
  await saveLessonVersioned({ ...l, body: 'new text' }, 'ada');
  await saveLessonVersioned({ ...l, body: 'newer text' }, 'ada');
  await saveLessonVersioned({ ...l, body: 'newer text' }, 'ada'); // unchanged: no new version
  const v = await versionsOf('variables');
  assert.equal(v.length, 2); assert.ok(v.some((x) => x.lesson.body === l.body));
  assert.equal((await lessonsOf('js-variables')).length, 4);
});

import { headingId, lessonFacts } from '../lib/learn/markdown.ts';
import { highlight } from '../lib/learn/highlight.ts';

test('tables parse with a header, rows padded to the header width', () => {
  const b = parseBody('intro\n\n| Name | Type |\n|------|:----:|\n| a | b |\n| c |\n\nafter');
  assert.equal(b[1].type, 'table');
  const t = b[1] as { head: string[]; rows: string[][] };
  assert.deepEqual(t.head, ['Name', 'Type']);
  assert.deepEqual(t.rows, [['a', 'b'], ['c', '']]);
  assert.equal(b[2].type, 'text');
});

test('a lone pipe line without a rule row stays a paragraph', () => {
  assert.equal(parseBody('| not | a table |')[0].type, 'text');
});

test('lessonFacts lists sections, important notes and unique https links only', () => {
  const f = lessonFacts('## One\n\nSee [docs](https://a.dev) and [again](https://a.dev).\n\n### Two\n\n> Important: keep **this**.\n\n> Tip: nope\n\n[bad](javascript:alert(1))');
  assert.deepEqual(f.sections.map((s) => s.text), ['One', 'Two']);
  assert.equal(f.sections[0].id, headingId(0, 'One'));
  assert.deepEqual(f.concepts, ['keep this.']);
  assert.deepEqual(f.resources, [{ text: 'docs', href: 'https://a.dev' }]);
});

test('highlight classifies tokens and never loses or alters the source text', () => {
  const src = 'const n = 42; // hi\nprint("x");\nclass Foo {}';
  const t = highlight(src, 'js');
  assert.equal(t.map((x) => x.v).join(''), src);
  const kinds = (v: string) => t.find((x) => x.v === v)?.t;
  assert.equal(kinds('const'), 'kw'); assert.equal(kinds('42'), 'num'); assert.equal(kinds('// hi'), 'com');
  assert.equal(kinds('print'), 'fn'); assert.equal(kinds('"x"'), 'str'); assert.equal(kinds('Foo'), 'type');
});

test('highlight handles html, css, shell and unknown languages without changing text', () => {
  for (const [lang, src] of [['html', '<!-- c --><a href="/x" id=y>hi</a>'], ['css', 'a:hover{color:#fff;margin:4px}'], ['bash', 'echo "$HOME" # go'], ['sql', 'SELECT * FROM t;'], ['text', '<b>raw</b>'], ['js', 'let s = "unterminated']] as const) {
    assert.equal(highlight(src, lang).map((x) => x.v).join(''), src, lang);
  }
  assert.equal(highlight('<b>', 'text').length, 1);
  assert.equal(highlight('a:hover{color:red}', 'css').find((x) => x.v === 'color')?.t, 'attr');
});
