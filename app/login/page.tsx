'use client';
import Link from 'next/link';
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAccount } from '@/lib/client-account';
import AuthForm from '@/components/AuthForm';
import { useT } from '@/components/I18n';

const ERRORS: Record<string, string> = {
  'google-off': 'Google sign-in is not set up yet.',
  'google-state': 'Google sign-in expired. Please try again.',
  'google-failed': 'Google sign-in failed. Please try again.',
};

function safeNext(v: string | null) { return v && v.startsWith('/') && !v.startsWith('//') && !v.startsWith('/login') ? v : '/'; }

function Form() {
  const router = useRouter();
  const { t } = useT();
  const card = useRef<HTMLDivElement>(null);
  const [pt, setPt] = useState<number | null>(null);
  // Centre the card vertically once, from the height the screen has before the keyboard opens.
  // It is only re-centred when the width changes (rotation), never when the keyboard appears,
  // and never when switching tabs, so nothing moves while the person types.
  useLayoutEffect(() => {
    let w = window.innerWidth;
    const h0 = window.innerHeight;
    const centre = () => { const ch = card.current?.offsetHeight ?? 0; setPt(Math.max(16, Math.round((h0 - ch) / 2))); };
    centre();
    document.fonts?.ready.then(centre).catch(() => {});
    const onResize = () => { if (window.innerWidth !== w) { w = window.innerWidth; centre(); } };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  const params = useSearchParams();
  const next = safeNext(params.get('next'));
  const { account, loaded } = useAccount();
  useEffect(() => { if (loaded && account && !account.guest) router.replace(next); }, [loaded, account, router, next]);
  const err = ERRORS[params.get('error') ?? ''];

  return (
    <main className="auth entry" style={pt === null ? undefined : { paddingTop: pt }}>
      <div className="auth-card entry-card" ref={card}>
        <div className="auth-top"><Link href="/" className="logo"><span className="dot" aria-hidden="true" />DailyCards</Link></div>
        <h1>{t('Welcome to DailyCards')}</h1>
        <p className="sub">{t('Learn and apply each day. Free for everyone.')}</p>
        <AuthForm initialMode={params.get('mode') === 'register' ? 'register' : 'login'} initialError={err ? t(err) : ''} onDone={() => { router.replace(next); router.refresh(); }} />
      </div>
    </main>
  );
}

export default function LoginPage() {
  return <Suspense><Form /></Suspense>;
}
