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
  {
    minHeightClass: string;
    label: string;
    eyebrow: string;
    headline: string;
    subtext: string;
    cta: string;
  }
> = {
  leaderboard: {
    minHeightClass: 'min-h-[96px]',
    label: 'Leaderboard Sponsor Slot',
    eyebrow: '1-Click Cloud Deploy',
    headline: 'Skip Linux server setup — deploy n8n, Open WebUI, or Uptime Kuma in 60s',
    subtext: 'Automatic HTTPS, Docker templates, and $20 free trial credit on Railway.',
    cta: 'Claim $20 Credit',
  },
  'in-content': {
    minHeightClass: 'min-h-[120px]',
    label: 'In-Content Sponsor Slot',
    eyebrow: 'Cut Your SaaS Bill',
    headline: 'Replace $60+/mo in SaaS subscriptions with a single $5/mo container stack',
    subtext: 'Start with $20 free Railway hosting credit — no server maintenance required.',
    cta: 'Try Railway Free',
  },
  sidebar: {
    minHeightClass: 'min-h-[250px]',
    label: 'Sidebar Sponsor Slot',
    eyebrow: 'Instant Hosting',
    headline: 'Launch this stack in 1 click on Railway',
    subtext: 'Get $20 in free compute credits, instant SSL, and zero DevOps overhead.',
    cta: 'Deploy Now ($20 Free)',
  },
  footer: {
    minHeightClass: 'min-h-[96px]',
    label: 'Footer Sponsor Slot',
    eyebrow: 'Ready to Self-Host?',
    headline: 'Own your data without managing raw servers — start with $20 on Railway',
    subtext: 'Pay only for usage with instant Git & Docker deployments.',
    cta: 'Get $20 Free Credit',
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

  const isSidebar = slot === 'sidebar';

  return (
    <aside
      data-ad-slot={slot}
      aria-label={config.label}
      className={`w-full rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-emerald-950/35 px-5 py-4 flex ${
        isSidebar
          ? 'flex-col items-start justify-between gap-4'
          : 'flex-col sm:flex-row items-center justify-between gap-4'
      } ${config.minHeightClass} ${className}`}
    >
      <div className={isSidebar ? 'text-left' : 'text-center sm:text-left'}>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-400">
          {config.eyebrow}
        </span>
        <p className="mt-1 text-sm font-semibold text-white">{config.headline}</p>
        <p className="mt-1 text-xs text-slate-400">{config.subtext}</p>
      </div>
      <a
        href={RAILWAY_AFFILIATE_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className={`shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 ${
          isSidebar ? 'w-full' : ''
        }`}
      >
        <span>{config.cta}</span>
        <span aria-hidden="true">↗</span>
      </a>
    </aside>
  );
}
