# Niche Research & Monetization Plan — SelfHostStack

## Executive Summary

**Selected Winning Niche:** **Self-Hosted Open-Source SaaS Alternatives** (`28.5 / 30`)  
**Brand / Site:** **SelfHostStack**  
**Primary Verified Data Source:** Live GitHub Search API  
`https://api.github.com/search/repositories?q=topic:self-hosted+stars:>5000&sort=stars&order=desc&per_page=50`

SelfHostStack targets developers, DevOps engineers, homelab builders, and privacy-conscious teams searching for self-hosted alternatives to expensive SaaS subscriptions (Zapier, ChatGPT Plus/Team, Google Photos, Notion, Datadog/Google Analytics, Heroku/Vercel). Every directory page pairs real, verified open-source project metadata with high-converting VPS/cloud hosting affiliate CTAs and display ad slots (`AdSlot` positions across leaderboard, in-content, sidebar, and footer).

---

## Scoring Rubric (30 Points Total)

Each candidate niche was scored across 6 weighted dimensions (0–5 scale per criterion, total out of 30):

| Criterion | Max Score | Evaluation Focus |
| --- | --- | --- |
| **1. Affiliate Payout & Recurring Commission** | 5.0 | CPA/recurring revenue per conversion (VPS, cloud, API credits, SaaS tools) |
| **2. Display Ad RPM Potential** | 5.0 | Advertiser competition (B2B SaaS, cloud infrastructure, developer tools) |
| **3. Long-Tail Search Intent & pSEO Scale** | 5.0 | Natural programmatic pages (`/tools/<id>`, `/best/<category>`, `/guides/<slug>`) |
| **4. Live Public Data Availability** | 5.0 | Free, unauthenticated, reliable API/feed for automated syncing |
| **5. Evergreen & Content Velocity** | 5.0 | Ongoing releases, rising stars, and natural weekly guide expansion |
| **6. Competition & Differentiation Moat** | 5.0 | Ability to outperform raw GitHub lists via pros/cons, comparisons, and hosting guides |

---

## Scored Candidate Niches (5 Niches Evaluated)

| Rank | Niche | Affiliate / CPA | Ad RPM | pSEO Scale | Live API Data | Evergreen Velocity | Moat / Diff. | Total Score | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **1** | **Self-Hosted Open-Source SaaS Alternatives** | 5.0 | 4.5 | 5.0 | 5.0 | 4.5 | 4.5 | **28.5 / 30** | **Winner** |
| **2** | **AI Models & LLM API Directory** | 4.0 | 4.5 | 4.5 | 4.5 | 4.5 | 4.0 | **26.0 / 30** | Runner-Up |
| **3** | **MCP Servers Directory** | 3.5 | 4.0 | 4.5 | 4.5 | 4.5 | 3.5 | **24.5 / 30** | Contender |
| **4** | **PC Gaming Deals Tracker** | 4.0 | 3.0 | 4.5 | 4.0 | 4.5 | 4.5 | **24.5 / 30** | Contender |
| **5** | **DeFi Yield Tracker** | 4.5 | 4.5 | 3.5 | 4.0 | 4.0 | 4.0 | **24.5 / 30** | Contender |

### Detailed Niche Breakdown

1. **Self-Hosted Open-Source SaaS Alternatives — `28.5 / 30` [Winner]**
   - **Why it wins:** Users researching `"self-hosted alternative to <SaaS>"` or `"best self-hosted <category>"` have immediate infrastructure purchase intent—they need a VPS or managed cloud server to deploy Docker containers.
   - **Data Quality:** GitHub's `topic:self-hosted` repository index with `stars:>5000` delivers high-signal, actively maintained projects with rich descriptions, topics, and live `pushed_at` timestamps.
   - **pSEO Surface:** Automatically generates individual tool pages (`/tools/<id>`), category roundup pages (`/best/<category>`), and long-tail comparison guides (`/guides/<slug>`).

2. **AI Models & LLM API Directory — `26.0 / 30`**
   - Strong developer interest and high B2B RPM, but extreme volatility in model pricing/benchmarks and weaker single-click affiliate conversion compared to recurring VPS hosting.

