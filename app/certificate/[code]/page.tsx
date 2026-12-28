import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PrintButton from '@/components/PrintButton';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { certificateByCode } from '@/lib/learn/certificates';
import { getT } from '@/lib/i18n-server';
import { translate } from '@/lib/i18n';
import { localizerFor } from '@/lib/learn/localize';

export const dynamic = 'force-dynamic';
type P = { params: Promise<{ code: string }>; searchParams: Promise<{ lang?: string }> };
export const metadata: Metadata = { title: 'Certificate of completion', robots: { index: false, follow: false } };

// Public on purpose: the code is the proof, so anyone given it can confirm the certificate is real. It shows only the name, course and date.
export default async function CertificatePage({ params, searchParams }: P) {
  const code = (await params).code.toUpperCase();
  const c = await certificateByCode(code);
  if (!c) notFound();
  const { t: ui, lang: siteLang } = await getT();
  // The certificate has its own language, chosen with the links above it, so a learner can print it in English or French whatever the site is set to.
  const asked = (await searchParams).lang;
  const lang = asked === 'fr' || asked === 'en' ? asked : siteLang;
  const t = (k: string) => translate(lang, k);
  // The course title is shown in the certificate's language when an approved translation exists.
  const { courses } = await import('@/lib/learn/repo');
  const live = await courses.get(c.courseId);
  const courseTitle = live && live.title === c.courseTitle ? (await localizerFor(lang)).course(live).title : c.courseTitle;
  const date = new Date(c.issuedAt).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <>
      <SiteHeader />
      <main className="wrap cert-page">
        <div className="cert-actions">
          <PrintButton />
          <Link className="btn" href={`/learn/${c.courseId}`}>{ui('Back to the course')}</Link>
          <span className="cert-lang" role="group" aria-label={ui('Certificate language')}>
            <span className="muted">{ui('Certificate language')}:</span>
            <Link href={`/certificate/${c.id}?lang=en`} hrefLang="en" lang="en" aria-current={lang === 'en' ? 'true' : undefined}>English</Link>
            <Link href={`/certificate/${c.id}?lang=fr`} hrefLang="fr" lang="fr" aria-current={lang === 'fr' ? 'true' : undefined}>Français</Link>
          </span>
        </div>
        <article className="cert" aria-label={t('Certificate of completion')}>
          <p className="cert-brand">DailyCards</p>
          <p className="cert-kicker">{t('Certificate of completion')}</p>
          <p className="cert-line">{t('This certifies that')}</p>
          <h1 className="cert-name">{c.name}</h1>
          <p className="cert-line">{t('has completed the course')}</p>
          <h2 className="cert-course">{courseTitle}</h2>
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
