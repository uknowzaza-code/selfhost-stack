import type { DirectoryItem } from '@/lib/schema';

export interface CategoryStyle {
  badgeClass: string;
  iconClass: string;
  borderHoverClass: string;
}

const DEFAULT_CATEGORY_STYLE: CategoryStyle = {
  badgeClass: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  iconClass: 'from-emerald-500/25 to-teal-500/10 border-emerald-500/30 text-emerald-300',
  borderHoverClass: 'hover:border-emerald-500/45',
};

export const CATEGORY_STYLES: Record<string, CategoryStyle> = {
  'Workflow Automation': {
    badgeClass: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    iconClass: 'from-emerald-500/25 to-teal-500/10 border-emerald-500/30 text-emerald-300',
    borderHoverClass: 'hover:border-emerald-500/45',
  },
  'AI & LLM Hosting': {
    badgeClass: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
    iconClass: 'from-violet-500/25 to-fuchsia-500/10 border-violet-500/30 text-violet-300',
    borderHoverClass: 'hover:border-violet-500/45',
  },
  'Media & Photos': {
    badgeClass: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    iconClass: 'from-amber-500/25 to-orange-500/10 border-amber-500/30 text-amber-300',
    borderHoverClass: 'hover:border-amber-500/45',
  },
  'Productivity & Knowledge': {
    badgeClass: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
    iconClass: 'from-sky-500/25 to-blue-500/10 border-sky-500/30 text-sky-300',
    borderHoverClass: 'hover:border-sky-500/45',
  },
  'Analytics & Monitoring': {
    badgeClass: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    iconClass: 'from-cyan-500/25 to-teal-500/10 border-cyan-500/30 text-cyan-300',
    borderHoverClass: 'hover:border-cyan-500/45',
  },
  'Developer PaaS & Cloud': {
    badgeClass: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
    iconClass: 'from-indigo-500/25 to-blue-500/10 border-indigo-500/30 text-indigo-300',
    borderHoverClass: 'hover:border-indigo-500/45',
  },
};

export const REPLACES_MAP: Record<string, string> = {
  n8n: 'Zapier & Make',
  autogpt: 'AI Agent SaaS',
  tooljet: 'Retool',
  appsmith: 'Retool',
  'changedetection-io': 'Visualping',
  'open-webui': 'ChatGPT Plus',
  librechat: 'ChatGPT Team',
  jan: 'ChatGPT Desktop',
  khoj: 'Perplexity',
  onyx: 'Glean',
  immich: 'Google Photos',
  photoprism: 'iCloud Photos',
  archivebox: 'Pocket',
  'stirling-pdf': 'Adobe Acrobat',
  memos: 'Apple Notes',
  siyuan: 'Notion',
  'reactive-resume': 'Canva Resume',
  trilium: 'Evernote',
  filebrowser: 'Dropbox',
  karakeep: 'Raindrop.io',
  'uptime-kuma': 'Pingdom & BetterStack',
  netdata: 'Datadog',
  clickhouse: 'Snowflake',
  glance: 'Feedly',
  langfuse: 'LangSmith',
  homepage: 'Start.me',
  signoz: 'Datadog',
  'plausible-analytics': 'Google Analytics',
  coolify: 'Vercel & Heroku',
  gitea: 'GitHub Enterprise',
  appwrite: 'Firebase',
  gogs: 'GitHub',
  dokploy: 'Vercel & Render',
  casaos: 'Synology DSM',
  dokku: 'Heroku',
};

export function getCategoryStyle(category: string): CategoryStyle {
  return CATEGORY_STYLES[category] ?? DEFAULT_CATEGORY_STYLE;
}

export function getReplacesLabel(id: string): string | undefined {
  return REPLACES_MAP[id];
}

export function getMonogram(title: string): string {
  const words = title
    .replace(/[^a-zA-Z0-9\s-]/g, ' ')
    .split(/[\s-]+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return (words[0] ?? 'SH').slice(0, 2).toUpperCase();
}

export function extractStarsBadge(item: DirectoryItem): string | undefined {
  const haystack = `${item.summary} ${item.pros.join(' ')}`;
  const match = haystack.match(/(\d+(?:\.\d+)?k|\d{1,3}(?:,\d{3})+)\s*(?:GitHub\s*)?stars/i);
  if (!match) return undefined;
  return `${match[1]} ★`;
}
