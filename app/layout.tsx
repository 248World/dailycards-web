import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import SwRegister from '@/components/SwRegister';
import Preloader from '@/components/Preloader';

const serif = Source_Serif_4({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-serif', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')),
  title: 'DailyCards by Varnex Solutions',
  description: 'One programming card a day. Short, plain-language tech explainers.',
  openGraph: { title: 'DailyCards by Varnex Solutions', description: 'Learn and apply each day.', siteName: 'DailyCards', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'DailyCards by Varnex Solutions', description: 'Learn and apply each day.' },
  appleWebApp: { capable: true, title: 'DailyCards', statusBarStyle: 'default' },
  icons: { icon: '/icon-192.png', apple: '/icon-192.png' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#FAF9F5' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${mono.variable}`}>
      <body>
        <div id="dc-splash" className="splash" role="status" aria-label="Loading DailyCards">
          <div className="splash-logo"><span className="dot" aria-hidden="true" />Daily Cards</div>
          <p>Learn and apply each day.</p>
        </div>
        <noscript><style>{'#dc-splash{display:none}'}</style></noscript>
        {children}
        <Preloader />
        <SwRegister />
      </body>
    </html>
  );
}
