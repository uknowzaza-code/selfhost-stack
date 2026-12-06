import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, '..');
const DATA_FILE = resolve(ROOT_DIR, 'data', 'items.json');

export const GITHUB_SEARCH_URL =
  'https://api.github.com/search/repositories?q=topic:self-hosted+stars:>5000&sort=stars&order=desc&per_page=50';

export const AFFILIATE_TAG_PLACEHOLDER = 'AFFILIATE_TAG_PLACEHOLDER';

export const CATEGORIES = [
  'Workflow Automation',
  'AI & LLM Hosting',
  'Media & Photos',
  'Productivity & Knowledge',
  'Analytics & Monitoring',
  'Developer PaaS & Cloud',
];

const AFFILIATE_TEMPLATES = [
  `https://www.digitalocean.com/?refcode=${AFFILIATE_TAG_PLACEHOLDER}`,
  `https://www.vultr.com/?ref=${AFFILIATE_TAG_PLACEHOLDER}`,
  `https://www.cloudways.com/en/?id=${AFFILIATE_TAG_PLACEHOLDER}`,
  `https://www.hostinger.com/vps-hosting?ref=${AFFILIATE_TAG_PLACEHOLDER}`,
];

const EXACT_CATEGORY_OVERRIDES = new Map([
  ['n8n-io/n8n', 'Workflow Automation'],
  ['Significant-Gravitas/AutoGPT', 'Workflow Automation'],
  ['ToolJet/ToolJet', 'Workflow Automation'],
  ['appsmithorg/appsmith', 'Workflow Automation'],
  ['dgtlmoon/changedetection.io', 'Workflow Automation'],
  ['milind-soni/OpenMausBot', 'Workflow Automation'],

  ['open-webui/open-webui', 'AI & LLM Hosting'],
  ['unslothai/unsloth', 'AI & LLM Hosting'],
  ['pathwaycom/serviette', 'AI & LLM Hosting'],
  ['QuantumNous/new-api', 'AI & LLM Hosting'],
  ['HKUDS/nanobot', 'AI & LLM Hosting'],
  ['danny-avila/LibreChat', 'AI & LLM Hosting'],
  ['janhq/jan', 'AI & LLM Hosting'],
  ['agentscope-ai/CoPaw', 'AI & LLM Hosting'],
  ['khoj-ai/khoj', 'AI & LLM Hosting'],
  ['vxcontrol/pentagi', 'AI & LLM Hosting'],
  ['onyx-dot-app/onyx', 'AI & LLM Hosting'],
  ['qwibitai/nanoclaw', 'AI & LLM Hosting'],
  ['mlflow/mlflow', 'AI & LLM Hosting'],

  ['immich-app/immich', 'Media & Photos'],
  ['photoprism/photoprism', 'Media & Photos'],
  ['qier222/YesPlayMusic', 'Media & Photos'],
  ['ArchiveBox/ArchiveBox', 'Media & Photos'],

  ['Stirling-Tools/Stirling-PDF', 'Productivity & Knowledge'],
  ['usememos/memos', 'Productivity & Knowledge'],
  ['siyuan-note/siyuan', 'Productivity & Knowledge'],
  ['AmruthPillai/Reactive-Resume', 'Productivity & Knowledge'],
  ['TriliumNext/Trilium', 'Productivity & Knowledge'],
  ['Zackriya-Solutions/meeting-minutes', 'Productivity & Knowledge'],
  ['karakeep-app/karakeep', 'Productivity & Knowledge'],
  ['filebrowser/filebrowser', 'Productivity & Knowledge'],

  ['louislam/uptime-kuma', 'Analytics & Monitoring'],
  ['netdata/netdata', 'Analytics & Monitoring'],
  ['ClickHouse/ClickHouse', 'Analytics & Monitoring'],
  ['glanceapp/glance', 'Analytics & Monitoring'],
  ['langfuse/langfuse', 'Analytics & Monitoring'],
  ['gethomepage/homepage', 'Analytics & Monitoring'],
  ['SigNoz/signoz', 'Analytics & Monitoring'],
  ['plausible/analytics', 'Analytics & Monitoring'],

  ['coollabsio/coolify', 'Developer PaaS & Cloud'],
  ['go-gitea/gitea', 'Developer PaaS & Cloud'],
  ['appwrite/appwrite', 'Developer PaaS & Cloud'],
  ['gogs/gogs', 'Developer PaaS & Cloud'],
  ['Dokploy/dokploy', 'Developer PaaS & Cloud'],
  ['IceWhaleTech/CasaOS', 'Developer PaaS & Cloud'],
  ['dokku/dokku', 'Developer PaaS & Cloud'],
  ['community-scripts/ProxmoxVE', 'Developer PaaS & Cloud'],
  ['hwdsl2/setup-ipsec-vpn', 'Developer PaaS & Cloud'],
]);

