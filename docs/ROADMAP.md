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

**Exception (2026-12-15):** the founder explicitly approved Word of the Day
ahead of the finished Gate 1 audit, with the full build/check/screenshot
discipline applied to the touched screens (see [DECISIONS.md](DECISIONS.md),
2026-12-15).

**Status 2026-12-13: partially done.** The Articles list and reader were
rebuilt and independently reviewed (hear-first lookup, kept-word margin,
1024/1200 overflow fixes), and the founder's Gate 1 fixes for library,
word, add, home, plan, settings, practice, reading, votube, print, share
and card studio screens are merged. Still missing: the full per-route
audit at 375/768/1024/1280 in both themes with a saved screenshot
baseline. Error hunting was applied during the Articles rebuild and its
reviews; no standing error log exists yet.

**Screen rebuild sequence (founder-queued 2026-12-13).** The remaining
Gate 1 work runs screen by screen in priority order: Home, Library,
Practice, Recall, round-complete, Wallet, Articles with easier reading
sources, VoTube, Settings, Pairs (mixed-up words), Backup, the profile
popup, Progress, Add, Share, then the Spell/Quiz/Match/Recall activities
— under three governing rules: pages not boxes, any broken UI/UX fixed
as encountered, and first-time mobile ease as the acceptance test.
Detail: [roadmap/screen-rebuilds.md](roadmap/screen-rebuilds.md).

Error hunting is continuous, not a phase: in every audit and improvement
round, look for logic errors, broken flows, design defects, overflow or
clipping, dead ends and accessibility faults; fix the small ones in the
same round, and log the rest with file/line or screenshot evidence until
fixed. A round is not done while a known error it touched stays unfixed
and unlogged.

## Gate 2 - Rebuild Night from scratch

Rebuilt on 2026-12-13 as a lamplit night desk with its own hierarchy
(soft charcoal surfaces, lamplit ink, a warm study card, the highlighter
as a glow); the app opens by the learner's saved preference (Light /
Night / Auto) from the first paint. Paper and PDFs stay light. The rules
now live in [DESIGN.md](DESIGN.md) (Direction) and
[design/tokens-and-type.md](design/tokens-and-type.md). Exit still owed:
the Night screenshot baseline at the four widths, with any defects it
finds logged or fixed in the token layer.

**Status 2026-12-13: done, baseline owed.** The new Night shipped to
main on 2026-12-13; the gate closes once its screenshot baseline is taken.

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

**Status 2026-12-13: not started as systematic rounds.** The Articles
rebuild is the first identity application; country-localized examples
and prompts beyond the existing dialect-for-meaning do not exist yet.

## Opportunistic - dead-code cleanup and remaining large-file splits

Clean as we go, and in a dedicated sweep before new features: audit for
old code nothing uses any more — dead files, functions, CSS classes and
assets left by replaced screens — prove each one unused (references,
build wiring, tests), and delete it. Never delete on suspicion: router,
store, settings, IndexedDB and backup contracts stay, `build.py` plus
`check.py` must pass after every sweep, and the Gate 1 screen audit
removes the dead code of each screen it touches.

**Status 2026-12-13: partially done.** Merged: dead-CSS and dead-JS
removals (the chore PRs) and the generic tips file deletion. Still
pending: a full unused-code sweep.

The long-doc split is done (2026-12-13, see [DECISIONS.md](DECISIONS.md)):
SPLASH, BRAND, SEO-STRATEGY and SEO-SETUP became indexes over subfiles,
and `README.md` and `website/features.md` are recorded exceptions as
published surfaces. In spare time, the open owner decisions and code
checks in [DOCS-AUDIT.md](DOCS-AUDIT.md) are worked through.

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

**Status 2026-12-13: page-head consistency done; the rest open.** One
shared page head now runs on every page (design(shell) PR, merged). The
font/type consistency audit and the mobile-loved benchmark pass against
Cake, Duolingo, Memrise and Busuu have not been done yet.

## Last - new features

Only after the screens are solid and the tracks above are under way:
the R1-R2 proposals in [roadmap/proposals.md](roadmap/proposals.md) (each
still needs its Decision-needed items resolved in
[DECISIONS.md](DECISIONS.md) first) and any new features the founder
proposes. Nothing here is shipped or promised.

**Status 2026-12-13: not started.** None of the queued pages exists in
its queued form yet (Pairs and Paths exist in shipped form as bases);
each still needs its Decision-needed items resolved first. Word of the
day is the recorded exception above: decided and built 2026-12-15 (see
[DECISIONS.md](DECISIONS.md)), so its R2 row is closed.

The queued pages in detail — Notes, Mixed Words redo, Paths completion,
Resources, word lookup popup, app-identity SVG artwork, and the mobile
bottom navigation reorder — live in
[roadmap/features.md](roadmap/features.md).

## After all of the above - keep expanding

Once the gates, tracks and queued pages are done, the work does not
stop: add more features, keep improving what exists, propose suitable
new ideas for Arab learners, and implement the most fitting ones. Each
major addition still gets a [DECISIONS.md](DECISIONS.md) entry and passes
the Gate 1 and [AGENT-DESIGN.md](AGENT-DESIGN.md) checks. This expansion
loop is permanent, not a final milestone.
