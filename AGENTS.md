# AGENTS.md — SelfHostStack

## Commands
- `npm run validate:data` -> `node scripts/validate-data.mjs`
- `npm run validate:content` -> `node scripts/validate-content.mjs`
- `npm run sync:data` -> `node scripts/sync-data.mjs`
- `npm test` -> `vitest run`
- `npm run typecheck` -> `tsc --noEmit`
- `npm run lint` -> `eslint . --max-warnings=0`
- `npm run build` -> `next build` (static export to `out/`)

## Lane Owners (Non-Overlapping)
- `@data` (`agency-data-engineer`): `NICHE_PLAN.md`, `data/**`, `scripts/sync-data.mjs`, `scripts/validate-data.mjs`, `src/lib/schema.ts`, `src/lib/data.ts`
- `@ui` (`agency-frontend-developer`): `package.json`, `package-lock.json` (one-time scaffold only), `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vercel.json`, `render.yaml`, `.gitignore`, `src/lib/monetization.ts`, `src/app/**`, `src/components/**`, `public/**`
- `@seo` (`agency-seo-specialist`): `content/guides/**`, `.agents/skills/autopilot-growth/**`, `scripts/validate-content.mjs`
- `@tests` (`agency-test-automation-engineer`): `tests/**`, `vitest.config.ts`
- `@verifier` (`agency-reality-checker`): read-only verification + 8 gates across all lanes.

## Shared Contracts
- `data/items.json` strict item keys: `id`, `title`, `category`, `summary`, `pros` (`string[]`), `cons` (`string[]`), `source_url`, `affiliate_url`, `last_updated` (ISO).
- Every `affiliate_url` and monetization CTA must use `AFFILIATE_TAG_PLACEHOLDER`.
- Ad slots must render `<AdSlot />` with `data-ad-slot`.
- Next.js 15 App Router with `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`. Dynamic route params use `await params`.

## NEVER
See `.agents/rules/never.md`. Never push, deploy, merge, tag, install packages after initial scaffold, edit lockfiles, touch `.env`/`secrets/`/`migrations/`, delete/weaken tests, or edit outside your lane.
