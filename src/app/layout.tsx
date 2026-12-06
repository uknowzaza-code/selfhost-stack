import type { Metadata } from 'next';
import { AdSlot } from '@/components/AdSlot';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SITE_NAME, SITE_URL } from '@/lib/monetization';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Self-Hosted Open-Source SaaS Alternatives`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Discover production-ready self-hosted open-source alternatives to expensive SaaS subscriptions. Compare features, pros, cons, and cloud VPS deployment options.',
  icons: {
    icon: '/favicon.svg',
  },
  verification: {
    google: 'qAtqrBvCbafh2HDguG63JCHG-8F5jFiWAzMa2kPK1XY',
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Self-Hosted Open-Source SaaS Alternatives`,
    description:
      'Discover production-ready self-hosted open-source alternatives to expensive SaaS subscriptions.',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Self-Hosted Open-Source SaaS Alternatives`,
    description:
      'Discover production-ready self-hosted open-source alternatives to expensive SaaS subscriptions.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
        <Header />
        <main className="flex-1">{children}</main>
        <div className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <AdSlot slot="footer" />
        </div>
        <Footer />
      </body>
    </html>
  );
}
