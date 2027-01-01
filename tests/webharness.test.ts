import test from 'node:test';
import assert from 'node:assert/strict';
import { protectLoops, webDoc } from '../lib/learn/web-harness.ts';

test('loop guard covers for, while and do loops and leaves strings and comments alone', () => {
  const out = protectLoops('for (let i=0;i<3;i++) { a() } while(true){} do { b } while (c); var s="while (x) {"; // for(;;){}\n');
  assert.equal((out.match(/__lp\(/g) || []).length, 3);
  assert.ok(out.includes('"while (x) {"'));
  assert.ok(out.includes('// for(;;){}'));
  assert.ok(out.includes('do {__lp(2); b } while (c);'));
});

test('a braceless while with only a semicolon is guarded', () => {
  assert.match(protectLoops('while(true);'), /while\(true\)\{__lp\(0\);\}/);
});

test('the harness goes after the doctype and only inline scripts are guarded', () => {
  const d = webDoc('<!DOCTYPE html><body><script>while(1){}</script><script src="a.js"></script>');
  assert.ok(d.startsWith('<!DOCTYPE html><script>'));
  assert.equal((d.match(/function __lp/g) || []).length, 1);
});
