import type { Metadata } from 'next';
import Link from 'next/link';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateCta } from '@/components/AffiliateCta';
import { getAllGuides } from '@/lib/data';
import { RECOMMENDED_HOSTS, SITE_NAME } from '@/lib/monetization';

export const metadata: Metadata = {
  title: 'Self-Hosting Comparison & Deployment Guides',
  description:
    'Long-form technical comparisons, architecture trade-offs, and cloud VPS sizing guides for self-hosted open-source software.',
  openGraph: {
    title: `Self-Hosting Comparison Guides | ${SITE_NAME}`,
    description:
      'Compare self-hosted open-source stacks side-by-side and deploy with confidence.',
  },
};

export default function GuidesIndexPage() {
  const guides = getAllGuides();
  const featuredHost = RECOMMENDED_HOSTS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <header className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
          Technical Playbooks
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Self-Hosting Comparison &amp; Deployment Guides
        </h1>
        <p className="mt-3 max-w-3xl text-base text-slate-300 leading-relaxed">
          Side-by-side evaluations of the strongest open-source alternatives in automation,
          AI/LLM infrastructure, and private media servers.
        </p>
      </header>

      <AdSlot slot="leaderboard" />

      <section aria-label="All Guides" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <article
            key={guide.slug}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-emerald-500/40"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-300">
                  {guide.category}
                </span>
                <time dateTime={guide.updatedAt} className="font-mono text-slate-500">
                  Updated {guide.updatedAt}
                </time>
              </div>

              <h2 className="mt-4 text-xl font-bold tracking-tight text-white">
                <Link href={`/guides/${guide.slug}/`} className="hover:text-emerald-300 transition">
                  {guide.title}
                </Link>
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {guide.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4 text-xs">
              <span className="font-mono text-slate-400">
                {guide.featuredToolIds.length} featured tools
              </span>
              <Link
                href={`/guides/${guide.slug}/`}
                className="font-semibold text-emerald-400 hover:text-emerald-300 transition"
              >
                Read guide →
              </Link>
            </div>
          </article>
        ))}
      </section>

      <AdSlot slot="in-content" />

      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-slate-900/75 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-white">
            Ready to deploy your self-hosted stack?
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Launch a {featuredHost.name} VPS ({featuredHost.specs}) starting at{' '}
            {featuredHost.startingPrice}.
          </p>
        </div>
        <AffiliateCta
          url={featuredHost.affiliateUrl}
          label={`Deploy on ${featuredHost.name}`}
        />
      </section>
    </div>
  );
}
