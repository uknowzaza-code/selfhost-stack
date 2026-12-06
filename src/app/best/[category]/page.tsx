import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateCta } from '@/components/AffiliateCta';
import { ToolCard } from '@/components/ToolCard';
import { getAllCategories, getAllGuides, getCategoryBySlug } from '@/lib/data';
import { RAILWAY_AFFILIATE_URL, SITE_NAME } from '@/lib/monetization';

interface BestCategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return getAllCategories().map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({
  params,
}: BestCategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const resolved = getCategoryBySlug(category);
  if (!resolved) {
    return { title: 'Category Not Found' };
  }

  return {
    title: `Best Self-Hosted ${resolved.name} Tools (${resolved.count} Compared)`,
    description: resolved.description,
    openGraph: {
      title: `Best Self-Hosted ${resolved.name} Tools | ${SITE_NAME}`,
      description: resolved.description,
    },
  };
}

export default async function BestCategoryPage({ params }: BestCategoryPageProps) {
  const { category } = await params;
  const resolved = getCategoryBySlug(category);

  if (!resolved) {
    notFound();
  }

  const allCategories = getAllCategories();
  const categoryGuides = getAllGuides().filter(
    (guide) => guide.category.toLowerCase() === resolved.name.toLowerCase()
  );

  const faqs = [
    {
      question: `What does it cost to self-host ${resolved.name} tools?`,
      answer: `All ${resolved.count} projects listed here are open-source with zero per-seat SaaS fees. Most run comfortably on a $4–$12/month KVM VPS with Docker Compose.`,
    },
    {
      question: `How do I choose between these ${resolved.name} alternatives?`,
      answer:
        'Start with the comparison table above: check the primary strength against your team workflow, verify the operational trade-off, and review the source repository update cadence.',
    },
    {
      question: 'What VPS specs are recommended for production?',
      answer:
        'A 2 vCPU, 4 GB RAM NVMe instance covers most small-team deployments, leaving headroom for PostgreSQL/Redis sidecars and automated TLS via Caddy or Traefik.',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-emerald-400 transition">
          Directory
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-slate-200 font-medium">Best {resolved.name}</span>
      </nav>

      <header className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 sm:p-8">
        <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
          {resolved.count} Open-Source Alternatives Compared
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Best Self-Hosted {resolved.name} Tools
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
          {resolved.description}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <AffiliateCta
            url={RAILWAY_AFFILIATE_URL}
            label={`Deploy ${resolved.name} in 1 click on Railway ($20 Credit)`}
          />
        </div>
      </header>

      <AdSlot slot="leaderboard" />

      <section aria-labelledby="comparison-heading" className="space-y-4">
        <h2 id="comparison-heading" className="text-2xl font-bold text-white">
          Side-by-Side Comparison Table
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60">
          <table className="min-w-full divide-y divide-slate-800 text-left text-sm">
            <thead className="bg-slate-950/90 text-xs font-mono uppercase tracking-wider text-slate-400">
              <tr>
                <th scope="col" className="px-4 py-3.5">
                  Rank &amp; Tool
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Top Strength
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Key Trade-off
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Updated
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Deploy
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {resolved.items.map((item, idx) => (
                <tr key={item.id} className="hover:bg-slate-900/90 transition">
                  <td className="px-4 py-4 font-semibold text-white whitespace-nowrap">
                    <Link
                      href={`/tools/${item.id}/`}
                      className="hover:text-emerald-400 transition"
                    >
                      #{idx + 1} {item.title}
                    </Link>
                  </td>
                  <td className="px-4 py-4 text-slate-300 max-w-xs">{item.pros[0]}</td>
                  <td className="px-4 py-4 text-slate-400 max-w-xs">{item.cons[0]}</td>
                  <td className="px-4 py-4 font-mono text-xs text-slate-400 whitespace-nowrap">
                    {item.last_updated.slice(0, 10)}
                  </td>
                  <td className="px-4 py-4 text-right whitespace-nowrap">
                    <AffiliateCta url={item.affiliate_url} variant="compact" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <AdSlot slot="in-content" />

      <section aria-labelledby="ranked-heading" className="space-y-6">
        <h2 id="ranked-heading" className="text-2xl font-bold text-white">
          Ranked {resolved.name} Picks
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {resolved.items.map((item, idx) => (
            <ToolCard key={item.id} item={item} rank={idx + 1} />
          ))}
        </div>
      </section>

      {categoryGuides.length > 0 && (
        <section aria-labelledby="cat-guides-heading" className="space-y-4">
          <h2 id="cat-guides-heading" className="text-2xl font-bold text-white">
            Deep-Dive Guides for {resolved.name}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {categoryGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}/`}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-emerald-500/40"
              >
                <h3 className="text-base font-bold text-white">{guide.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{guide.description}</p>
                <span className="mt-3 inline-block text-xs font-semibold text-emerald-400">
                  Read guide →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="faq-heading" className="space-y-4">
        <h2 id="faq-heading" className="text-2xl font-bold text-white">
          Frequently Asked Questions
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-5"
            >
              <h3 className="text-sm font-bold text-slate-100">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="other-cats-heading" className="border-t border-slate-800 pt-8">
        <h2 id="other-cats-heading" className="text-lg font-bold text-white">
          Browse Other Categories
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {allCategories
            .filter((cat) => cat.slug !== resolved.slug)
            .map((cat) => (
              <Link
                key={cat.slug}
                href={`/best/${cat.slug}/`}
                className="rounded-full border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-emerald-500/40 hover:text-emerald-300"
              >
                {cat.name} ({cat.count})
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
