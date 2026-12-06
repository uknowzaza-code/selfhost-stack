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

  return (
    <aside
      data-ad-slot={slot}
      aria-label={config.label}
      className={`w-full rounded-xl border border-dashed border-slate-700/80 bg-slate-900/50 px-4 py-3 flex flex-col items-center justify-center text-center ${config.minHeightClass} ${className}`}
    >
      <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
        Sponsored Placement · {config.dimensions}
      </span>
      <p className="mt-1 text-xs text-slate-500">
        Reserved ad container ({slot}) — zero layout shift
      </p>
    </aside>
  );
}
