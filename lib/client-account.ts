'use client';
import { useCallback, useEffect, useState } from 'react';

export type Me = { id: string; guest: boolean; name: string; email?: string; techs: string[]; createdAt: string; onBoard?: boolean };
export type Options = { google: boolean; email: boolean };

export async function api(path: string, method: string, body?: unknown) {
  const res = await fetch(path, { method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body ?? {}) });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data } as { ok: boolean; status: number; data: any };
}

export function useAccount() {
  const [account, setAccount] = useState<Me | null>(null);
  const [options, setOptions] = useState<Options>({ google: false, email: false });
  const [loaded, setLoaded] = useState(false);
  const refresh = useCallback(async () => {
    try {
      const d = await (await fetch('/api/learner/me', { cache: 'no-store' })).json();
      setAccount(d.account ?? null); setOptions(d.options ?? { google: false, email: false });
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => { refresh(); }, [refresh]);
  return { account, options, loaded, refresh, setAccount };
}
