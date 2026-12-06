import Link from 'next/link';
import { SITE_NAME } from '@/lib/monetization';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800/80 bg-slate-950/95">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="text-base font-bold text-slate-100 hover:text-emerald-400">
              {SITE_NAME}
            </Link>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Independent directory of production-ready self-hosted alternatives to expensive SaaS
              subscriptions. Data synced from live open-source repositories.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-slate-300">
              Explore
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition">
                  All Self-Hosted Tools
                </Link>
              </li>
              <li>
                <Link href="/#categories" className="hover:text-emerald-400 transition">
                  Best-of Category Stacks
                </Link>
              </li>
              <li>
                <Link href="/guides/" className="hover:text-emerald-400 transition">
                  Comparison &amp; Deployment Guides
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-emerald-400 transition">
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-slate-300">
              Affiliate &amp; Transparency Disclosure
            </h2>
            <p className="mt-3 text-xs text-slate-400 leading-relaxed">
              All listed projects are open-source and free to self-host. Some outbound cloud VPS
              deployment links include affiliate referral tags—if you spin up a server through them,
              we may earn a commission at no extra cost to you.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_NAME}. Built with Next.js Static Export.</p>
          <p className="font-mono">Own your stack · Zero vendor lock-in</p>
        </div>
      </div>
    </footer>
  );
}
