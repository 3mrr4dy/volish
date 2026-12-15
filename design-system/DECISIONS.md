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
