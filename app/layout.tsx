import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Bricolage_Grotesque, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SwRegister from '@/components/SwRegister';
import Preloader from '@/components/Preloader';
import ScrollReveal from '@/components/ScrollReveal';
import MagneticButtons from '@/components/MagneticButtons';

const sans = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' });
const heading = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-heading', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')),
  title: { default: 'DailyCards by Varnex Solutions | Learn and apply each day', template: '%s | DailyCards' },
  description: 'Learn programming with short lessons, hands-on practice, assessments and daily cards. Web, mobile and more, at your own pace.',
  applicationName: 'DailyCards',
  openGraph: { title: 'DailyCards: learn and apply each day', description: 'Short lessons, hands-on practice and assessments for self-taught learners.', siteName: 'DailyCards', type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image', title: 'DailyCards: learn and apply each day', description: 'Short lessons, hands-on practice and assessments for self-taught learners.' },
  appleWebApp: { capable: true, title: 'DailyCards', statusBarStyle: 'default' },
  icons: { icon: '/icon-192.png', apple: '/icon-192.png' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#172554' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${heading.variable} ${mono.variable}`}>
      <body>
        <div id="dc-splash" className="splash" role="status" aria-label="Loading DailyCards">
          <div className="splash-logo"><span className="dot" aria-hidden="true" />Daily Cards</div>
          <p>Learn and apply each day.</p>
        </div>
        <noscript><style>{'#dc-splash{display:none}'}</style></noscript>
        {children}
        <Preloader />
        <ScrollReveal />
        <MagneticButtons />
        <SwRegister />
      </body>
    </html>
  );
}
