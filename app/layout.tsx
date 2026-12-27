import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SwRegister from '@/components/SwRegister';
import Tracker from '@/components/Tracker';
import { cookies } from 'next/headers';
import { I18nProvider } from '@/components/I18n';
import { AuthModalProvider } from '@/components/AuthModal';
import { asLang, LANG_COOKIE, translate } from '@/lib/i18n';
import Preloader from '@/components/Preloader';
import NavProgress from '@/components/NavProgress';
import ScrollReveal from '@/components/ScrollReveal';
import MagneticButtons from '@/components/MagneticButtons';

const sans = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')),
  title: { default: 'DailyCards by Varnex Solutions | Learn and apply each day', template: '%s | DailyCards' },
  description: 'Learn programming with short lessons, hands-on practice, assessments and daily cards. Web, mobile and more, at your own pace.',
  applicationName: 'DailyCards',
  openGraph: { title: 'DailyCards: learn and apply each day', description: 'Short lessons, hands-on practice and assessments for self-taught learners.', siteName: 'DailyCards', type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image', title: 'DailyCards: learn and apply each day', description: 'Short lessons, hands-on practice and assessments for self-taught learners.' },
  appleWebApp: { capable: true, title: 'DailyCards', statusBarStyle: 'default' },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/icon-192.png' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#F8FAFC' };

// Runs before first paint so the page never flashes the wrong theme. Fixed string, no user input.
const THEME_INIT = "(function(){var t;try{t=localStorage.getItem('dc-theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t;if(t==='dark'){var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content','#0B1120')}})();";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = asLang((await cookies()).get(LANG_COOKIE)?.value);
  return (
    <html lang={lang} className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <link rel="preload" href="/fonts/logofont.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <div id="dc-splash" className="splash" role="status" aria-label={translate(lang, 'Loading DailyCards')}>
          <div className="splash-logo"><span className="dot" aria-hidden="true" />Daily Cards</div>
          <p>{translate(lang, 'Learn and apply each day.')}</p>
        </div>
        <noscript><style>{'#dc-splash{display:none}'}</style></noscript>
        <I18nProvider lang={lang}><AuthModalProvider>{children}</AuthModalProvider></I18nProvider>
        <Preloader />
        <ScrollReveal />
        <MagneticButtons />
        <SwRegister />
        <Tracker />
        <NavProgress />
      </body>
    </html>
  );
}
