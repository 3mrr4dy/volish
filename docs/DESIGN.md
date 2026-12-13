# Design

## Identity foundation: the Arab school desk

VOLISH looks and feels like Arab schooling: paper and books, blue ink, pencil
and eraser, the yellow highlighter, and the teacher's red pen writing in the
margins. The warmth is the warmth of paper and books, organized like a well
kept notebook - sections, margins, hairlines, one card per job. This is the
product identity because VOLISH is a study app, and it is designed on Arab
identity and for all Arabs, with their habits and everything that concerns
them. The school desk is our founding expression of that identity, not its
boundary: Arab identity in VOLISH means the whole life of Arab learners —
language and dialects, countries and cities, family, school, university,
work, travel and everyday situations — and it governs screens, copy,
examples, images and every generated asset. Arab identity is one of the
most important parts of the design and the
look, and it will keep growing in the coming rounds. It is carried by
materials, marks and language support - not by translating the app UI: the
app stays an English-immersion environment (see Mixed direction in
[design/patterns-screens.md](design/patterns-screens.md)), with Arabic
meaning in its two sanctioned homes, while the external marketing pages are
Arabic by design so anyone can quickly understand and find VOLISH.

The system below is the current base, not the ceiling. Spacing, radii,
shadows and screens will keep improving round by round through the design
tokens, judged first by readability on the phone (most Arab learners start
there) and equally by usability on tablet and desktop.

## Direction: "Study desk"

The learner is an Arabic-speaking English learner at any stage who may
study for **six hours a day**.
Everything serves long, focused sessions:

- **Light by default, Night for the dark room** (V6, Settings → Look → Theme:
  Light / Night / Auto). The app always opens Light; Night only when the
  learner chooses it (or chooses Auto on a dark device). Night is a calm
  dark desk, rebuilt so it carries its own hierarchy instead of a navy wash:
  near-neutral layered surfaces (`#0a0c11` → `#141821` → `#1e242f` →
  `#2a3140`) with borders doing the elevation work, soft ink text
  (`#e0e4ea` / `#acb6c6` / `#939fb2`, ≥ 5:1 on every surface and soft),
  and a clean gold highlighter band behind the whole word with dark text.
  The action blue is split by job: `--brand-fill` is the logo blue lifted one step for dark surfaces (`#3653de`, white label) for buttons and fills,
  while `--brand` is a muted slate-blue tint of the same blue for links, icons and
  focus rings; each of the nine accents carries its own tint/fill pair,
  mixes its soft from the saturated fill at 20% — a deep tinted panel, never a pale lavender wash — (hint ink stays ≥ 5:1 on it), and green / red
  stay right and wrong at ≥ 4.5:1. The study card keeps its warm paper
  at night (`--paper-card`: lamplit, its own surface — never the
  quiet-fill grey).
  Paper and PDFs are always light. The theme choice is mirrored to
  `localStorage` (`volish-theme` / `volish-accent`, written by
  `applySettings`) so a tiny script in `<head>` (`app/page.html`,
  the guides generator, `about.html`, and inline in `404.html` /
  `offline.html`) applies it before the first paint — no white flash,
  and the static pages follow the learner's own choice, not just the
  device.
- **One action accent at a time** — ink blue by default, plus eight alternates in
  Settings → Look (teal, sky, violet, plum, rose, cocoa, amber, graphite) —
  and **one for memory** (highlighter yellow). All nine flat colours pass AA on
  their surfaces. The picker is a row of circle swatches (44px targets,
  28px discs) that wraps; the name rides on the button for screen readers,
  with no visible label on the disc.
- **Green / red only for right / wrong.** Never decoration.
- **One pinned stage, then scarcity.** The first-run hero is the logo-blue
  stage (`--hero-bg` = `--logo-blue`, sampled from the favicon) in both
  themes — the founder identity (blue field, yellow dash), never recoloured
  by the chosen accent or theme. Home's hero is its paper counterpart: an
  index card on `--surface`, not a blue panel (see "The signature").
  Personalization lives in content actions. **VOLISH blue is `#2b48d6`
  solid or it is not blue at all — the action blue is never used as a tint: blue is a solid field, a line, or text, and light blue is simply not our colour. The cool neutrals (`--paper`, `--note-soft`) are slate greys, not blue tints, and the night `--brand-fill` (`#3653de`) is the same blue lifted for dark surfaces, not a second brand blue.** Selected/current is that same solid
  reversal everywhere (the rail's current card, the dock's active tile,
  chips, segmented controls — logo blue with white text); large form cards
  (Start levels) and choice cards (see Buttons) are the documented
  exceptions: paper fill with a blue edge (Start levels: 2px logo-blue and
  a check; choice cards: the `--brand` border). Speak buttons and counts are neutral; yellow
  stays memory only (due count, goal fill, New/Learning row bands, the
  typed word). Scarcity is what makes the spend read.
- **Motion answers the learner** and finishes in under a second (two documented
  exceptions: the boot splash and the celebration rain — see Motion). Nothing
  loops — except the mic while it is listening (Speak), which is a live status.
- **Local first.** Fonts ship with the app (`app/fonts`, `tools/vendor.py`);
  no font server, no CDN.
- **Breaks are built in** (Settings → Break reminder, default every 50 minutes).

**Planned Night rebuild (founder decision, 2026-12-13).** The current Night
theme exists (Light / Night / Auto) but is not good enough visually; it will
be recreated from scratch in a future polish round. Until then the app
opens in Light by default. After the rebuild, the app will open according
to the learner's saved preference (Light / Night / Auto), applied before
first paint through the existing theme mirror.

## How this document is organized

| File | Sections |
| --- | --- |
| [design/tokens-and-type.md](design/tokens-and-type.md) | Tokens, Type, Sound traps and the keyboard note |
| [design/system.md](design/system.md) | The system, Words we use (glossary) |
| [design/teacher-marks.md](design/teacher-marks.md) | The teacher's marks |
| [design/home-and-layout.md](design/home-and-layout.md) | The signature (Home), Layout |
| [design/first-run-and-about.md](design/first-run-and-about.md) | First run, The About page |
| [design/patterns-study.md](design/patterns-study.md) | Patterns intro, Study card and activities, Phones first, System states |
| [design/patterns-word.md](design/patterns-word.md) | The word page, The word lookup page |
| [design/patterns-add-wallet-paths.md](design/patterns-add-wallet-paths.md) | Add words, The wallet, Paths |
| [design/margin-and-practice.md](design/margin-and-practice.md) | The margin, The Practice page |
| [design/patterns-screens.md](design/patterns-screens.md) | Match and Quiz, Share, Articles, Votube, The card studio, Confirmations, Settings, Mixed direction |
| [design/motion-and-celebrations.md](design/motion-and-celebrations.md) | Motion, Celebrations |

Brand artwork rules live in [BRAND.md](BRAND.md) and boot timing in
[SPLASH.md](SPLASH.md).

## Files

`tokens.css` → `base.css` → `shell.css` → `components.css` → `overlays.css` → `forms.css` → `word-bits.css` → `ai-bits.css` → `views/*.css` → `motion.css` → `celebrate.css`
→ `system.css`. Screens combine components; they never restyle them.
