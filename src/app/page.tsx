import Link from 'next/link';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateCta } from '@/components/AffiliateCta';
import { DirectoryExplorer } from '@/components/DirectoryExplorer';
import { SavingsCalculator } from '@/components/SavingsCalculator';
import { getAllCategories, getAllGuides, getAllItems } from '@/lib/data';
import { RECOMMENDED_HOSTS, SITE_NAME } from '@/lib/monetization';
import { getCategoryStyle } from '@/lib/toolMeta';

const QUICK_REPLACEMENTS = [
  { saas: 'Zapier', tool: 'n8n', href: '/tools/n8n/' },
  { saas: 'Google Photos', tool: 'Immich', href: '/tools/immich/' },
  { saas: 'ChatGPT', tool: 'Open WebUI', href: '/tools/open-webui/' },
  { saas: 'Vercel', tool: 'Coolify', href: '/tools/coolify/' },
];

export default function HomePage() {
  const items = getAllItems();
  const categories = getAllCategories();
  const guides = getAllGuides();
  const [featuredHost, ...otherHosts] = RECOMMENDED_HOSTS;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-14">
      <section className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-950 bg-grid-pattern p-6 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl"
        />

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Updated Weekly from GitHub · Zero Lock-In</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.08]">
              Stop Renting Software.{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-300 bg-clip-text text-transparent">
                Own Your Stack.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {SITE_NAME} curates {items.length} production-tested open-source alternatives to
              expensive SaaS subscriptions — with honest trade-offs and 1-click cloud deploys.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono text-slate-400">Popular swaps:</span>
              {QUICK_REPLACEMENTS.map((swap) => (
                <Link
                  key={swap.tool}
                  href={swap.href}
                  className="rounded-full border border-slate-700/80 bg-slate-900/90 px-3 py-1 text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  {swap.saas} → <strong className="text-emerald-400">{swap.tool}</strong>
                </Link>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#directory"
                className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                Browse {items.length} Tools
              </a>
              <Link
                href="/guides/"
                className="rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                Comparison Guides ({guides.length})
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SavingsCalculator />
          </div>
        </div>

        <dl className="relative mt-8 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-4">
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
          {categories.map((category) => {
            const style = getCategoryStyle(category.name);
            return (
              <Link
                key={category.slug}
                href={`/best/${category.slug}/`}
                className={`group rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition duration-200 hover:-translate-y-0.5 hover:bg-slate-900 ${style.borderHoverClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-100 group-hover:text-emerald-300 transition">
                    Best {category.name}
                  </h3>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold ${style.badgeClass}`}
                  >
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
            );
          })}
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

        {featuredHost && (
          <div className="rounded-2xl border border-emerald-500/35 bg-gradient-to-r from-slate-900/95 via-slate-900/90 to-emerald-950/35 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-300 border border-emerald-500/30">
                  #1 Recommended · {featuredHost.badge}
                </span>
                <span className="font-mono text-xs text-emerald-400 font-semibold">
                  {featuredHost.startingPrice} · {featuredHost.specs}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">{featuredHost.name}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {featuredHost.tagline} — <span className="text-slate-400">{featuredHost.bestFor}.</span>
              </p>
            </div>
            <AffiliateCta
              url={featuredHost.affiliateUrl}
              label={`Launch on ${featuredHost.name} ($20 Free Credit)`}
              className="shrink-0"
            />
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {otherHosts.map((host) => (
            <div
              key={host.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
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
