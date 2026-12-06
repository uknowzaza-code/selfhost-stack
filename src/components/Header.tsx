import Link from 'next/link';
import { SITE_NAME } from '@/lib/monetization';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-slate-100 transition hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 rounded-md"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/15 font-mono text-sm font-bold text-emerald-400"
          >
            &gt;_
          </span>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight leading-none">
              {SITE_NAME}
            </span>
            <span className="mt-0.5 text-[11px] font-mono text-slate-400 leading-none">
              Open-Source SaaS Directory
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/"
            className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-slate-900 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            Directory
          </Link>
          <Link
            href="/#categories"
            className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-slate-900 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            Categories
          </Link>
          <Link
            href="/guides/"
            className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-slate-900 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            Guides
          </Link>
          <Link
            href="/#hosts"
            className="hidden sm:inline-flex rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            Cloud Hosts
          </Link>
        </nav>
      </div>
    </header>
  );
}
