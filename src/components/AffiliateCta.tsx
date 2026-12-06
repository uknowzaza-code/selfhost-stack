import { getHostLabelFromUrl, resolveAffiliateUrl } from '@/lib/monetization';

interface AffiliateCtaProps {
  url: string;
  label?: string;
  variant?: 'primary' | 'secondary' | 'compact';
  className?: string;
}

export function AffiliateCta({
  url,
  label,
  variant = 'primary',
  className = '',
}: AffiliateCtaProps) {
  const resolvedUrl = resolveAffiliateUrl(url);
  const hostName = getHostLabelFromUrl(url);
  const displayLabel = label ?? `Deploy on ${hostName}`;

  const variantClasses = {
    primary:
      'inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
    secondary:
      'inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
    compact:
      'inline-flex items-center justify-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
  }[variant];

  return (
    <a
      href={resolvedUrl}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={`${variantClasses} ${className}`}
    >
      <span>{displayLabel}</span>
      <span aria-hidden="true" className="text-xs">
        ↗
      </span>
    </a>
  );
}
