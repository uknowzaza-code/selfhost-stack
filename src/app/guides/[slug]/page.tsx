import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateCta } from '@/components/AffiliateCta';
import {
  getAllGuides,
  getGuideBySlug,
  getItemById,
  slugifyCategory,
} from '@/lib/data';
import { RECOMMENDED_HOSTS, SITE_NAME } from '@/lib/monetization';

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllGuides().map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return { title: 'Guide Not Found' };
  }

  return {
    title: guide.title,
    description: guide.description,
    openGraph: {
      type: 'article',
      title: `${guide.title} | ${SITE_NAME}`,
      description: guide.description,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
    },
  };
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const categorySlug = slugifyCategory(guide.category);
  const featuredTools = guide.featuredToolIds
    .map((id) => getItemById(id))
    .filter((entry): entry is NonNullable<typeof entry> => entry !== undefined);
  const primaryHost = RECOMMENDED_HOSTS[0];
  const secondaryHost = RECOMMENDED_HOSTS[2];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-emerald-400 transition">
          Directory
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/guides/" className="hover:text-emerald-400 transition">
          Guides
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-slate-200 font-medium">{guide.title}</span>
      </nav>

      <header className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <Link
            href={`/best/${categorySlug}/`}
            className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
          >
            {guide.category}
          </Link>
          <div className="flex items-center gap-4 font-mono text-slate-400">
            <span>Published {guide.publishedAt}</span>
            <span>Updated {guide.updatedAt}</span>
          </div>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
          {guide.description}
        </p>
      </header>

      <AdSlot slot="leaderboard" />

      <div className="grid gap-8 lg:grid-cols-3">
        <article className="lg:col-span-2 space-y-8">
          <div
            className="guide-prose rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8"
            dangerouslySetInnerHTML={{ __html: guide.html }}
          />
          <AdSlot slot="in-content" />
        </article>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/80 p-6 space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              Recommended Hosting
            </p>
            <h2 className="text-lg font-bold text-white">Deploy These Stacks on a VPS</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Run Docker Compose workloads reliably with NVMe storage and predictable pricing.
            </p>
            <AffiliateCta
              url={primaryHost.affiliateUrl}
              label={`Start on ${primaryHost.name} (${primaryHost.startingPrice})`}
              className="w-full"
            />
            <AffiliateCta
              url={secondaryHost.affiliateUrl}
              label={`Try ${secondaryHost.name} (${secondaryHost.startingPrice})`}
              variant="secondary"
              className="w-full"
            />
          </div>

          <AdSlot slot="sidebar" />

          {featuredTools.length > 0 && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <h2 className="text-base font-bold text-white">Tools Featured in This Guide</h2>
              <ul className="mt-4 space-y-4">
                {featuredTools.map((tool) => (
                  <li key={tool.id} className="border-b border-slate-800/80 pb-3 last:border-b-0 last:pb-0">
                    <Link
                      href={`/tools/${tool.id}/`}
                      className="text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition"
                    >
                      {tool.title} →
                    </Link>
                    <p className="mt-1 text-xs text-slate-400 line-clamp-2">{tool.summary}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
