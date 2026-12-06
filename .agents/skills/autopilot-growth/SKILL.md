---
name: autopilot-growth
description: Weekly automated data sync, SEO comparison guide generation, validation, and static build verification workflow for SelfHostStack.
---

# SelfHostStack Autopilot Growth Workflow

Run this skill weekly (or via the scheduled `/automation` job) to keep the SelfHostStack self-hosted SaaS alternatives directory fresh, expand organic search coverage with high-intent comparison guides, and verify every build gate passes with zero errors or warnings.

## Prerequisites & Guardrails

- **Workspace**: `C:\Users\uknow\.gemini\antigravity\scratch\selfhost-stack`
- **Data Contract**: Every tool in `data/items.json` must retain the strict 9-field schema (`id`, `title`, `category`, `summary`, `pros`, `cons`, `source_url`, `affiliate_url`, `last_updated`), and every `affiliate_url` must contain `AFFILIATE_TAG_PLACEHOLDER`.
- **Cannibalization Check**: Before writing a new guide, inspect existing files in `content/guides/` to ensure the new target keyword, `slug`, `title`, and H1 do not duplicate or cannibalize an existing guide.
- **Failure Handling**: If any command exits non-zero, append a timestamped diagnostic entry (command, exit code, stderr/stdout tail) to `automation-errors.log` in the project root and stop before publishing broken output.

## Step-by-Step Execution

### Step 1: Fetch Fresh GitHub Repository Data

Run the data sync script to query the GitHub Search API:

- **Endpoint**: `https://api.github.com/search/repositories?q=topic:self-hosted+stars:>5000&sort=stars&order=desc&per_page=50`
- **Command**:
  ```powershell
  node scripts/sync-data.mjs
  ```

### Step 2: Merge Records Without Duplicating IDs & Validate Data

`scripts/sync-data.mjs` merges newly discovered repositories into `data/items.json` idempotently, preserving existing curated records without duplicating any existing `id` while refreshing metadata (`last_updated`, URLs, and category assignments).

Verify data integrity immediately after syncing:

```powershell
npm run validate:data
```

Confirm `data/items.json` passes all schema checks (unique IDs, >= 20 items, valid `https://` URLs, non-empty `pros`/`cons`, ISO `last_updated`, and `AFFILIATE_TAG_PLACEHOLDER` in every `affiliate_url`).

### Step 3: Publish 1–2 New Long-Tail SEO Comparison Guides

Inspect `data/items.json` and existing guides in `content/guides/` to identify uncovered commercial-investigation queries (e.g., `"self-hosted <use-case> comparison"`, `"open-source <tool> alternatives"`). Write **1–2 new Markdown guides per week** into `content/guides/<slug>.md`.

Each guide MUST include:

1. **Valid YAML Frontmatter** with all required fields:
   - `title`: Compelling SEO title (50–65 characters) matching search intent without cannibalizing existing guides.
   - `slug`: URL slug matching the filename (`<slug>`).
   - `description`: Concise meta description (140–160 characters) with primary keyword and value proposition.
   - `category`: Exact category name from `data/items.json` (e.g., `Workflow Automation`, `AI & LLM Hosting`, `Media & Photos`, `Productivity & Knowledge`, `Analytics & Monitoring`, `Developer PaaS & Cloud`).
   - `publishedAt`: ISO date (`YYYY-MM-DD`).
   - `updatedAt`: ISO date (`YYYY-MM-DD`).
   - `featuredToolIds`: YAML array of real `id` strings verified to exist in `data/items.json`.
2. **Structured Comparison Content**:
   - Clear H1 + intent-matched introduction mentioning the compared tools.
   - Markdown comparison table summarizing deployment model, key strengths, license/hosting fit, and target use case.
   - Dedicated sections with balanced **Pros** and **Cons** for each featured tool.
   - FAQ section targeting People Also Ask queries.
3. **Internal Links**:
   - Link to every featured tool page using `/tools/<id>` (matching real IDs in `data/items.json`).
   - Link to the relevant category hub using `/best/<category-slug>` (lowercase hyphenated slug, e.g., `/best/workflow-automation`, `/best/ai-llm-hosting`, `/best/media-photos`).
4. **Affiliate CTA Links**:
   - Include cloud/VPS deployment CTA links containing `AFFILIATE_TAG_PLACEHOLDER` (e.g., `https://www.digitalocean.com/?refcode=AFFILIATE_TAG_PLACEHOLDER`, `https://www.vultr.com/?ref=AFFILIATE_TAG_PLACEHOLDER`, `https://www.hostinger.com/vps-hosting?ref=AFFILIATE_TAG_PLACEHOLDER`).

### Step 4: Validate Content, Run Tests, and Verify Static Build

Run the full verification suite in order and confirm zero errors and zero warnings:

```powershell
npm run validate:content
npm test
npm run build
```

All three commands must exit `0`:
- `npm run validate:content` verifies `SKILL.md`, all `content/guides/*.md` frontmatter, internal `/tools/<id>` and `/best/<category-slug>` links, `AFFILIATE_TAG_PLACEHOLDER` presence, and `featuredToolIds` against `data/items.json`.
- `npm test` runs the Vitest suite with zero skipped or failing tests.
- `npm run build` generates the static export in `out/`.

### Step 5: Failure Logging to `automation-errors.log`

If any command in Steps 1–4 fails (non-zero exit code or warnings in strict mode), log the failure to `automation-errors.log` in the workspace root using PowerShell:

```powershell
$timestamp = (Get-Date).ToUniversalTime().ToString("o")
Add-Content -Path "automation-errors.log" -Value "[$timestamp] FAILED step: <step-name> | exit=$LASTEXITCODE | details: <error-summary>"
```

Do not skip validation gates or suppress errors; fix the underlying schema, link, or build issue and re-run Step 4 until green.

## Weekly `/automation` Cron Prompt

Use the following configuration when scheduling this workflow via `/automation`:

- **Schedule**: Every Monday at 07:00 (`CRON_TZ=Asia/Bangkok`) — cron expression: `0 7 * * 1`
- **Workspace**: `C:\Users\uknow\.gemini\antigravity\scratch\selfhost-stack`
- **Prompt**:

```text
Run the autopilot-growth skill at .agents/skills/autopilot-growth/SKILL.md in workspace C:\Users\uknow\.gemini\antigravity\scratch\selfhost-stack:
1. Run `node scripts/sync-data.mjs` to fetch fresh repositories from https://api.github.com/search/repositories?q=topic:self-hosted+stars:>5000&sort=stars&order=desc&per_page=50 and merge new entries into data/items.json without duplicating existing IDs.
2. Run `npm run validate:data`.
3. Inspect data/items.json and existing files in content/guides/ to avoid keyword cannibalization, then write 1-2 new long-tail SEO comparison guides into content/guides/<slug>.md with full YAML frontmatter (title, slug, description, category, publishedAt, updatedAt, featuredToolIds), comparison tables, pros/cons, internal links (/tools/<id> and /best/<category-slug>), and affiliate CTA links containing AFFILIATE_TAG_PLACEHOLDER.
4. Run `npm run validate:content`, `npm test`, and `npm run build` and verify all exit 0 with zero errors or warnings.
5. On any failure, append a timestamped entry to automation-errors.log with the failing command, exit code, and error summary, and report the failure clearly.
```
