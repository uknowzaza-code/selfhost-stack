import {
  ADSENSE_CLIENT_ID,
  ETHICALADS_PUBLISHER,
  RAILWAY_AFFILIATE_URL,
} from '@/lib/monetization';

export type AdSlotVariant = 'leaderboard' | 'sidebar' | 'in-content' | 'footer';

interface AdSlotProps {
  slot: AdSlotVariant;
  className?: string;
}

const SLOT_CONFIG: Record<
  AdSlotVariant,
  { minHeightClass: string; dimensions: string; label: string }
> = {
  leaderboard: {
    minHeightClass: 'min-h-[96px]',
    dimensions: '728 × 90',
    label: 'Leaderboard Sponsor Slot',
  },
  sidebar: {
    minHeightClass: 'min-h-[250px]',
    dimensions: '300 × 250',
    label: 'Sidebar Sponsor Slot',
  },
  'in-content': {
    minHeightClass: 'min-h-[120px]',
    dimensions: 'Responsive Native',
    label: 'In-Content Sponsor Slot',
  },
  footer: {
    minHeightClass: 'min-h-[96px]',
    dimensions: '728 × 90',
    label: 'Footer Sponsor Slot',
  },
};

export function AdSlot({ slot, className = '' }: AdSlotProps) {
  const config = SLOT_CONFIG[slot];

  if (ETHICALADS_PUBLISHER) {
    return (
      <aside
        data-ad-slot={slot}
        aria-label={config.label}
        className={`w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 flex items-center justify-center ${config.minHeightClass} ${className}`}
      >
        <div
          data-ea-publisher={ETHICALADS_PUBLISHER}
          data-ea-type={slot === 'sidebar' ? 'image' : 'text'}
        />
      </aside>
    );
  }

  if (ADSENSE_CLIENT_ID) {
    return (
      <aside
        data-ad-slot={slot}
        aria-label={config.label}
        className={`w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 flex items-center justify-center ${config.minHeightClass} ${className}`}
      >
        <ins
          className="adsbygoogle block w-full"
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  return (
    <aside
      data-ad-slot={slot}
      aria-label={config.label}
      className={`w-full rounded-xl border border-emerald-500/25 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-emerald-950/30 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 ${config.minHeightClass} ${className}`}
    >
      <div className="text-center sm:text-left">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-400">
          Featured Cloud Partner
        </span>
        <p className="mt-1 text-sm font-semibold text-white">
          Deploy self-hosted Docker apps in 1 click on Railway — get $20 free credit
        </p>
        <p className="mt-0.5 text-xs text-slate-400">
          Automatic HTTPS, zero server setup, and instant Git/Docker deploys.
        </p>
      </div>
      <a
        href={RAILWAY_AFFILIATE_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
      >
        <span>Claim $20 Railway Credit</span>
        <span aria-hidden="true">↗</span>
      </a>
    </aside>
  );
}
