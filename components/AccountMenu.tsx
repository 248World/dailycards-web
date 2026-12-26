'use client';
import Link from 'next/link';
import { useAccount } from '@/lib/client-account';
import { useT } from './I18n';

export default function AccountMenu() {
  const { account, loaded } = useAccount();
  const { t } = useT();
  if (!loaded) return <span className="by" aria-hidden="true">&nbsp;</span>;
  if (!account) return <Link className="btn" href="/login">{t('Sign in')}</Link>;
  return <Link className="btn" href="/profile">{account.guest ? t('Free Learner') : account.name}</Link>;
}
