import { test } from 'node:test';
import assert from 'node:assert/strict';
import { accounts } from '../lib/accounts/store.ts';
import { setSuspended } from '../lib/accounts/store.ts';

test('setSuspended suspends and restores a registered account, and never a guest or a missing one', async () => {
  const reg = { id: 'u-susp-1', name: 'Ada', email: 'ada-susp@example.com', createdAt: new Date().toISOString(), pwv: 1, techs: [] } as never;
  const guest = { id: 'u-susp-guest', name: 'Guest', createdAt: new Date().toISOString(), pwv: 1, techs: [], guest: true } as never;
  await accounts.put(reg); await accounts.put(guest);
  assert.equal((await setSuspended('u-susp-1', true))?.suspended, true);
  assert.equal((await accounts.get('u-susp-1'))?.suspended, true);
  assert.equal((await setSuspended('u-susp-1', false))?.suspended, false);
  assert.equal(await setSuspended('u-susp-guest', true), null);
  assert.equal(await setSuspended('nope', true), null);
});