3. **MCP Servers Directory — `24.5 / 30`**
   - Rapidly growing ecosystem, though monetization relies mainly on general developer tool sponsorships rather than direct high-CPA infrastructure referrals.

4. **PC Gaming Deals Tracker — `24.5 / 30`**
   - High traffic volume, but thin affiliate margins (2–5% on digital keys/hardware) and lower display ad RPM compared to B2B cloud/DevOps audiences.

5. **DeFi Yield Tracker — `24.5 / 30`**
   - High theoretical CPA on exchanges/wallets, but heavy compliance/trust hurdles, YMYL scrutiny, and cyclical market-dependent traffic.

---

## Affiliate & Display Ad RPM Rationale

### High-Intent Cloud & VPS Affiliate Programs

Self-hosting users convert directly on infrastructure offers positioned alongside deployment pros/cons and system requirements:

- **DigitalOcean** (`https://www.digitalocean.com/?refcode=AFFILIATE_TAG_PLACEHOLDER`) — $200 user credit offer drives high developer trial conversions; up to $200 CPA / recurring credit structure.
- **Vultr** (`https://www.vultr.com/?ref=AFFILIATE_TAG_PLACEHOLDER`) — Broad global VPS footprints and GPU instances ideal for self-hosted AI & media stacks.
- **Cloudways** (`https://www.cloudways.com/en/?id=AFFILIATE_TAG_PLACEHOLDER`) — High-ticket managed cloud payouts ($50–$125 CPA or recurring hybrid tiers) for teams wanting zero-ops management.
- **Hostinger VPS** (`https://www.hostinger.com/vps-hosting?ref=AFFILIATE_TAG_PLACEHOLDER`) — Budget-friendly KVM VPS plans with strong conversion rates for homelab beginners and one-click Docker templates.

All affiliate links strictly embed `AFFILIATE_TAG_PLACEHOLDER` in `data/items.json` and guides, resolved cleanly at runtime/build time via `resolveAffiliateUrl` so tracking tags can be swapped in one place without touching data files.

### Display Ad RPM Rationale

- **Target Audience:** Software engineers, DevOps leads, CTOs, and technical founders in Tier-1 geographies (US, UK, DE, CA, AU).
- **Expected RPM:** B2B cloud, observability, security, and developer SaaS advertisers routinely bid `$15–$35+ RPM` on technical comparison and tool pages (via Carbon Ads, EthicalAds, Mediavine/Raptive, or AdSense).
- **Layout Strategy:** Non-intrusive, CLS-safe reserved `<AdSlot />` placements (`leaderboard`, `in-content`, `sidebar`, `footer`) that maintain fast Core Web Vitals on a static Next.js export.

---

## Verified Live Data Pipeline Architecture

- **Endpoint:** `https://api.github.com/search/repositories?q=topic:self-hosted+stars:>5000&sort=stars&order=desc&per_page=50`
- **Ingestion Script:** [`scripts/sync-data.mjs`](file:///C:/Users/uknow/.gemini/antigravity/scratch/selfhost-stack/scripts/sync-data.mjs) (pure Node.js ESM, native `fetch`, zero external dependencies).
- **Noise Filtering:** Excludes meta/curated list repositories (such as `awesome-selfhosted`, any repo with `awesome` in its name, or tagged with `awesome-list`).
- **Taxonomy (6 Categories):**
  1. `Workflow Automation`
  2. `AI & LLM Hosting`
  3. `Media & Photos`
  4. `Productivity & Knowledge`
  5. `Analytics & Monitoring`
  6. `Developer PaaS & Cloud`
- **Idempotency & Validation:** Existing entries in `data/items.json` are merged by `id` without duplication and validated by [`scripts/validate-data.mjs`](file:///C:/Users/uknow/.gemini/antigravity/scratch/selfhost-stack/scripts/validate-data.mjs) and Zod schemas in [`src/lib/schema.ts`](file:///C:/Users/uknow/.gemini/antigravity/scratch/selfhost-stack/src/lib/schema.ts).
