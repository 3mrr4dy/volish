# Round 2 — Completion & Hardening (coordination)

Branch: `design-system-round-2` from `main` @ `59a6e11` (Round 1 merged + pushed, verified ls-remote).
Owner: Lead Orchestrator (shared files: tokens.css, tools/check.py, build config, docs — single owner).

## Baseline (recorded 2026-12-15, pre-Round-2, HEAD 59a6e11)
- `python3 tools/build.py`: PASS — check 0 errors, 13 warn (outline inventory only), SEO pass.
- Contrast: worst text 4.72:1, worst focus 3.07:1 (matches Round 1).
- Fixtures: test_design_tokens PASS.
- CSS (app+website, working tree): 738,625 B / 38 files.
- Impeccable doctor: 4 route findings (product-schema-legacy, design-md-dead-path, design-md-sprawl, hook-not-installed) + 1 mention (design-md-coverage). Round 2 brief explicitly asks to fix all → route items authorized this turn. Plan: dead-paths edit → design-compact --write (brief = consent) → hooks on → PRODUCT.md schema migration from existing text only (no invented claims). Re-run doctor until clean (coverage addressed by compact map + normative summary sections in docs/design/* already; verify what doctor accepts).

## Task list (owner, status)
| # | Task (brief §) | Owner | Status |
|---|---|---|---|
| A | Level+Dialect picker merge (ONE component each); rescan behavioral duplicates | Executor A (after audit R2-A) | pending audit |
| B | Relocate .pd-*/.summary/.word-* to shared homes; rescan views; docs agree | Executor B | pending audit |
| C | 9 #id selectors → classes/data-*; JS hooks migrated first; gate rule | Orchestrator/executor | pending audit |
| D | Print hide-list single source; verify print/studio/share | Orchestrator | pending audit |
| E | Gate rules: font-size, font-family, box-shadow, IDs, !important, durations/easings; z-index exists + fix confetti wart (--z-rain token); bidirectional fixtures; warnings → sanctioned list | Orchestrator (single owner, tools/check.py) | pending |
| F | Off-scale literals decision per cluster; re-validate exceptions (final radius → --r-final token candidate; mastery transition; website reset subset: attempt base.css load with screenshot proof, else evidence-keep) | Orchestrator + audit R2-D | pending |
| G | Visual harness (MCP browser verified working + headless width matrix); BEFORE set; /impeccable doctor clean | Orchestrator | harness in progress |
| P4 | Documentation sync (DESIGN_SYSTEM, docs/DESIGN family, DECISIONS, CHANGELOG, style-guide, how-to-add + do-not-reintroduce) | Orchestrator | pending |
| P5 | Independent verification ×6 reviewer axes + fix loop | Reviewers V1–V6 | pending |

## Evidence
- Visual: design-system/VISUAL_REPORT.md (BEFORE/AFTER sets; gitignored capture dir tools/.visual-r2/ + committed key frames TBD)
- Audits: design-system/AUDIT.md Round2 section; LEGACY.md new rows.

## Next exact step
Phase 1 audits (R2-A..E) → merge → Phase 2 structural.
