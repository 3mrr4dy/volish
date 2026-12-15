# Audit — Design System Unification (Phase 1, merged from sub-agents A–D)

Date 2026-12-15 · Branch `design-system-unification` · Method: executed scans (python/grep), no edits. Full evidence in sub-agent reports (sessions ses_d85469e4effejmkpR3uazmPbCb / …6cffe0Z1dc6D4hNhWan / …6cffdE52INAiFhc4qgx / …6bffeYRiKT8Lf6QrgnU).

## Verdict
Gated core is exemplary. Debt lives (1) in the convention-only channels check.py does not gate, (2) in the deliberately warn-only lazy files, and (3) in duplicated inline copies the gate only half-checks. No orphans, no duplicate loads, no commented-out code, no float/table layout, no `transition: all`.

## Inventories (before)
| Category | Before | Notes |
|---|---|---|
| Unique hex strings (app+website css/html scope) | 175 (172 normalized) | 145 live in tokens.css as single definitions (215 tokens, 357 defs incl. themes) |
| Hardcoded hex in enforced surfaces | **0** | app-core+website gate-enforced; `#000` mask exception only |
| Lazy hex ratchet | print 9, word-image 23, share 1 (+ radius 2/6/1) | documented baselines, check matches exactly |
| Unused tokens | **1** (`--studio-chip-bg` tokens.css:275) | of 215 unique |
| font-family raw stacks | **0 / 188** | 100% var(--font-*) |
| font-size raw (no var) | 55 decls / 36 values | print 24, about mini-mock 12, boot 5, hero clamps 4 — mostly documented exceptions |
| line-height raw equal to a --lh-* token | **259 decls** (1.5×102, 1.4×64, 1.3×66, 1.6×27) | largest leak; 516 raw total, 81 are sanctioned 1.45/1.55 |
| spacing raw px equal to --s-* token | gap 173 occ, padding 104, margin 54, inset 30 | ×zero-change migrations available |
| width/height raw | 613 decls no-var | geometry ad-hoc; exact-any-token 266 (44px→--tap ×25) |
| letter-spacing raw | 164 (tiers .01em×28, .005em×26) | no track tokens exist |
| box-shadow composites bespoke | 36 decls / 30 values | inset-ring pattern ×9 unnamed |
| motion raw durations (non-mechanism) | 34 decls | boot sheet partly un-tokenised; 6 exact-token (320ms→--slow etc.) |
| z-index literals | **0 / 55** | 1 allowlisted wart (confetti +10) |
| breakpoints non-canonical | **0 / 228** | +1 height exception 540px |
| !important | 49 lines / 54 occ | 44 sanctioned (reduced-motion/print/forced); 3 actionable (L1–L3 in LEGACY) |
| Components duplicated | btn systems ×6 dialects, selected-treatments ×4, toggle-groups ×6, card recipe ~10 copies, level picker ×2 | Audit C D1–D12 |
| Dead CSS (strong) | 7 classes + 2 keyframes | .lang-switch .word-reset .word-tags .muted .feedback.is-note .ai-in .votube-tile-xs; keyframes boot-rise, count-pop |
| Contrast gated | worst text 5.00:1, focus 3.07:1 (check.py, PASS) | 16 accent blocks pass today (min 4.61) but **ungated** |

## Design debt ranked
**High:** (1) word-image studio triple palette CSS+rgb+JS canvas (`#0f5fc8` nowhere in tokens); (2) 404/offline quadruple inline palettes, gate checks 2 of 4 blocks/file; (3) accent contrast unenforced; (4) exact-token raw literals 259 lh + ~361 spacing — new literals can enter silently (no gate).
**Medium:** missing disabled (icon-btn used disabled!)/hover-guard states (C P1–P2); toast-action shadow button system; selected-treatment divergence (.region-chip/.remind-week accent fill, text-pill); shared components in view files (.pd-*, .summary, word page, paths→today); level-picker ×2; no shared form-error; home drift (lookup in forms.css, reminder in ai-bits.css); home.css width/height transitions ×3; website reset copy drift; mask-image missing standard prop ×2.
**Low:** card-recipe copies; badge/pill/count naming (navPill→.count trap); print hide-list ×3; dead declarations under system floor; focus-ring re-declarations ×12; footer/tap-work exception doc gaps; ghost doc `.word-manage-btn`; studio font faces eager (unicode-range mitigates).

Accessibility: ARIA sample clean (0 unnamed buttons/imgs); focus delegation verified 20/20 outline sites except heading-focus pattern drift; forced-colors partial (progress/chart/pressed-chip fills); tap floor effective via system.css overriding dead declarations, residuals .lib-tab 40px, .tap-word.is-single 24px, .breadcrumbs a 24px (doc gaps).

Execution plan → PROGRESS.md batches. Canonical docs remain docs/DESIGN.md + docs/design/* (one home per fact); this file is the unification record.
