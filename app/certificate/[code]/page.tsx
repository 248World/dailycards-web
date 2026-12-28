import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PrintButton from '@/components/PrintButton';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { certificateByCode } from '@/lib/learn/certificates';
import { getT } from '@/lib/i18n-server';

export const dynamic = 'force-dynamic';
type P = { params: Promise<{ code: string }> };
export const metadata: Metadata = { title: 'Certificate of completion', robots: { index: false, follow: false } };

// Public on purpose: the code is the proof, so anyone given it can confirm the certificate is real. It shows only the name, course and date.
export default async function CertificatePage({ params }: P) {
  const code = (await params).code.toUpperCase();
  const c = await certificateByCode(code);
  if (!c) notFound();
  const { t, lang } = await getT();
  const date = new Date(c.issuedAt).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <>
      <SiteHeader />
      <main className="wrap cert-page">
        <div className="cert-actions"><PrintButton /><Link className="btn" href={`/learn/${c.courseId}`}>{t('Back to the course')}</Link></div>
        <article className="cert" aria-label={t('Certificate of completion')}>
          <p className="cert-brand">DailyCards</p>
          <p className="cert-kicker">{t('Certificate of completion')}</p>
          <p className="cert-line">{t('This certifies that')}</p>
          <h1 className="cert-name">{c.name}</h1>
          <p className="cert-line">{t('has completed the course')}</p>
          <h2 className="cert-course">{c.courseTitle}</h2>
          <p className="cert-date">{date}</p>
          <p className="cert-meta">{t('Certificate code')}: <b>{c.id}</b></p>
          <p className="cert-meta">{t('Check this certificate at')} /certificate/{c.id}</p>
          <p className="cert-by">{t('Powered by Varnex Solutions')}</p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
