# VOLISH design system — index

The design system has one written home and one visual home; this file is
only the map between them (added by the 2026-12-15 unification so the
system can be found from the repo root).

| Need | Go to |
|---|---|
| What the system is (identity, direction, rules) | [docs/DESIGN.md](docs/DESIGN.md) |
| Where every token/component lives; the gate | [docs/design/design-system.md](docs/design/design-system.md) |
| Token values and type tiers | [docs/design/tokens-and-type.md](docs/design/tokens-and-type.md) |
| Agent rules (reuse, never invent a look) | [docs/AGENT-DESIGN.md](docs/AGENT-DESIGN.md) |
| See it: every token, variant and state rendered live | [design-system/style-guide.html](design-system/style-guide.html) |
| How the unification was audited and executed | [design-system/AUDIT.md](design-system/AUDIT.md) · [design-system/LEGACY.md](design-system/LEGACY.md) · [design-system/DECISIONS.md](design-system/DECISIONS.md) |

## The short version

- **One token source:** `app/css/tokens.css` (surfaces, ink, brand, type,
  spacing, radii, shadows, motion, z-index, light + Night + 9 accents).
  Components consume tokens only; `tools/check.py` enforces hex/radius/
  z-index/breakpoints everywhere and exact-match literals
  (line-height/tracking/spacing) in the enforced surfaces, plus WCAG AA
  contrast for the core pairs and all sixteen accent blocks.
- **One component set:** buttons/chips/cards/badges in `components.css`,
  overlays in `overlays.css`, fields in `forms.css`, shell in `shell.css`;
  view CSS holds only that view's layout. All interactive components carry
  default/hover/focus-visible/active/disabled(/pressed) states from tokens;
  touch targets ≥44px (`--tap`); one focus ring (`--focus-ring`);
  `prefers-reduced-motion` collapses animation.
- **Change it once:** to retune colour, type or spacing, edit the token in
  `tokens.css` (+ its Night/accent pair), document the row in
  `docs/design/tokens-and-type.md`, then run `python3 tools/build.py`.
  A token nothing uses is deleted, not kept.
- **Legacy policy:** delete and rebuild correctly — never override old
  styles. The register of what was removed, and why, is
  [design-system/LEGACY.md](design-system/LEGACY.md); git history is the
  backup. Open follow-ups (level-picker unification, component-home moves
  for the practice desk/word page) are listed there as P5/P6 with reasons.