const EXACT_TITLE_OVERRIDES = new Map([
  ['plausible/analytics', 'Plausible Analytics'],
  ['community-scripts/ProxmoxVE', 'Proxmox VE Helper-Scripts'],
  ['hwdsl2/setup-ipsec-vpn', 'IPsec VPN Server'],
  ['dgtlmoon/changedetection.io', 'changedetection.io'],
]);

const CATEGORY_RULES = [
  {
    category: 'Media & Photos',
    keywords: ['photo', 'photos', 'video', 'music', 'jellyfin', 'emby', 'plex', 'gallery', 'media'],
  },
  {
    category: 'Workflow Automation',
    keywords: ['workflow', 'automation', 'ipaas', 'low-code', 'no-code', 'internal-tool', 'change-detection'],
  },
  {
    category: 'Analytics & Monitoring',
    keywords: ['analytics', 'monitoring', 'uptime', 'observability', 'apm', 'tracing', 'metrics', 'telemetry', 'dashboard'],
  },
  {
    category: 'Productivity & Knowledge',
    keywords: ['note', 'notes', 'knowledge', 'markdown', 'pdf', 'bookmark', 'resume', 'file-manager', 'meeting'],
  },
  {
    category: 'Developer PaaS & Cloud',
    keywords: ['paas', 'heroku', 'vercel', 'netlify', 'git-server', 'proxmox', 'vpn', 'backend-as-a-service', 'deployment'],
  },
  {
    category: 'AI & LLM Hosting',
    keywords: ['llm', 'ollama', 'ai', 'rag', 'chatgpt', 'agent', 'gpt', 'claude', 'model'],
  },
];

const CATEGORY_HINTS = {
  'Workflow Automation': {
    pro: 'Eliminates recurring per-task SaaS automation fees when self-hosted on a fixed-cost VPS',
    con: 'Webhook triggers and cron workers require a persistent container runtime and reverse proxy SSL setup',
  },
  'AI & LLM Hosting': {
    pro: 'Keeps prompts, embeddings, and proprietary documents on infrastructure you control',
    con: 'Local model inference demands high RAM or GPU VRAM unless routed to external model APIs',
  },
  'Media & Photos': {
    pro: 'Replaces recurring cloud storage subscriptions with full-resolution self-hosted media ownership',
    con: 'Requires fast NVMe or attached object storage and scheduled backups for irreplaceable user media',
  },
  'Productivity & Knowledge': {
    pro: 'Gives individuals and teams private, portable workspace data without vendor lock-in',
    con: 'Collaborative multi-user sync, SSO, and mobile offline access require careful server maintenance',
  },
  'Analytics & Monitoring': {
    pro: 'Provides real-time operational visibility without per-seat or per-event SaaS billing spikes',
    con: 'High-cardinality logs, metrics, and clickstream retention can consume significant disk I/O over time',
  },
  'Developer PaaS & Cloud': {
    pro: 'Delivers a repeatable Git-to-production deployment workflow on commodity VPS or bare-metal servers',
    con: 'Initial firewall hardening, TLS certificates, and host OS security patching remain your responsibility',
  },
};

function isMetaOrAwesomeRepo(repo) {
  const name = (repo.name || '').toLowerCase();
  const fullName = (repo.full_name || '').toLowerCase();
  const topics = Array.isArray(repo.topics)
    ? repo.topics.map((topic) => String(topic).toLowerCase())
    : [];

  return (
    name.includes('awesome') ||
    fullName.includes('awesome-selfhosted') ||
    topics.includes('awesome') ||
    topics.includes('awesome-list')
  );
}

