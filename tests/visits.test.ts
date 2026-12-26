import test from 'node:test';
import assert from 'node:assert/strict';
import { memoryStore, normPath, parseUA, readTraffic, recordVisit, sourceOf, visitorHash, isBot, type Hit } from '../lib/analytics/visits.ts';

const NOW = Date.parse('2026-12-26T12:00:00Z');
const CHROME = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605 Version/17 Mobile/15E148 Safari/604.1';
const hit = (o: Partial<Hit> = {}): Hit => ({ path: '/', ua: CHROME, country: 'GB', kind: 'visitor', returning: false, vhash: 'aaa', ...o });

test('user agents are reduced to browser, OS and device only', () => {
  assert.deepEqual(parseUA(CHROME), { browser: 'Chrome', os: 'Windows', device: 'Desktop' });
  assert.deepEqual(parseUA(IPHONE), { browser: 'Safari', os: 'iOS', device: 'Mobile' });
  assert.equal(parseUA('Mozilla/5.0 (Linux; Android 13; SM-T870) AppleWebKit Chrome/120 Safari').device, 'Tablet');
  assert.ok(isBot('Googlebot/2.1') && isBot('') && !isBot(CHROME));
});

test('paths and sources are normalised so counters stay bounded', () => {
  assert.equal(normPath('/learn/js-fundamentals/lesson-3?x=1'), '/learn/js-fundamentals');
  assert.equal(normPath('/random/' + 'x'.repeat(500)), '/other');
  assert.equal(normPath('/cards'), '/cards');
  assert.equal(sourceOf('https://www.google.com/search', 'dailycards.app'), 'Search');
  assert.equal(sourceOf('https://t.co/abc', 'dailycards.app'), 'Social');
  assert.equal(sourceOf('https://dailycards.app/cards', 'dailycards.app'), 'Direct');
  assert.equal(sourceOf(undefined, 'x'), 'Direct');
});

test('a visitor is counted once a day but every page view counts', async () => {
  const s = memoryStore();
  await recordVisit(s, hit({ path: '/' }), NOW); await recordVisit(s, hit({ path: '/cards' }), NOW);
  await recordVisit(s, hit({ vhash: 'bbb', kind: 'guest', country: 'NG', ua: IPHONE, returning: true, referrer: 'https://google.com/' }), NOW);
  await recordVisit(s, hit({ vhash: 'ccc', kind: 'registered', country: 'bad<script>' }), NOW);
  const t = await readTraffic(s, NOW);
  assert.deepEqual(t.totals, { uniqueVisitors: 3, pageViews: 4, registered: 1, guests: 1, anonymous: 1, returning: 1 });
  assert.equal(t.daily.at(-1)!.visitors, 3);
  assert.deepEqual(t.countries.map((c) => [c.label, c.count]), [['GB', 1], ['NG', 1], ['Unknown', 1]]);
  assert.deepEqual(t.devices.map((c) => c.label).sort(), ['Desktop', 'Mobile']);
  assert.equal(t.sources.find((x) => x.label === 'Search')?.count, 1);
  assert.equal(t.since, '2026-12-26');
});

test('stored counters never contain an IP, a user agent or the visitor hash', async () => {
  const s = memoryStore();
  await recordVisit(s, hit({ vhash: visitorHash('secret', '203.0.113.9', CHROME, '2026-12-26') }), NOW);
  const dump = JSON.stringify(await readTraffic(s, NOW)) + JSON.stringify(await s.hashes(['dc:v:2026-12-26']));
  assert.ok(!dump.includes('203.0.113') && !dump.includes('Mozilla') && !dump.includes(visitorHash('secret', '203.0.113.9', CHROME, '2026-12-26')));
});

test('the hash changes every day, so visitors cannot be linked across days', () => {
  assert.notEqual(visitorHash('s', '1.2.3.4', CHROME, '2026-12-25'), visitorHash('s', '1.2.3.4', CHROME, '2026-12-26'));
  assert.equal(visitorHash('s', '1.2.3.4', CHROME, '2026-12-26'), visitorHash('s', '1.2.3.4', CHROME, '2026-12-26'));
});

test('weekly and monthly figures add up the daily counts', async () => {
  const s = memoryStore();
  await recordVisit(s, hit({ vhash: 'a' }), NOW); await recordVisit(s, hit({ vhash: 'a' }), NOW - 2 * 86400000); await recordVisit(s, hit({ vhash: 'b' }), NOW - 40 * 86400000);
  const t = await readTraffic(s, NOW);
  assert.equal(t.weekly.at(-1)!.visitors, 2);
  assert.equal(t.totals.uniqueVisitors, 2);
  assert.equal(t.monthly.at(-1)!.visitors, 2);
});
