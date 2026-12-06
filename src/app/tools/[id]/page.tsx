import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateCta } from '@/components/AffiliateCta';
import { ToolCard } from '@/components/ToolCard';
import {
  getAllGuides,
  getAllItems,
  getItemById,
  getRelatedItems,
  slugifyCategory,
} from '@/lib/data';
import { getHostLabelFromUrl, RAILWAY_AFFILIATE_URL, RECOMMENDED_HOSTS, SITE_NAME } from '@/lib/monetization';

interface ToolPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getAllItems().map((item) => ({
    id: item.id,
  }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { id } = await params;
  const item = getItemById(id);
  if (!item) {
    return {
      title: 'Tool Not Found',
    };
  }

  return {
    title: `${item.title} — Self-Hosted Review & Deployment Guide`,
    description: item.summary,
    openGraph: {
      title: `${item.title} | ${SITE_NAME}`,
      description: item.summary,
    },
  };
}

export default async function ToolDetailPage({ params }: ToolPageProps) {
  const { id } = await params;
  const item = getItemById(id);

  if (!item) {
    notFound();
  }

  const categorySlug = slugifyCategory(item.category);
  const relatedItems = getRelatedItems(item, 4);
  const matchingGuides = getAllGuides().filter(
    (guide) =>
      guide.featuredToolIds.includes(item.id) ||
      slugifyCategory(guide.category) === categorySlug
  );
  const hostName = getHostLabelFromUrl(item.affiliate_url);
  const backupHost = RECOMMENDED_HOSTS.find((host) => host.name !== hostName) ?? RECOMMENDED_HOSTS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-emerald-400 transition">
          Directory
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/best/${categorySlug}/`} className="hover:text-emerald-400 transition">
          {item.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-slate-200 font-medium">{item.title}</span>
      </nav>

      <header className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/best/${categorySlug}/`}
            className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
          >
            {item.category}
          </Link>
          <time dateTime={item.last_updated} className="font-mono text-xs text-slate-400">
            Last synced: {item.last_updated.slice(0, 10)}
          </time>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {item.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
          {item.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <AffiliateCta url={item.affiliate_url} label={`Deploy ${item.title} on ${hostName}`} />
          <AffiliateCta
            url={RAILWAY_AFFILIATE_URL}
            label="1-Click on Railway ($20 Credit)"
            variant="secondary"
          />
          <a
            href={item.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            <span>View Source on GitHub</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <AdSlot slot="leaderboard" />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section
            aria-labelledby="pros-heading"
            className="rounded-2xl border border-emerald-500/25 bg-slate-900/60 p-6"
          >
            <h2 id="pros-heading" className="text-xl font-bold text-white">
              Key Strengths &amp; Why Self-Host {item.title}
            </h2>
            <ul className="mt-4 space-y-3">
              {item.pros.map((pro, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-400"
                  >
                    ✓
                  </span>
                  <span className="leading-relaxed">{pro}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="cons-heading"
            className="rounded-2xl border border-amber-500/25 bg-slate-900/60 p-6"
          >
            <h2 id="cons-heading" className="text-xl font-bold text-white">
              Trade-offs &amp; Operational Considerations
            </h2>
            <ul className="mt-4 space-y-3">
              {item.cons.map((con, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-xs font-bold text-amber-400"
                  >
                    !
                  </span>
                  <span className="leading-relaxed">{con}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="checklist-heading"
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <h2 id="checklist-heading" className="text-xl font-bold text-white">
              Self-Hosting Deployment Checklist
            </h2>
            <ol className="mt-4 space-y-2.5 text-sm text-slate-300 list-decimal pl-5">
              <li>Provision a KVM VPS with at least 2 GB RAM and NVMe SSD storage.</li>
              <li>Install Docker Engine and Docker Compose from the official repository.</li>
              <li>Terminate TLS using Caddy, Traefik, or Nginx Proxy Manager in front of the container.</li>
              <li>Schedule automated off-site database and volume backups before exposing to production traffic.</li>
            </ol>
          </section>

          <AdSlot slot="in-content" />
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/80 p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              Recommended Cloud Host
            </p>
            <h2 className="mt-2 text-lg font-bold text-white">Run {item.title} on {hostName}</h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Spin up an isolated Docker VPS in under 60 seconds with predictable monthly billing
              and full root access.
            </p>
            <AffiliateCta
              url={item.affiliate_url}
              label={`Deploy on ${hostName}`}
              className="mt-5 w-full"
            />
            <div className="mt-4 border-t border-slate-800 pt-4">
              <p className="text-xs text-slate-400">Alternative host option:</p>
              <AffiliateCta
                url={backupHost.affiliateUrl}
                label={`Try ${backupHost.name} (${backupHost.startingPrice})`}
                variant="secondary"
                className="mt-2 w-full"
              />
            </div>
          </div>

          <AdSlot slot="sidebar" />

          {matchingGuides.length > 0 && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <h2 className="text-base font-bold text-white">Related Guides</h2>
              <ul className="mt-3 space-y-3">
                {matchingGuides.map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      href={`/guides/${guide.slug}/`}
                      className="block text-sm font-medium text-emerald-400 hover:text-emerald-300 transition"
                    >
                      {guide.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {relatedItems.length > 0 && (
        <section aria-labelledby="related-heading" className="space-y-5 border-t border-slate-800 pt-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 id="related-heading" className="text-2xl font-bold text-white">
                More in {item.category}
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Compare peer open-source alternatives in the same category.
              </p>
            </div>
            <Link
              href={`/best/${categorySlug}/`}
              className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
            >
              View full comparison →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedItems.map((related) => (
              <ToolCard key={related.id} item={related} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
