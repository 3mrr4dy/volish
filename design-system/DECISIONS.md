# Decisions — Design System Unification

## D-001 (2026-12-15) Brand: preserve, do not reinvent
Repo already pins identity (docs/DESIGN.md): Arab school desk, `--logo-blue #2b48d6` pinned stage, one accent at a time, yellow=memory, green/red=right/wrong, Night lamplit desk. Generic prompt Rule 5 applies: infer most-used/canonical, refine only. Rejected: new palette/fonts (would violate AGENTS.md "never invent a new look").

## D-002 Token source of truth already exists — extend, don't duplicate
`app/css/tokens.css` is the single source (501 lines, layered surfaces/text/brand/type/spacing/radius/shadow/motion/layout/z). The generic "create a token layer" is satisfied by auditing/extending this file. Rejected: parallel `design-system/tokens.css` (would create two sources of truth — the disease being cured).

## D-003 Coordination files location
Prompt requires `design-system/{PROGRESS,DECISIONS,TOKEN_REQUESTS,AUDIT,LEGACY}.md` + root `DESIGN_SYSTEM.md`. Repo convention is `docs/` + one-home-per-fact (CONVENTIONS.md). Resolution: `design-system/` holds *process/audit* artifacts for this unification only; canonical system docs stay in `docs/DESIGN.md` + `docs/design/*`; root `DESIGN_SYSTEM.md` will be a thin index pointing to canonical docs, not a duplicate competing source. TBD: whether design-system/ is kept or folded into docs/ at the end (orchestrator decides at Phase 7, recorded here).

## D-004 Enforcement extends tools/check.py, no new tooling
Repo forbids npm/bundler. Stylelint/ESLint (§Phase 6 generic) rejected; instead extend `tools/check.py` gates (sizes/spacing/font-family/shadows currently convention-only per CONVENTIONS.md:66-68) — that's the real residual debt. Verified by running check.py, not assumed.

## D-005 Branch + commits
Branch `design-system-unification`. Small commits per CONVENTIONS format `<type>(scope): imperative`, build after each merge. Unrelated pre-existing `.agents/product-marketing.md` edit stays uncommitted/out of scope.

## D-006 Execution split: builders for migrations, orchestrator for shared files
674 zero-change migrations delegated to 3 builder sub-agents with disjoint file ownership (S1/S2/S3), reviewed by orchestrator (byte-identical-under-expansion proof over all 34 CSS files + full build per slice). Shared files (tokens.css, check.py, build.py) and state fixes stayed with the orchestrator as single owner. Accepted builder judgment calls (identical values): clamp() interiors tokenised, `1.70`→`--lh-arabic`, mini-mock spacing migrated (font-sizes untouched by design).

## D-007 Gate shape: exact-match, not blanket bans
The new gate fails a raw value only when it equals a token exactly (line-height/tracking/spacing, enforced surfaces). Off-scale literals remain by decision: snapping 5/9/14/18px geometry to the grid is a visual change with no product reason, and blanket px bans would force hundreds of one-off tokens. Font-size/font-family/shadows stay convention+review (documented gate limits).

## D-008 Corrections to audit claims (evidence over sub-agents)
- L-012 mask-image: both sites already pair -webkit-/standard (Audit D wrong).
- Toast "undo stamp missing": deliberate (`vs.js` "Undo: no stamp") — no change.
- `.word-pop` animation selectors: live (article.word-pop ancestor exists).
- `.ar-pick-opt` pressed-rule gap: not a bug (is-first semantics, no aria-pressed) — left.
- Screenshots tool captures boot splash on parent commit 620a010 too — environment issue, not a regression; style guide verified via direct Chrome screenshot instead.

## D-009 Website reset subset kept
site.css's reset subset diverges from base.css deliberately (Arabic body voice, lh-guide, 68ch, header scroll-padding, smooth scroll). Loading base.css would require overriding most of it. Kept + documented in site.css header. design-system/ itself is kept as the unification record (D-003 TBD resolved: keep, it is process history, not a second system doc).
