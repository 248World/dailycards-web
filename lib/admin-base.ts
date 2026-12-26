'use client';
import { useEffect, useState } from 'react';

/** The URL the admin area is served from (the private route, or the legacy one), read from the address bar so no route is baked into the page code. */
export function useAdminBase() {
  const [base, setBase] = useState('');
  useEffect(() => { document.body.dataset.noTrack = '1'; setBase(window.location.pathname.replace(/\/learn\/?$/, '').replace(/\/$/, '')); }, []);
  return base;
}