function slugifyId(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function resolveId(repo, usedIds) {
  let candidate = slugifyId(repo.name);
  if (repo.full_name === 'plausible/analytics') {
    candidate = 'plausible-analytics';
  }
  if (!usedIds.has(candidate)) {
    usedIds.add(candidate);
    return candidate;
  }
  const fallback = slugifyId(repo.full_name);
  usedIds.add(fallback);
  return fallback;
}

function classifyRepo(repo) {
  if (EXACT_CATEGORY_OVERRIDES.has(repo.full_name)) {
    return EXACT_CATEGORY_OVERRIDES.get(repo.full_name);
  }

  const haystack = [
    repo.name || '',
    repo.description || '',
    ...(Array.isArray(repo.topics) ? repo.topics : []),
  ]
    .join(' ')
    .toLowerCase();

  for (const rule of CATEGORY_RULES) {
    if (rule.keywords.some((kw) => haystack.includes(kw))) {
      return rule.category;
    }
  }

  return 'Developer PaaS & Cloud';
}

function cleanText(text) {
  return String(text || '')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatStars(count) {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  return String(count);
}

function buildSummary(repo, category) {
  const rawDescription = cleanText(repo.description);
  const description = rawDescription.endsWith('.') ? rawDescription : `${rawDescription}.`;
  const language = repo.language ? `${repo.language}-based` : 'open-source';
  const stars = formatStars(Number(repo.stargazers_count) || 0);
  const topics = Array.isArray(repo.topics)
    ? repo.topics.filter((t) => t !== 'self-hosted' && t !== 'selfhosted').slice(0, 4)
    : [];
  const topicPhrase = topics.length > 0 ? ` Key focus areas include ${topics.join(', ')}.` : '';

  return `${description} Built as a ${language} ${category} solution with ${stars}+ GitHub stars (${repo.full_name}).${topicPhrase}`;
}

function buildPros(repo, category) {
  const stars = Number(repo.stargazers_count || 0).toLocaleString('en-US');
  const language = repo.language || 'Cross-platform container';
  const license = repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION'
    ? repo.license.spdx_id
    : 'Open-source';
  const topics = Array.isArray(repo.topics)
    ? repo.topics.filter((t) => !['self-hosted', 'selfhosted', 'hacktoberfest'].includes(t)).slice(0, 3)
    : [];

  const pros = [
    `Strong community adoption with ${stars}+ GitHub stars and active maintenance on ${repo.full_name}`,
    `${language} codebase (${license} license) ready for reproducible self-hosted deployment`,
    CATEGORY_HINTS[category].pro,
  ];

  if (topics.length > 0) {
    pros.push(`Supports ecosystem workflows covering ${topics.join(', ')}`);
  }

  return pros;
}

function buildCons(repo, category) {
  const licenseId = repo.license?.spdx_id || '';
  const cons = [
    CATEGORY_HINTS[category].con,
    'Requires manual container upgrades, monitoring, and off-site database/volume backup automation',
  ];

  if (licenseId.includes('AGPL') || licenseId === 'NOASSERTION') {
    cons.push(
      `Licensing terms (${licenseId === 'NOASSERTION' ? 'custom/fair-code' : licenseId}) should be reviewed before commercial redistribution`
    );
  }

  return cons;
}

function buildRecord(repo, index, usedIds) {
  const category = classifyRepo(repo);
  const title = EXACT_TITLE_OVERRIDES.get(repo.full_name) || repo.name;
  const affiliateUrl = AFFILIATE_TEMPLATES[index % AFFILIATE_TEMPLATES.length];
  const pushedAt = new Date(repo.pushed_at);
  const lastUpdated = Number.isNaN(pushedAt.getTime())
    ? new Date().toISOString()
    : pushedAt.toISOString();

  return {
    id: resolveId(repo, usedIds),
    title,
    category,
    summary: buildSummary(repo, category),
    pros: buildPros(repo, category),
    cons: buildCons(repo, category),
    source_url: repo.html_url,
    affiliate_url: affiliateUrl,
    last_updated: lastUpdated,
  };
}

function loadExistingItems() {
  if (!existsSync(DATA_FILE)) {
    return [];
  }
  const raw = readFileSync(DATA_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error('Existing data/items.json must contain a JSON array');
  }
  return parsed;
}

export async function syncData() {
  const response = await fetch(GITHUB_SEARCH_URL, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'SelfHostStack-Sync/1.0',
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`GitHub API request failed (${response.status}): ${body.slice(0, 300)}`);
  }

  const payload = await response.json();
  if (!Array.isArray(payload.items)) {
    throw new Error('GitHub API response did not include an items array');
  }

  const filtered = payload.items.filter((repo) => !isMetaOrAwesomeRepo(repo));
  const usedIds = new Set();
  const incoming = filtered.map((repo, index) => buildRecord(repo, index, usedIds));

  const existing = loadExistingItems();
  const mergedById = new Map();

  for (const item of existing) {
    if (item && typeof item.id === 'string' && item.id.length > 0) {
      mergedById.set(item.id, item);
    }
  }

  let addedCount = 0;
  let updatedCount = 0;

  for (const item of incoming) {
    if (mergedById.has(item.id)) {
      updatedCount += 1;
    } else {
      addedCount += 1;
    }
    mergedById.set(item.id, item);
  }

  const finalItems = Array.from(mergedById.values());
  mkdirSync(dirname(DATA_FILE), { recursive: true });
  writeFileSync(DATA_FILE, `${JSON.stringify(finalItems, null, 2)}\n`, 'utf8');

  const categoryCounts = Object.fromEntries(CATEGORIES.map((c) => [c, 0]));
  for (const item of finalItems) {
    categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
  }

  console.log(
    `Synced ${finalItems.length} items (${addedCount} added, ${updatedCount} updated; filtered ${payload.items.length - filtered.length} meta/awesome repos).`
  );
  for (const [category, count] of Object.entries(categoryCounts)) {
    console.log(`  - ${category}: ${count}`);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === __filename) {
  syncData().catch((error) => {
    console.error(`Sync failed: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  });
}
