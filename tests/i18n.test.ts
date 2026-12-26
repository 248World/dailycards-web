import test from 'node:test';
import assert from 'node:assert/strict';
import { asLang, translate } from '../lib/i18n.ts';

test('English is the key, so unknown text falls back to itself', () => {
  assert.equal(translate('fr', 'Some brand new sentence'), 'Some brand new sentence');
  assert.equal(translate('en', 'Sign in'), 'Sign in');
  assert.equal(translate('fr', 'Sign in'), 'Se connecter');
});
test('variables are filled in, in both languages', () => {
  assert.equal(translate('fr', '{a} of {b} lessons', { a: 2, b: 5 }), '2 leçons sur 5');
  assert.equal(translate('en', '{a} of {b} lessons', { a: 2, b: 5 }), '2 of 5 lessons');
  assert.equal(translate('fr', 'Open card: {title}', { title: '{a}' }), 'Ouvrir la carte : {a}');
});
test('only known languages are accepted from the cookie', () => {
  assert.equal(asLang('fr'), 'fr'); assert.equal(asLang('de'), 'en'); assert.equal(asLang(undefined), 'en'); assert.equal(asLang('<script>'), 'en');
});
