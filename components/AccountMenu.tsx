'use client';
import Link from 'next/link';
import { useAccount } from '@/lib/client-account';
import { useAuthModal } from './AuthModal';
import { useT } from './I18n';

export default function AccountMenu() {
  const { account, loaded } = useAccount();
  const { t } = useT();
  const { openAuth } = useAuthModal();
  if (!loaded) return <span className="by" aria-hidden="true">&nbsp;</span>;
  if (!account) return (
    <>
      <button type="button" className="btn" onClick={() => openAuth({ mode: 'login' })}>{t('Log in')}</button>
      <button type="button" className="btn btn-primary btn-signup" onClick={() => openAuth({ mode: 'register' })}>{t('Sign up')}</button>
    </>
  );
  return <Link className="btn" href="/profile">{account.guest ? t('Free Learner') : account.name}</Link>;
}
