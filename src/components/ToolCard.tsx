import Link from 'next/link';
import { AffiliateCta } from '@/components/AffiliateCta';
import type { DirectoryItem } from '@/lib/schema';
import {
  extractStarsBadge,
  getCategoryStyle,
  getMonogram,
  getReplacesLabel,
} from '@/lib/toolMeta';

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
  const style = getCategoryStyle(item.category);
  const replaces = getReplacesLabel(item.id);
  const monogram = getMonogram(item.title);
  const starsBadge = extractStarsBadge(item);

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/75 p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-slate-900 hover:shadow-xl hover:shadow-emerald-950/30 ${style.borderHoverClass}`}
    >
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
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition ${style.badgeClass}`}
            >
              {item.category}
            </Link>
          </div>
          <div className="flex items-center gap-2">
            {starsBadge && (
              <span className="rounded-md border border-slate-700/80 bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-300">
                {starsBadge}
              </span>
            )}
            <time
              dateTime={item.last_updated}
              className="font-mono text-[11px] text-slate-500"
              title={`Last repository update: ${item.last_updated}`}
            >
              {formatDate(item.last_updated)}
            </time>
          </div>
        </div>

        <div className="mt-3.5 flex items-start gap-3">
          <span
            aria-hidden="true"
            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br font-mono text-xs font-bold ${style.iconClass}`}
          >
            {monogram}
          </span>
          <div className="min-w-0">
            <h3 className="text-lg font-bold tracking-tight text-slate-100 group-hover:text-emerald-300 transition truncate">
              <Link
                href={`/tools/${item.id}/`}
                className="focus-visible:outline-2 focus-visible:outline-emerald-400 rounded"
              >
                {item.title}
              </Link>
            </h3>
            {replaces && (
              <p className="mt-0.5 text-xs text-slate-400">
                Replaces <span className="font-medium text-slate-200">{replaces}</span>
              </p>
            )}
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-300 line-clamp-3">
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
