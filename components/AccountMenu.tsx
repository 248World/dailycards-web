'use client';
import Link from 'next/link';
import { useAccount } from '@/lib/client-account';

export default function AccountMenu() {
  const { account, loaded } = useAccount();
  if (!loaded) return <span className="by" aria-hidden="true">&nbsp;</span>;
  if (!account) return <Link className="btn" href="/login">Sign in</Link>;
  return <Link className="btn" href="/profile">{account.guest ? 'Free Learner' : account.name}</Link>;
}
