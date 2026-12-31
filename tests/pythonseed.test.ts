import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ensureLearnSeed } from '../lib/learn/seed.ts';
import { ensurePythonSeed } from '../lib/learn/python-seed.ts';
import { PYTHON_COURSES } from '../lib/learn/python-courses-data.ts';
import { chapters, courses, lessons } from '../lib/learn/repo.ts';
import { exercises } from '../lib/learn/exercises.ts';
import { questions } from '../lib/learn/questions.ts';
import { catalog } from '../lib/learn/public.ts';

test('built-in Python courses load as unpublished drafts with complete content', async () => {
  await ensureLearnSeed(); await ensurePythonSeed();
  assert.ok(PYTHON_COURSES.length >= 2);
  for (const c of PYTHON_COURSES) {
    const course = await courses.get(c.course.id);
    assert.equal(course?.status, 'draft');
    const chs = (await chapters.all()).filter((x) => x.courseId === c.course.id);
    assert.equal(chs.length, c.chapters.length);
    for (const ch of chs) {
      assert.equal(ch.status, 'draft'); assert.equal(ch.hasAssessment, true);
      const approved = (await questions.all()).filter((q) => q.chapterId === ch.id && q.status === 'approved');
      assert.ok(approved.length >= (ch.questionCount ?? 5), `${ch.id} has enough approved questions`);
      assert.ok((await lessons.all()).filter((l) => l.chapterId === ch.id).length >= 3);
      assert.ok((await exercises.all()).some((e) => e.chapterId === ch.id && e.required && e.language === 'python' && e.tests.length >= 2));
    }
  }
});

test('draft Python courses are invisible to learners until published', async () => {
  const { courses: visible } = await catalog();
  assert.ok(!visible.some((c) => c.techId === 'python' && c.id.startsWith('python-')));
});
