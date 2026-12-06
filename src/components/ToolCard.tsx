import Link from 'next/link';
import { AffiliateCta } from '@/components/AffiliateCta';
import type { DirectoryItem } from '@/lib/schema';

function toCategorySlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatDate(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) {
    return iso.slice(0, 10);
  }
  return parsed.toISOString().slice(0, 10);
}

interface ToolCardProps {
  item: DirectoryItem;
  rank?: number;
}

export function ToolCard({ item, rank }: ToolCardProps) {
  const categorySlug = toCategorySlug(item.category);

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-5 shadow-sm transition hover:border-emerald-500/40 hover:bg-slate-900">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {typeof rank === 'number' && (
              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-emerald-500/15 px-1.5 font-mono text-xs font-bold text-emerald-300 border border-emerald-500/30">
                #{rank}
              </span>
            )}
            <Link
              href={`/best/${categorySlug}/`}
              className="rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 text-xs font-medium text-slate-300 transition hover:border-emerald-500/40 hover:text-emerald-300"
            >
              {item.category}
            </Link>
          </div>
          <time
            dateTime={item.last_updated}
            className="font-mono text-[11px] text-slate-500"
            title={`Last repository update: ${item.last_updated}`}
          >
            Updated {formatDate(item.last_updated)}
          </time>
        </div>

        <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-100 group-hover:text-emerald-300 transition">
          <Link href={`/tools/${item.id}/`} className="focus-visible:outline-2 focus-visible:outline-emerald-400 rounded">
            {item.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-300 line-clamp-3">
          {item.summary}
        </p>

        <div className="mt-4 space-y-2 border-t border-slate-800/80 pt-3 text-xs">
          <div className="flex items-start gap-2 text-emerald-300/90">
            <span aria-hidden="true" className="mt-0.5 font-bold text-emerald-400">
              +
            </span>
            <span className="line-clamp-1">{item.pros[0]}</span>
          </div>
          <div className="flex items-start gap-2 text-amber-300/85">
            <span aria-hidden="true" className="mt-0.5 font-bold text-amber-400">
              −
            </span>
            <span className="line-clamp-1">{item.cons[0]}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4">
        <div className="flex items-center gap-3 text-xs font-medium">
          <Link
            href={`/tools/${item.id}/`}
            className="text-emerald-400 hover:text-emerald-300 transition"
          >
            Full review →
          </Link>
          <a
            href={item.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-200 transition"
          >
            GitHub ↗
          </a>
        </div>
        <AffiliateCta url={item.affiliate_url} variant="compact" />
      </div>
    </article>
  );
}
