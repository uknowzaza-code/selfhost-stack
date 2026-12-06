export const AFFILIATE_TAG_PLACEHOLDER = 'AFFILIATE_TAG_PLACEHOLDER';

export const RAILWAY_AFFILIATE_URL = 'https://railway.com?referralCode=lRTzFs';

export const ADSENSE_CLIENT_ID =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || '';

export const ETHICALADS_PUBLISHER =
  process.env.NEXT_PUBLIC_ETHICALADS_PUBLISHER?.trim() || '';

export const SITE_NAME = 'SelfHost Stack';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') ||
  'https://selfhost-stack.vercel.app';

export interface RecommendedHost {
  id: string;
  name: string;
  tagline: string;
  startingPrice: string;
  specs: string;
  bestFor: string;
  badge: string;
  affiliateUrl: string;
}

export const RECOMMENDED_HOSTS: RecommendedHost[] = [
  {
    id: 'railway',
    name: 'Railway',
    tagline: 'Instant 1-click Docker & Git deploys ($20 free credit)',
    startingPrice: '$5/mo',
    specs: 'Usage-based · Auto SSL · 1-Click Templates',
    bestFor: 'Fastest 1-click self-hosted apps without Linux server ops',
    badge: 'Instant Deploy',
    affiliateUrl: RAILWAY_AFFILIATE_URL,
  },
  {
    id: 'digitalocean',
    name: 'DigitalOcean',
    tagline: 'Developer-friendly Droplets & 1-Click Docker apps',
    startingPrice: '$4/mo',
    specs: '1 vCPU · 512MB–1GB RAM · NVMe SSD',
    bestFor: 'Workflow automation, developer PaaS & quick Docker deploys',
    badge: 'Developer Favorite',
    affiliateUrl: `https://www.digitalocean.com/?refcode=${AFFILIATE_TAG_PLACEHOLDER}`,
  },
  {
    id: 'vultr',
    name: 'Vultr',
    tagline: 'High-frequency NVMe cloud compute in 32 global regions',
    startingPrice: '$5/mo',
    specs: '1 vCPU · 1GB RAM · High-Freq NVMe',
    bestFor: 'Low-latency analytics, monitoring stacks & regional apps',
    badge: 'Global Edge',
    affiliateUrl: `https://www.vultr.com/?ref=${AFFILIATE_TAG_PLACEHOLDER}`,
  },
  {
    id: 'hostinger-vps',
    name: 'Hostinger VPS',
    tagline: 'High-RAM KVM VPS with prebuilt self-hosted templates',
    startingPrice: '$4.99/mo',
    specs: '1 vCPU · 4GB RAM · 50GB NVMe',
    bestFor: 'Memory-heavy media servers, AI interfaces & knowledge bases',
    badge: 'Best RAM/Dollar',
    affiliateUrl: `https://www.hostinger.com/vps-hosting?ref=${AFFILIATE_TAG_PLACEHOLDER}`,
  },
  {
    id: 'cloudways',
    name: 'Cloudways',
    tagline: 'Managed cloud hosting on top of DigitalOcean, Vultr & AWS',
    startingPrice: '$11/mo',
    specs: 'Managed Stack · Automated Backups · SSL',
    bestFor: 'Teams wanting self-hosted control without server ops',
    badge: 'Managed Ops',
    affiliateUrl: `https://www.cloudways.com/en/?id=${AFFILIATE_TAG_PLACEHOLDER}`,
  },
];

export function getAffiliateTag(): string {
  const envTag = process.env.NEXT_PUBLIC_AFFILIATE_TAG?.trim();
  return envTag && envTag.length > 0 ? envTag : AFFILIATE_TAG_PLACEHOLDER;
}

export function resolveAffiliateUrl(url: string): string {
  const tag = getAffiliateTag();
  if (url.includes(AFFILIATE_TAG_PLACEHOLDER)) {
    return url.replaceAll(AFFILIATE_TAG_PLACEHOLDER, encodeURIComponent(tag));
  }
  try {
    const parsed = new URL(url);
    const hasReferralParam = ['referralCode', 'ref', 'refcode', 'id'].some((key) =>
      parsed.searchParams.has(key)
    );
    if (hasReferralParam) {
      return url;
    }
    if (tag !== AFFILIATE_TAG_PLACEHOLDER) {
      parsed.searchParams.set('ref', tag);
      return parsed.toString();
    }
    return url;
  } catch {
    return url;
  }
}

export function getHostLabelFromUrl(url: string): string {
  const lower = url.toLowerCase();
  if (lower.includes('railway')) return 'Railway';
  if (lower.includes('digitalocean')) return 'DigitalOcean';
  if (lower.includes('vultr')) return 'Vultr';
  if (lower.includes('hostinger')) return 'Hostinger VPS';
  if (lower.includes('cloudways')) return 'Cloudways';
  return 'Cloud VPS';
}
