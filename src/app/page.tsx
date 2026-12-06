import Link from 'next/link';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateCta } from '@/components/AffiliateCta';
import { DirectoryExplorer } from '@/components/DirectoryExplorer';
import { getAllCategories, getAllGuides, getAllItems } from '@/lib/data';
import { RECOMMENDED_HOSTS, SITE_NAME } from '@/lib/monetization';

export default function HomePage() {
  const items = getAllItems();
  const categories = getAllCategories();
  const guides = getAllGuides();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-14">
      <section className="rounded-3xl border border-slate-800/90 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/30 p-7 sm:p-10">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
            Self-Hosted · Open Source · Zero Lock-In
          </p>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Replace Expensive SaaS With Software You Actually Own
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {SITE_NAME} curates production-tested self-hosted open-source alternatives across
            automation, AI/LLM hosting, media, knowledge management, analytics, and developer PaaS.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#directory"
              className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Browse {items.length} Tools
            </a>
            <Link
              href="/guides/"
              className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Read Comparison Guides ({guides.length})
            </Link>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-4">
          <div>
            <dt className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Verified Tools
            </dt>
            <dd className="mt-1 text-2xl font-bold text-white">{items.length}</dd>
          </div>
          <div>
            <dt className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Categories
            </dt>
            <dd className="mt-1 text-2xl font-bold text-white">{categories.length}</dd>
          </div>
          <div>
            <dt className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Deep Guides
            </dt>
            <dd className="mt-1 text-2xl font-bold text-white">{guides.length}</dd>
          </div>
          <div>
            <dt className="text-xs font-mono uppercase tracking-wider text-slate-400">
              VPS Starting Cost
            </dt>
            <dd className="mt-1 text-2xl font-bold text-emerald-400">$4/mo</dd>
          </div>
        </dl>
      </section>

      <AdSlot slot="leaderboard" />

      <div id="directory" className="scroll-mt-20">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="directory-heading" className="text-2xl font-bold tracking-tight text-white">
              Self-Hosted Tool Directory
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Filter by category, search keywords, and compare deployment pros and trade-offs.
            </p>
          </div>
        </div>
        <DirectoryExplorer items={items} categories={categories} />
      </div>

      <AdSlot slot="in-content" />

      <section id="categories" aria-labelledby="categories-heading" className="scroll-mt-20 space-y-6">
        <div>
          <h2 id="categories-heading" className="text-2xl font-bold tracking-tight text-white">
            Best-of Category Stacks
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Jump straight to side-by-side comparison tables, ranked picks, and deployment FAQs.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/best/${category.slug}/`}
              className="group rounded-xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-emerald-500/40 hover:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-100 group-hover:text-emerald-300 transition">
                  Best {category.name}
                </h3>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-300">
                  {category.count} tools
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                {category.description}
              </p>
              <span className="mt-4 inline-block text-xs font-semibold text-emerald-400">
                Compare stack →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="guides-heading" className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="guides-heading" className="text-2xl font-bold tracking-tight text-white">
              Comparison &amp; Deployment Guides
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              In-depth breakdowns for choosing and hosting open-source stacks.
            </p>
          </div>
          <Link
            href="/guides/"
            className="text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition"
          >
            All guides →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {guides.map((guide) => (
            <article
              key={guide.slug}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-emerald-500/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-slate-300">
                    {guide.category}
                  </span>
                  <time dateTime={guide.updatedAt} className="font-mono text-slate-500">
                    {guide.updatedAt}
                  </time>
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-100">
                  <Link href={`/guides/${guide.slug}/`} className="hover:text-emerald-300 transition">
                    {guide.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed line-clamp-3">
                  {guide.description}
                </p>
              </div>
              <Link
                href={`/guides/${guide.slug}/`}
                className="mt-4 inline-block text-xs font-semibold text-emerald-400 hover:text-emerald-300"
              >
                Read full comparison →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="hosts" aria-labelledby="hosts-heading" className="scroll-mt-20 space-y-6">
        <div>
          <h2 id="hosts-heading" className="text-2xl font-bold tracking-tight text-white">
            Recommended Cloud VPS Providers
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Reliable KVM VPS infrastructure to run Docker Compose and self-hosted stacks in minutes.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RECOMMENDED_HOSTS.map((host) => (
            <div
              key={host.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-white">{host.name}</h3>
                  <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                    {host.badge}
                  </span>
                </div>
                <p className="mt-1 text-xl font-extrabold text-emerald-400">{host.startingPrice}</p>
                <p className="mt-1 font-mono text-xs text-slate-400">{host.specs}</p>
                <p className="mt-3 text-xs text-slate-300 leading-relaxed">{host.tagline}</p>
                <p className="mt-2 text-xs text-slate-400">
                  <strong className="text-slate-200">Best for:</strong> {host.bestFor}
                </p>
              </div>
              <AffiliateCta
                url={host.affiliateUrl}
                label={`Launch on ${host.name}`}
                variant="secondary"
                className="mt-5 w-full"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
