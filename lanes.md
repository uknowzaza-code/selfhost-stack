# Lane Ownership (`lanes.md`)

| Lane | Owner | Agency Persona | Paths (`OWNS`) | Done Command |
| --- | --- | --- | --- | --- |
| `data` | `@data` | `agency-data-engineer` | `NICHE_PLAN.md`, `data/**`, `scripts/sync-data.mjs`, `scripts/validate-data.mjs`, `src/lib/schema.ts`, `src/lib/data.ts` | `npm run validate:data` |
| `ui` | `@ui` | `agency-frontend-developer` | `package.json`, `package-lock.json` (scaffold only), `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vercel.json`, `render.yaml`, `.gitignore`, `src/lib/monetization.ts`, `src/app/**`, `src/components/**`, `public/**` | `npm run typecheck`, `npm run lint`, `npm run build` |
| `seo` | `@seo` | `agency-seo-specialist` | `content/guides/**`, `.agents/skills/autopilot-growth/**`, `scripts/validate-content.mjs` | `npm run validate:content` |
| `tests` | `@tests` | `agency-test-automation-engineer` | `tests/**`, `vitest.config.ts` | `npm test` |
