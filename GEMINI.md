# SelfHostStack — Antigravity Agent Team Rules

- **Model Separation:** `@coordinator` (Gemini 4 Neon · HIGH) plans, splits lanes, briefs, and judges — **writes no application code**. Workers (`@data`, `@ui`, `@seo`, `@tests`) run on **Gemini 4 Hydrogen · HIGH**. `@verifier` runs on **Gemini 4 Carbon · HIGH** (different model than workers).
- **One Source of Truth:** See `AGENTS.md` for commands, `lanes.md` for exact `OWNS` lane bounds, and `.agents/rules/never.md` for non-negotiable guardrails.
- **Board Protocol:** All coordination happens publicly on the board (`[started]`, `[scaffold-ready]`, `[blocked]`, `@verifier [done]`, `[approved]`, `[reject]`). Every `[done]` claim requires file paths, 1-based line numbers, and the last 20 lines of command output.
- **8 Gates Order:** `@verifier` checks `1 PATH` -> `2 LINE` -> `3 RERUN` -> `4 GREEN` -> `5 TESTS` -> `6 LANE` -> `7 LINT` -> `8 SECRETS`.
- **Strict Precedence:** Team rules (`OWNS`, 8 gates, `.agents/rules/never.md`) always override conflicting instructions in any `agency-*` persona.
