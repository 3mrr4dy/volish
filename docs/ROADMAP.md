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

Error hunting is continuous, not a phase: in every audit and improvement
round, look for logic errors, broken flows, design defects, overflow or
clipping, dead ends and accessibility faults; fix the small ones in the
same round, and log the rest with file/line or screenshot evidence until
fixed. A round is not done while a known error it touched stays unfixed
and unlogged.

## Gate 2 - Rebuild Night from scratch

The current Night theme is functional but not good enough visually (see
the planned-rebuild note in [DESIGN.md](DESIGN.md)). Recreate it as a
lamplit night desk with its own hierarchy, then open the app by the
learner's saved preference (Light / Night / Auto) from the first paint.
Paper and PDFs stay light. Until this ships, screens use the existing
Night tokens only.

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

## Cross-cutting - consistency, fonts and a mobile experience people love

Every page and every font must form one consistent, integrated system:
the same type voices, spacing rhythm and component language from the
first screen to the last, with nothing looking made by a different hand.
On mobile — where most Arab learners are — the app must be easy and
genuinely loved to use, at the craft level of professional language apps
people enjoy daily (Cake, Duolingo, Memrise, Busuu are the founder's
reference bar for mobile ease and polish). Benchmark their quality,
never copy their branding, mascots or gamification: VOLISH's Arab school
identity stays the look. Gate 1 audits, the appearance rounds and every
new feature page are judged against this bar.

## Last - new features

Only after the screens are solid and the tracks above are under way:
the R1-R2 proposals in [roadmap/proposals.md](roadmap/proposals.md) (each
still needs its Decision-needed items resolved in
[DECISIONS.md](DECISIONS.md) first) and any new features the founder
proposes. Nothing here is shipped or promised.

Queued by the founder on 2026-12-13, after the gates:

- **Notes pages.** A dedicated professional notes space: write a note
  while studying with a title, colour and formatting controls, edit and
  organize it, then browse and search all notes from a notes listing
  page. This supersedes the R2 idea of a mere notes index inside the
  Library; per-word notes stay as they are. Still to decide: formatting
  scope, navigation placement, and storage shape (on-device, local-first).
- **Mixed Words page, redone professionally.** Rebuild the words-you-mix-up
  practice (Pairs) as a polished dedicated page, to the same standard as
  the other practice screens.
- **Paths completion.** Finish everything still missing from Paths,
  course and resource links included, and present browsing and following
  a path professionally for every level, so a learner can pick a path
  and walk it to raise their level. The shipped catalog and Today flow
  are the base this builds on.
- **Resources page.** A curated source library for Arab learners:
  websites, YouTube channels, podcasts and more, categorized by type,
  need and level, with many verified sources to choose from. Still to
  decide: who curates and adds sources, and how links are checked.
- **Word lookup popup.** Tapping a word while reading opens a
  professional translation popup in place — a bottom sheet on phones, an
  anchored popover on desktop — instead of navigating to a separate
  lookup page: hear the word first, Arabic meaning primary, English
  definition secondary, keep it in the wallet, and the reading place
  untouched. This changes the lookup from a page to a popup, so it needs
  a D-019 amendment (the popup becomes the second sanctioned home) and
  the matching `tools/check.py` gate update before it ships.
- **App-identity SVG artwork.** Authored SVG illustrations in VOLISH's own
  Arab identity — paper, books, the school desk and everyday Arab life in
  full — for empty states, section moments and article visuals, lifting
  the visual finish. Crisp token-coloured line work only: no stock
  imagery, no generic clip-art, no cliché motifs, and every image passes
  the Arab-identity test in [AGENT-DESIGN.md](AGENT-DESIGN.md).
- **Mobile bottom navigation, reordered.** Rearrange the phone dock
  around what the learner needs most, so anyone landing in the app can
  reach every place easily and obviously, at the world-class mobile UX
  bar above. The one-list navigation contract (rail, dock and You page
  from `VS.NAV`, one `aria-current`) stays intact unless the reorder
  decision changes the stops on purpose; the final order is still to
  decide.
