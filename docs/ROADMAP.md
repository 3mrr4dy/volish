# Roadmap

The shipped foundation is settled in [PRODUCT.md](PRODUCT.md),
[ARCHITECTURE.md](ARCHITECTURE.md) and [DESIGN.md](DESIGN.md): one free
PWA workspace for Arabic-speaking English learners. This roadmap covers
only what happens next, in the order decided on 2026-12-13. Detailed
unshipped proposals R1-R2 live in
[roadmap/proposals.md](roadmap/proposals.md); when a proposal ships, move
its rules into the owning file and delete it there. Decisions are logged
in [DECISIONS.md](DECISIONS.md).

## Gate 1 - Every current screen usable on every device

First, before any new feature: audit and fix the screens that already
exist, on phones (the priority - most Arab learners start there), tablets
and desktop equally, until a learner can use every current screen
anywhere. For each route: the required widths (375 / 768 / 1024 / 1280)
in Light and Night (current Night defects are catalogued here and rebuilt
in Gate 2), keyboard and focus, no sideways scroll, loading, empty,
error and offline states, and the Arab-identity test from
[AGENT-DESIGN.md](AGENT-DESIGN.md). Exit: a screenshot baseline per screen
and device class, blockers fixed, remaining defects logged with an owner
file. No new features start before this gate passes.

## Gate 2 - Rebuild Night from scratch

Rebuilt on 2026-12-13 as a lamplit night desk with its own hierarchy
(soft charcoal surfaces, lamplit ink, a warm study card, the highlighter
as a glow); the app opens by the learner's saved preference (Light /
Night / Auto) from the first paint. Paper and PDFs stay light. The rules
now live in [DESIGN.md](DESIGN.md) (Direction) and
[design/tokens-and-type.md](design/tokens-and-type.md). Exit still owed:
the Night screenshot baseline at the four widths, with any defects it
finds logged or fixed in the token layer.

## Parallel improvement tracks (after the gates start passing)

- **Arab identity and appearance rounds.** Strengthen the Arab school
  desk identity in the app and in every generated image or asset: paper
  and book warmth, spacing, radii, shadows and screen details, improved
  round by round through the design tokens and judged by the identity
  test.
- **Content localization.** Examples, prompts and generated content fit
  the learner's chosen country and dialect - a Moroccan learner sees
  Moroccan contexts, an Egyptian learner Egyptian ones - over the shared
  Arab base, with native-speaker review improving the standard each
  round (see [CONTENT.md](CONTENT.md)).

## Opportunistic - dead-code cleanup and remaining large-file splits

Clean as we go, and in a dedicated sweep before new features: audit for
old code nothing uses any more — dead files, functions, CSS classes and
assets left by replaced screens — prove each one unused (references,
build wiring, tests), and delete it. Never delete on suspicion: router,
store, settings, IndexedDB and backup contracts stay, `build.py` plus
`check.py` must pass after every sweep, and the Gate 1 screen audit
removes the dead code of each screen it touches.

In spare time: review and split the documentation still over ~150 lines
([SPLASH.md](SPLASH.md), [BRAND.md](BRAND.md), [SEO-STRATEGY.md](SEO-STRATEGY.md),
[SEO-SETUP.md](SEO-SETUP.md), `README.md`, `website/features.md`), each as
an index pointing at subfiles or a recorded exception for published
surfaces. The open owner decisions and code checks in
[DOCS-AUDIT.md](DOCS-AUDIT.md) are worked through during these reviews.

## Last - new features

Only after the screens are solid and the tracks above are under way:
the R1-R2 proposals in [roadmap/proposals.md](roadmap/proposals.md) (each
still needs its Decision-needed items resolved in
[DECISIONS.md](DECISIONS.md) first) and any new features the founder
proposes. Nothing here is shipped or promised.
