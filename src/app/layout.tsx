import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { AdSlot } from '@/components/AdSlot';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SITE_NAME, SITE_URL } from '@/lib/monetization';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `48 Best Self-Hosted Open-Source SaaS Alternatives (2026) | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Cut SaaS bills by 80%+. Compare 48 verified self-hosted open-source alternatives to Zapier, ChatGPT, Google Photos, Notion, Datadog & Vercel — updated weekly from GitHub.',
  icons: {
    icon: '/favicon.svg',
  },
  verification: {
    google: 'qAtqrBvCbafh2HDguG63JCHG-8F5jFiWAzMa2kPK1XY',
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `48 Best Self-Hosted Open-Source SaaS Alternatives (2026) | ${SITE_NAME}`,
    description:
      'Cut SaaS bills by 80%+. Compare 48 verified self-hosted open-source alternatives to Zapier, ChatGPT, Google Photos, Notion, Datadog & Vercel.',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: `48 Best Self-Hosted Open-Source SaaS Alternatives (2026) | ${SITE_NAME}`,
    description:
      'Cut SaaS bills by 80%+. Compare 48 verified self-hosted open-source alternatives to expensive SaaS.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${plusJakarta.variable} ${jetbrainsMono.variable}`}>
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
