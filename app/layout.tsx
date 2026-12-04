import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { Suspense } from 'react';
import { Geist } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const geist = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://sacrament-meetings-theta-dun.vercel.app'),
  title: { default: 'Sacrament Meeting Planner', template: '%s | Sacrament Meeting Planner' },
  description: 'Find Sunday worship programs for Palm Grove Ward, Lagos. Browse hymns, prayers and messages, print meeting agendas, and sign in for bishopric planning.',
  openGraph: {
    type: 'website',
    siteName: 'Sacrament Meeting Planner',
    title: 'Sacrament Meeting Planner',
    description: 'Sunday worship programs, hymns, prayers and messages for Palm Grove Ward, Lagos.',
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Palm Grove Ward Sacrament Meeting Planner' }],
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>): ReactElement {
  return <html lang="en" className={`${geist.variable} h-full antialiased`}><body className="flex min-h-full flex-col"><a href="#main-content" className="skip-link no-print">Skip to content</a><Suspense fallback={<div className="no-print h-36" />}><Header /></Suspense><main id="main-content" className="flex-1">{children}</main><Footer /></body></html>;
}
