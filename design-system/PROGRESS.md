# Design System Unification — Progress

Branch: `design-system-unification` (from main @ Dec 15 2026)
Mode: Operate (apps/dashboards/tools) + Read (website guides) — precision/restraint, known patterns preserved. Brand pinned by repo: Arab school desk, logo blue `#2b48d6`, highlighter yellow memory-only, green/red right/wrong only (docs/DESIGN.md). **Do not reinvent brand.**

## Baseline (verified before work)
- `python3 tools/check.py`: **0 errors**, 19 WARN ratchet (lazy print/share/word-image hex+radius counts, outline:none inventory in 13 files — documented sanctioned delegated rings).
- Pre-existing uncommitted edit in `.agents/product-marketing.md` (unrelated) — left untouched, not committed here.
- Impeccable context: docs/PRODUCT.md + docs/DESIGN.md located; CONTEXT_STALE noted (see final report).

## Phases
| Phase | Status | Owner |
|---|---|---|
| 1 Audit + Legacy Hunt | IN PROGRESS — 4 parallel sub-agents | Orchestrator merges → AUDIT.md |
| 1.5 Foundation Cleanup | pending | single owner (global files) |
| 2 Tokens | pending (repo already has tokens.css — verify/extend, don't duplicate) | Token Architect |
| 2v Contrast validation | pending | independent reviewer |
| 3+4 Components + States | pending | builders per group |
| 5 Whole-site refactor + legacy removal | pending | per slice |
| 6+7 Enforcement + Docs | pending | lint + docs owners |
| 8 Verification | pending | independent reviewers |

## Rules binding all work
- Repo law wins over generic prompt: tokens only `app/css/tokens.css`; edit `app/`+`website/` sources only, never `_site/`; plain HTML/CSS/JS, no framework/bundler/CDN/npm; reuse components (docs/AGENT-DESIGN.md); Arabic display only 3 sanctioned homes; build via `python3 tools/build.py`.
- Legacy policy: register in LEGACY.md, verify unused/replaceable by whole-repo search (incl. JS template literals/classList), then DELETE (no commenting out, no override layers), rewrite properly, migrate JS hooks to data-* before deleting selectors, small commits + build after each.
- Tokens frozen after Phase 2 approval; missing token → TOKEN_REQUESTS.md, never invent locally.
- Shared files (tokens.css, global CSS) edited by single owner only.

## Next exact step
Merge Phase 1 sub-agent reports into AUDIT.md + LEGACY.md, rank debt, then Phase 1.5.
