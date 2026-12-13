# Design

## Direction: "Study desk"

The learner is an adult (A2–C1) who may study for **six hours a day**.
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

## Tokens (`app/css/tokens.css`)

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#f3f5f9` | page background |
| `--surface` | `#ffffff` | cards |
| `--ink` / `--ink-2` / `--ink-3` | `#141b2d` / `#465066` / `#56617a` | text, secondary, hints |
| `--brand` | `#2b48d6` | actions as text/links/rings (night: a muted slate tint, `#a1aace`) |
| `--brand-fill` / `-hover` | `var(--brand)` / `var(--brand-hover)` | the saturated button/fill form of the action blue (night: `#3653de` / `#526be3`, white label); every accent defines its own pair at night |
| `--logo-blue` / `--logo-yellow` / `--logo-white` | `#2b48d6` / `#ffe066` / `#ffffff` | logo primitives sampled from `favicon.svg` + `icon-192.png` — never accent/theme-overridden (in `:root` only); the stage, brand mark and boot mark pin to these so the in-app logo always matches the favicon |
| `--logo-track` | `.02em` | the wordmark's tracking at every size; used only with `--font-brand` (`docs/BRAND.md`) |
| `--on-bad` | `#ffffff` | label on a solid `--bad` fill (night: dark maroon on the salmon) |
| accent sets | teal `#0a6f6a`, sky `#0e6688`, violet `#6a3fc4`, plum `#8a2f6b`, rose `#b8325f`, cocoa `#7a4a2b`, amber `#8a5600`, graphite `#3d4452` | optional action colours; each brings its own hover and soft tint |
| `--mark` | `#ffe066` | the highlighter: **memory only** — the word being learned, the count that is due, and New/Learning word-row bands |
| `--note` / `-soft` / `-line` / `-ink` | `#3b5b8c` / `#eef2f8` / `#c8d3e6` / `#22344f` | the app asking or warning: spelling checks, flags, status lines, milestones |
| `--good` / `--bad` | `#0f744f` / `#b3302f` | right / wrong (≥ 5:1 on their soft fills) |
| `--lvl-a/b/c` | teal / blue / violet | CEFR level badges |
| `--paper-card` | mark-soft 38% over surface (night: gold 13% over surface, lamplit) | cream paper of study cards, Articles and the word page's memory register — defined once in tokens.css |
| `--surface-3` | `#eaeef5` (night `#2a3140`) | raised panels: the night toast and update bar |
| `--card-max` / `--card-pad` | `660px` / `clamp(20px, 4vw, 36px)` | every study card and its answer bar share this edge and padding; inside the desk clamp the stage track takes priority at this width and grows past it once the rail sits at its 240px floor; the desk itself caps at `--content-max` from a 1360px viewport |
| `--activity-wide` / `--reading-max` / `--narrow-max` / `--start-panel-max` | `860px` / `900px` / `700px` / `560px` | Match + Pairs / Articles / reset + first-run tablet page / the first-run panel's measure beside the stage |
| `--word-dialog-max` / `--print-max` / `--form-narrow` / `--state-max` | `760px` / `1320px` / `440px` / `560px` | the word + lookup pages / print controls + sheet / the Spell form / system states |
| `--practice-rail-w` | `300px` | the Practice page's Focus rail (≥1200px two-column layout); the practice desk rail (all five practice views; floor `--rail-w` 240px via clamp) |
| `--word-page-max` / `--word-pad` / `--word-ar-w` | `1120px` / `40px` (20px ≤599px) / `240px` | the word page canvas, the phone's side padding (the page is full-bleed there), and the hero's Arabic column from 1200px |
| `--sheet-narrow` | `440px` | narrow sheets and their kin: toast, install invitation, confirm, the word card's own toast |
| `--provider-openai` / `-soft`, `--provider-claude` / `-soft` | OpenAI `#0b7a5c`/`#e4f5ef`, Claude `#bc5835`/`#faebe4` (night pairs in tokens.css) | the AI provider tiles' brand colours — primitives, so no hex lives outside tokens.css |
| `--rail-w` / `--rail-offset` | `15rem` / `0px` (→ `15rem` from 1024px) | the rail's width and the layout shift it causes on `#view`; splash/start force the offset back to 0 |
| `--rail-bg` / `--rail-line` / `--rail-hover` / `--rail-current` | `var(--paper)` / `var(--line)` / `var(--surface-2)` / `var(--hero-bg)` | the rail is the page's own paper field in both themes; current is the pinned stage fill (logo blue), its label/detail in `--hero-ink` (detail at 94%) |
| `--dock-h` / `--dock-clear` / `--dock-label` | `60px` (`64px` from 600px) / dock + 18px + safe area (0 from 1024px) / `var(--text-2xs)` | the dock's height, the offset pages and messages keep above it, and the stop label's size; an activity or the studio can zero the clearance |
| `--hero-bg` / `--hero-ink` / `--hero-ink-2` / `--hero-line` / `--hero-track` / `--hero-fill` / `--hero-focus` | `var(--logo-blue)` / `var(--logo-white)` / white at 84% / white at 58% / white at 8% / `var(--mark)` / `var(--hero-ink)` | the pinned stage (first-run hero; also the rail's current card): stage, text, quiet text, rules, tracks, the goal fill and the on-stage focus ring — identical in both themes |
| `--hero-btn-bg` / `--hero-btn-ink` / `--hero-field-bg` / `--hero-edge` | `var(--logo-white)` / `var(--logo-blue)` / `var(--surface)` / white at 58% | the stage's inverted key (white fill, logo-blue ink), the fill for any field placed on the stage, and the stage edge — night: key fill softens to `--ink`, field on `--paper` |
| `--home-rail-w` / `--home-side-w` / `--add-shelf-w` / `--print-side-w` | `320px` / `196px` / `380px` / `340px` (≥1024px: `300px` / `232px` / `320px` / `300px`) | right-rail widths on two-column screens, the Home hero's cream goal margin (600px up), and two shelf widths; the rail takes its 240px and these give back the rest. Home actually uses its stats rail from 1200px |
| `--font-word` / `--font-body` | Atkinson Hyperlegible Next, then IBM Plex Sans Arabic | Latin UI and mixed fields — the word, body, headings and labels (Plex after Atkinson covers Arabic runs inside them) |
| `--font-brand` | Bricolage Grotesque 700, then Atkinson Hyperlegible Next | The VOLISH wordmark and the launch film's name only; never reading copy (`docs/BRAND.md`) |
| `--font-arabic` | IBM Plex Sans Arabic, then Atkinson Hyperlegible Next | The Library card's "In Arabic" field and the learner's own Arabic runs (notes, typed Arabic); Atkinson after Plex covers Latin strays inside Arabic runs |
| `--font-ipa` | Noto Serif 400 | IPA upright and example sentences italic — see Type |
| `--font-mono` | `ui-monospace, "Cascadia Mono", Consolas, monospace` | file types, reset counts, lost paths — the one mono stack, never spelled out again |
| `--scrim` | `rgb(10 14 25 / .45)` | sheet and dialog backdrop |
## The system (`app/css/system.css`, v10 V3)

One rule per concern, written once. Screens use them; they never restate them.

**Breakpoints — four canonical; new code uses only these:**

| Name | Width | Queries |
| --- | --- | --- |
| phone | < 600px | `max-width: 599px` (narrow phones: `max-width: 374px`) |
| tablet | 600–1023px | `min-width: 600px` / `max-width: 1023px` (the wider dock) |
| desktop | ≥ 1024px | `min-width: 1024px` (the rail and its search) |
| desktop-wide | ≥ 1200px | `min-width: 1200px` (Home's progress rail; the Library's full table columns) |

`about.html` is a marketing page with its own reading widths and is exempt. Older view CSS still carries one-off widths from before this rule; they retire when the file is touched — do not add new ones outside the four.

**Documented breakpoint exceptions** (gated in `tools/check.py`):

- Height queries, not widths: Home's tall-viewport rule (`home.css`:
  `min-width: 1200px` + `min-height: 821px`) — the shelf has more room on
  a tall screen.
- Week strips: `max-width: 360px` shortens "Today" to "Now" (see Phones first).
- Container queries, content-driven by definition: the word entry
  (`library.css`: `@container word-entry (max-width: 420px)` — the ruler score
  steps aside on a narrow card), the goal margin (`home.css`:
  `@container (max-width: 420px)` on `.home-goal` — the ring becomes a label
  and a track) and the page containers (`home.css`, `library.css`:
  `@container (max-width: 680px)` on `.home-page` / `.lib-page` — a portrait
  tablet stacks the dashboard and turns the library table into cards). No
  other container widths without a row here. (The first-run
  narrow-phone rule was `max-width: 380px`; screenshot-proved at 375px and
  corrected to the canonical `max-width: 374px` — no exception needed.)

**Layers (`--z-*`):** base 1 · sticky 10 · scrim 15 (the dimmer behind a
menu) · bar 20 (the rail and the dock — they stack under sheets) · float 30 · sheet 40 ·
toast 50 · dialog 60. No raw z-index numbers anywhere (the gate's one
confetti allowlist aside). The toast, update bar
and install card float above the action bar, never over a primary button.

**Type floor:** nothing you read is under 13px (`--text-2xs` = .8125rem).
The one exception is a number inside a badge (`--text-badge` = .75rem).
Reading text is 15–17px; a definition longer than a line is left-aligned.

**Shape (v20):** one rectangular family — **2px** (`--r-xs`) hairlines only:
tracks and the highlighter's own corners; **6px** (`--r-sm`) for
tags, counts, badges and chips; **8px** (`--r-md`) for controls: buttons,
fields, segmented controls, speaker squares, tab highlights, the toast;
**12px** (`--r-lg`) for surfaces: cards, sheets, dialogs, the wallet capture bar.
`--r-hero` **20px** is the stage panels' alone (home + first-run heroes) —
it never leaks to cards or tiles inside them. Tiles echo the logo (square,
corner ⅙–⅓ of size: icon tiles, the Add tile);
`--r-pill` is only for true circles — the microphone, accent swatches and
rings. Nothing that carries text is a pill; the Add action is a 16px rounded
square (`--r-add`, the one documented exception). The desk is paper and
index cards, not bubbles. No literal radius values in view CSS — the token
is the value.

**Touch:** every control is ≥ 44×44 (`--tap`, min-width *and* min-height
in the `system.css` floor) on every screen, phone or desktop. Small inline
links (#tags, rail links) keep their look and get an invisible `::after`
hit ring. **Documented sub-44px exceptions** (each ≥24px, the WCAG AA
floor): the `.tok` word-picker tokens in a passage (`views/import.css` —
dense inline text; 44px boxes would shred the paragraph), the guide
contents links (`.toc a`, `guide.css`, 36px), and the lazy card-studio
header buttons at ≤599px (`views/word-image.css`, 32px — a Phase 3 file
under the gate ratchet). Footer links take the full 44px floor at every
width.

**Focus:** one 3px `--brand` ring for the app chrome and fields — ≥ 3:1 on paper and surface (fields draw it over their own border); never a soft shadow alone. The one exception: on the logo-blue first-run stage the ring is `--hero-focus` (stage white) — the `--brand` ring on the blue panel measures 1.00:1 in the light theme, invisible; on-stage controls use the stage-white ring. Home's hero and the capture strip under it are on paper, so their controls take the normal brand ring. The only remaining 2px outline in the app CSS is the forced-colours exception: the system `Highlight` ring in `start.css`'s `@media (forced-colors: active)` block, where Windows supplies the colour and a 2px system outline is the sanctioned marker.

**Buttons — four kinds and one icon button:**

| Kind | Class | Use |
| --- | --- | --- |
| Primary | `.btn.btn-primary` | the one main action on a screen |
| Secondary | `.btn.btn-tonal` (or plain `.btn`) | every other real action |
| Quiet | `.btn-quiet`, `.link-btn`, `.word-manage-btn` | small actions inside content |
| Danger | `.btn-danger` (cannot undo) / `.btn-danger-quiet` (a door to it) | loss |
| Icon | `.icon-btn` | one size, `--tap` square, always with `aria-label` |

`.btn-good` / `.btn-bad` are answer buttons (Know / Again), not a fifth kind. `.lib-practise` and `.btn-undo` are documented variants (the library's neutral outlined Practise action, play icon in identity blue untiled; the summary undo). **Components live in the component files** (`shell.css`, `components.css`, `overlays.css`, `forms.css`, `word-bits.css`, `ai-bits.css`) — a component another screen uses (`.page-head`, `.chip`, `.switch`, `.pill`, `.card`, `.sheet`) is defined in one of those, never in a view stylesheet; view CSS only styles that view's own layout. The settings page, confirm and sheet styling formerly in `menu.css` now lives in `overlays.css`.
**Choice cards** (`.choice`, `.sense-opt`, `.ar-pick-opt`) are rows you pick
one of — one border, brand on hover, paper fill with the brand border when chosen.
**Switch** (`.switch`, `components.css`) is the binary on/off control:
`role="switch"` with `aria-checked`, a 52×44 hit area, a 52×28 track
(`--r-md`; `--ink-3` off, `--brand-fill` on) and a 20px thumb (`--r-sm`)
that slides 26px; forced-colors takes system colours. Settings → Grammar
check stays a segmented control because the saved preference is
tri-state (ask/on/off) — a switch is binary once that question is
answered, as Use it's point-of-use row is.

**Status:** one treatment at every width — a dot beside the word and
"New / Learning / Mastered" leading its meta line. No status pill.

**Yellow means memory.** The highlighter marks the word being learned, the
due count, and what belongs to the learner's own memory: "Where you met it",
their note's bulb, the ruler's reached days, New/Learning word-row bands and their status words, words
they keep from a text, and the sentence kept in the wallet. Everything the
*app* says — questions, warnings (the
Arabic-keyboard line), hints, flags, the week's note, "saved but not checked"
— uses `--note`. Counts that are not due (Learn, streak) are neutral; a
right-answer streak (combo) is green.
## Words we use (glossary)

| Say | Means | Never |
| --- | --- | --- |
| Learn | the study sheets: Meet, then Check | Cards, Flashcards |
| Recall | remember the English — your sentence, gap and English-definition cues | Review, Test |
| Quiz / Spell / Match / Speak / Use it | the other activities | — |
| Due | a word whose day on the ruler has come | Overdue, Late |
| New / Learning / Mastered | a word's status | Box 3, Level 2 |
| Your words | the library | Deck, Collection |
| Wallet | words kept from examples, waiting to be learned | Saved, Inbox, Queue |
| Rail groups | Home, then Study (Practice, Recall, Learn new words), Your words (Library, Wallet) and Explore (Articles, Votube), with Settings pinned at the foot | Menu groups, Keep |
| You | the dock's fifth stop and its page (`#/more`) — identity, today's numbers and the Plan, Explore, App and VOLISH groups | Profile, Menu |
| Backup & move | the one page (`#/backup`) holding Backup & export and Move to another device | Data, Transfer (as place names) |
| Articles | the reading place (`#/articles`) and the articles in it | Reading room, Read (as a place name) |
| Votube | the local watch place (`#/votube`) | YouTube feed, Subscriptions |
| Where you met it | the learner's own sentence | Context, Source |
| Checked by hand | a meaning from `overrides.js` | Verified, Official |
| Backup file | the exported `.json` | Export, Dump |
## Type

| Role | Font | Why |
| --- | --- | --- |
| Words being learned, all body text, screen headings, labels and meta | Atkinson Hyperlegible Next only | Look-alike letters (l I 1, rn m, O 0) can't be confused; one Latin face for the whole UI |
| The VOLISH wordmark (identity only) | Bricolage Grotesque 700, uppercase, tracking `--logo-track` | A contemporary display grotesque for the name only; never used for reading copy, labels or headings (`docs/BRAND.md`) |
| Arabic | IBM Plex Sans Arabic (arabic-subset files only), set ×1.12, letter-spacing 0 always | Set a step larger than the English, which looks the same size. Positive tracking breaks joining, so Arabic is never tracked. Line-height: 1.7 in the app, 1.75 for guides body, 1.40–1.50 for headings |
| IPA and example sentences | Noto Serif 400 — upright for IPA, italic for examples | The previous IPA subsets lacked ˈ U+02C8, ˌ U+02CC, ː U+02D0 and θ U+03B8 despite their unicode-range advertising (cmap-verified). The vendor now ships the greek subset for the Noto normal face, guarded by a cmap check in `tools/vendor.py` / `tools/check.py` |

**Faces:** Atkinson ships as discrete `{400, 500, 600, 700}` weights declared
on one variable file — the vendor keeps the discrete descriptors for
canvas/PDF raster safety, and the intermediate 650 tier is deleted (it left
synthetic-weight ambiguity: the same nominal weight rendered differently by
surface). Bricolage Grotesque ships beside it as the brand face; only its
700 is used, and only for the wordmark and the launch film's name.

**Heading tiers (Atkinson only). No negative letter-spacing on
learner-facing text — enforced by `check_design_tokens()` in
`tools/check.py` (core STYLES scope; breakpoints from query text, no px
radius literals, token-only z-index, no hex outside `tokens.css`):**

| Size | Weight / line-height / letter-spacing |
| --- | --- |
| 40–56px, first-run welcome (`--text-display`) | 700 / 1.12 / 0 |
| 30–40px, first-run step title (`--text-title`) | 700 / 1.20 / 0 |
| ≥32px, the word | 700 / 1.25 / +.01em |
| ≥30px, hero / h1 | 700 / 1.25 / 0 |
| 24px | 600 / 1.30 / +.005em |
| 20px | 600 / 1.30 / +.005em |
| Labels ≤17px | 600 max |
| 13px meta | 500 |

Scale: tuned for phones — 13 / 15 / 17 / 20 / 24 / 30 / 32–56px (12px only for numbers in badges). The first run has two named tokens beyond the scale, `--text-display` (its welcome line) and `--text-title` (its step questions), so its opening voice is not an invented clamp; no other screen uses them.
Settings → Text size multiplies everything (`--text-scale`: Normal, Large 1.12,
Larger 1.25).

**The word being learned has one size everywhere:** `--text-word`, in
`tokens.css`, on every study face — Learn, Recall, Quiz, Spell, Speak,
Use it, and the word page's title. No activity invents its own clamp;
before this rule the same word measured 2.6rem in Use it, 2.8rem in Recall
and 3.3rem in Learn. Headings
are the same Atkinson face at the tiers above; labels and tags at 13–15px
never exceed 600 (13px meta is 500), and nothing learner-facing carries
negative letter-spacing.
## Sound traps and the keyboard note

Advice, not errors: `.traps` is quiet ink on a soft fill (never red/green);
`.kb-warn` ("Your keyboard is in Arabic") uses `--note-soft` (the app's quiet slate).
## The teacher's marks

The app speaks like a teacher who has marked thousands of Arab learners'
notebooks — never like a machine. Its marks are always the same, so a
learner learns to read them:

| Mark | Means | Where |
| --- | --- | --- |
| AVOID struck through, then SAY in ink — red/green labels, no tick/cross icons | "Arab learners say this → say this" (a usage trap) | word page (AVOID/SAY rows); card back, recall, quiz, Use it (struck line + fix) |
| Soft yellow block with a bulb | *your* memory: where you met the word, a note from the teacher | word details, card back, your week |
| ○●○○ | word stress — the big dot is the stressed syllable | next to every IPA with two or more syllables |
| "Top 3,000" | how common the word is — a quiet label, no meter | word list, word details, card front |
| Highlighter on a word in a paragraph | "I'm keeping this one" | From text |
| Arabic on a small soft chip inside English | the learner's own quoted or typed Arabic word, isolated so it reads right in both directions | the learner's own text (notes, sentences) |

Red and green still mean only wrong and right: a trap's mistake is wrong,
its fix is right.

**The red pen (V4.1)** is one rule for every mistake on every screen: the
learner's words stay in their own ink (`--ink-2`) and the teacher strikes
them through in `--bad` at 2px (`.pen-wrong`). The fix beside it is ink with
a green tick — except on the word page, where the pair reads AVOID → SAY
(red/green labels, no tick or cross icons). Recall, Spell, Use it, the traps
and a kept sentence all use it.

**A mistake is a margin note, not a red page:** the feedback card stays
neutral with one red edge and a red title; only the chosen wrong option is
red. In Spell the right spelling is never red — the letters the learner had
stay in ink and the ones to learn wear the highlighter.

**The ruler (V4.2, `VS.ui.ruler`)** is where a word stands on the six spaced
days 1·3·7·14·30·60 — the same days the schedule uses. Reached days wear
`--mark-soft`, the current one `--mark`. Word page, end of Recall (compact,
no numbers) and Progress ("Your words on the ruler").

**The teacher's line (V4.3)** ends Recall: the word that came back after the
longest real gap (from the day it was last seen, late days included), said only for a due word remembered now after 3+ days.

**The maker's credit (V4.6, `VS.credit`)** — "Made by Nagdista" — lives in
exactly four places: the setup footer, Settings → Help & about, the
about.html footer and the printed page / every PDF page. It is ink, never
brand, opens in a new tab, and its link carries only utm source tags. Never
in an activity, never a popup.
## The signature

Home opens with one white index card — the recall stage, not a logo-blue
panel. The date and streak sit at its head, then the next action in a
complete sentence ("You have **3 words** to recall." — breaks authored
between phrase segments, never an orphan word), a quiet method line, one
blue CTA with the step's estimate beside it (beneath it on a phone), and a
compact map of the day's stages: numbered marks joined by a line, the
current stage filled, done stages checked, and stages that do not exist
today left out. The accent is spent only where it selects or acts: the CTA,
the current stage's mark, the shortcut icons, the hand-authored highlighter
under the phrase, and the daily goal's fill. The daily goal counts answers
plus new words met today; from 600px it sits in a cream `--paper-card`
margin at the card's end — a ring with its label and caption — and on a
phone it becomes the card's full-width cream footer band: label, `14 / 50`,
track and the same caption. The unit is said where it is seen, as well as
in the track's aria-label ("answers and new words met today"). The cream
margin also carries the stage's picture from 600px: a small stack of index
cards with the highlighted word, the brand tab and the six spaced days as
growing dots (1·3·7·14·30·60 — the splash motif, no numbers). A phone keeps
a small slip beside the CTA instead, and the goal band alone carries the
day. Mastery and the week share one progress card, never two: "This week"
with its answers and days studied, seven bars (today in highlighter gold
with its ring, past answers in `--chart-brand`, future days a dashed
baseline), then a 10px segmented mastery track — green mastered, highlighter
learning, neutral new — with the three counts beneath. The full report stays
on #/progress. The progress card, recently added (the three newest words),
the roadmap and the backup nudge share a right rail from 1200px; below that
they stack full-width, progress first. The card itself is never recoloured
by the chosen accent; the highlighter and logo blue are the fixed identity.

Under the stage sits the capture strip, on paper: type a word there and a
highlighter band draws under exactly what you typed (its
width is measured in `views/shared.js`) — you are marking the word to keep.
It is a tool, not part of the plan, so it never competes with the stage's
one action.

`.mark` draws the same highlighter band behind a word. It appears on every new word
(cards, recall, quiz feedback) and draws itself in (`motion.css → mark-draw`).
## Layout

- Content max 1120px (`--content-max`); activities max 720px
  (`--activity-max`) — one task, centred. The study card and its answer bar
  cap at 660px (`--card-max`) so the activity header, the card and the bar
  share one edge. Every other width is a named token in `tokens.css`
  (`--activity-wide`, `--reading-max`, `--narrow-max`, `--word-dialog-max`,
  `--print-max`, `--form-narrow`, `--state-max`); a literal width in a view
  stylesheet is a bug.
- 4px spacing grid (`--s-1` … `--s-8`).
- The margin: no global top bar at any width. Below 1024px a fixed
  five-stop dock sits at the bottom edge — Home, Library, Practice,
  Wallet, You — 60px tall on phones and 64px on tablets, with the inner
  row capped at 520px on a tablet. From 1024px a fixed, labelled 240px
  (`15rem`) rail takes over: brand, outline Add words, search, Home, the
  Study / Your words / Explore groups, Settings pinned at the foot, and
  the profile card. There is no sixth stop and no raised action in the
  dock: Add lives in the rail, Home's capture strip and the Library. The
  country, streak and profile are content on Home and You, not chrome.
  (See "The margin" for the landmark and current rules.)
- **Home** (#/) is the dashboard: a white recall stage with date and streak,
  the one sentence with the yellow mark, the blue action and its estimate,
  the compact stage map, and the daily goal on its cream margin — a ring
  with label and caption from 600px, a label + track + `14 / 50` footer band
  on a phone (or a ≤420px container). The cream margin keeps the picture
  slip from 600px. On paper under the stage: the wallet capture strip, three
  shortcut tiles (icon, action, count; the hover arrow and long labels only
  where the tile is wide enough), one progress card (this week's answers and
  days over seven bars, then the segmented mastery track and counts),
  "Recently added" (the three newest: word, sense, status, hear; the example
  stays on phones and tablets), the active roadmap and the backup nudge. The
  progress, recently added, roadmap and backup cards share a right rail from
  1200px (sticky on tall desktops); below 1200px they stack full-width under
  the stage, progress first. From 600–1199px the progress card splits the
  week and mastery into two columns inside the full-width card. The stage's
  action clones into a sticky key at ≤1023px once it leaves the screen.
- **The Library** (#/library) is the word list: title, counts, Practise,
  Add words and the quiet More-actions menu, status tabs, Filters and Sort
  (the rail search from 1024px), then one table. Desktop rows read word ·
  meaning and example · level · type · frequency · status · hear; at
  1024–1199px Type and Frequency step out, and a page narrower than 680px
  turns each row into a card. Old `#/words` links and `#/?…` filter links
  land here with their query intact.
- Activities ≤1023px hide the dock and show their own header: exit, title,
  scope, count, 4px progress. At ≤1023px the 4px progress becomes a segmented
  strip (one segment per item, binned to ≤20; current segment taller in
  `--brand-fill`) inside the same `role=progressbar` — aria values + live count
  unchanged; from 1024px the continuous bar returns; numbered steppers not used.
  Print stays a browse screen and keeps the dock.
- Phones (≤ 599px): answer buttons sit in a fixed opaque bar under the thumb;
  options stack. The fixed answer bar is retained; text actions never collapse
  to icon-only. Print swaps that bar for Download PDF + an icon-only Print,
  fixed above the dock.
- Add is two columns from 1024px: form left, a Latest words column right
  (`--add-shelf-w`, 380px; 320px once the rail takes its 240px).
- Touch targets ≥ 44px (`--tap`) everywhere — the touch-floor list in
  `system.css` sets it per control, so a new control joins that list rather
  than sizing itself.
## First run (`#/start`)

The gate is `firstRun()` in `app.js`: no profile, no words and no wallet.
Opening `#/` or `#/library` then replaces the entry with `#/start` (an empty
Home is never a place to go back to), and all chrome hides (`body[data-mode="start"]`).

- **Three short steps, one English-only screen.** Country (which carries the
  welcome on a new install), level, ready. A three-segment progress rail,
  "Step N of 3" and a Back control are the persistent chrome; the primary
  action is pinned at the panel's foot on every step and every width, above
  the safe area. The browser Back button walks the steps (one `pushState`
  per forward step, `popstate` re-renders without pushing); moving to a step
  focuses its title and returns to the top. Step 1 is the welcome — a
  promise, one lede naming the six review days, and the first real question
  — so no tap is spent on a screen that only says hello.
- **A split desk.** From 1024px the logo-blue stage is 44% (clamped
  420–640px), sticky and full height, carrying a custom flat SVG word card
  (`advice`, IPA, sense) over a log-spaced 1·3·7·14·30·60 review rail; the
  paper panel holds the steps at `--start-panel-max` (560px). Below 1024px
  the stage stacks above the panel and, once step 1 is answered, collapses
  to the brand bar so the question owns the screen. Below 1024px the credit
  and method line step aside; on a phone most of the stage padding does
  too, so the first question clears the pinned action. A short-landscape
  phone drops the art. The SVG is decorative (`aria-hidden`) — the stage
  line and the real card carry the meaning — and uses only paper geometry:
  no mascot, no gradients, no Arabic. The stage brand is the mark alone —
  the V and its gold highlighter directly on the field, no capsule and no
  wordmark; the link keeps the accessible name "VOLISH — home".
- **Country is a visible native select**, 23 English options grouped by
  `VS.REGIONS` with Clear Arabic first as a register, not a country. The
  live panel under it names the dialect and says, in one sentence, what
  future meanings will be written in; no Arabic script is displayed. Defaults
  are the saved setting, then this session's draft, then the browser
  language's region, then Egypt (A2 for level), so the action works on the
  first tap.
- **Level is six native radio cards** on one visible A1→C2 scale: code,
  name, note, and a check. Two-up from 600px (one per row inside the narrow
  1024–1199 split panel), one per row on phones. A live hint names the first
  word the level will seed and updates in place on a change, with no
  re-render and no focus loss.
- **Ready shows the actual first card**: the chosen level's first starter on
  the cream study surface — word, IPA, definition, example, speak and level
  badge — followed by the five words as compact chips. New learners get
  "Add 5 words"; returning learners get "Everything is set." and "Save and
  go Home", with the five hidden. A returning learner also has a Home
  exit on the stage. The action never promises a lesson it does not open:
  the seeds land in the library and Home opens.
- **Nothing is saved until the final action.** An unfinished choice rides in
  the session draft (`volish-start-draft`, the sanctioned exception in
  `tools/check.py`), which survives a tab restore/duplicate — not a fresh
  tab. The last action seeds the five complete starters
  (`app/data/starters.js`, offline, no AI call; every starter carries a
  ≤4-word `sense` and a ≥4-word definition ending in terminal punctuation,
  verified by `tools/check.py`) only if the library is empty; on failure it
  stays here with a toast. Returning learners seed nothing. An emptied
  library later shows one compact recovery card — Add a word, or "Get 5
  starter words" — not a marketing lesson.
- **Accessibility and fit:** step changes move focus to the new title and
  scroll to the top; the rail is a real progressbar (1–3); the level field is
  a fieldset with one legend; the dialect panel announces changes politely,
  and the live first word is its own polite status. Every focused control
  clears the pinned foot via `scroll-margin-bottom`, and all controls clear
  the 44px touch floor. Verified at 320px and 1.25× text with no horizontal
  scroll, in both themes; forced colours fall back to native controls.
  Reduced motion removes every entrance; the preview word settles on a
  change and the stage mark and rail draw once.

## The About page (`about.html`)

`about.html` is an Arabic-first static surface (`website/css/about.css`, no app JS), a sibling of the `/ar/` hub and guides generated by `tools/build_guides.py`; the marketing layer is Arabic by design and the app is English-only. Its layout: sticky paper header (centred brand row, centred section nav), a two-column
hero whose preview is a CSS-drawn mini home screen (decorative, `aria-hidden`,
so it can never drift from the real UI), numbered step cards, a six-tick
ruler, teacher specimens, a hairline feature list, a split privacy card, install
cards, a native FAQ and a tinted final CTA. Arabic headings use IBM Plex Sans Arabic;
English labels are isolated LTR islands and tap sequences use "ثم", never a
bidi arrow. Every anchor clears the sticky header (`scroll-margin-top:
120px`); no horizontal scroll at 320px or 1.25× text.

## Patterns (one contract per screen family)

What each feature does is catalogued in [`features.md`](../features.md). This
section is the design contract every screen follows; a screen that needs an
exception says so in its own comment where it happens.

### Study card and activities

- One task per screen: activity header (exit, title, scope, count, 4px
  progress), one card, one answer bar. Bars hide at ≤1023px while work is
  live and return on empty/results states, so no screen is a dead end.
- Learn's Check is a one-way fold, never a 3-D flip: the prompt sits above a
  crease, the answer is under it, and the crease is gone once the page is
  open. Until then the fold is the only control (there is no blind grade);
  after it opens, the two grades appear. On phones that answer bar is fixed
  under the thumb; from 600px it sits inline under the sheet.
- Recall (incl. 5-minute review), Quiz, Spell, Learn (Meet/Check) and Match
  share the practice desk from 1200px: `.activity.pd-desk` caps at
  `--content-max`; head, answer bar and the stage+rail slab share one outer
  edge; stage track is `1fr`, rail `clamp(240–300px)` (`--rail-w` floor,
  `--practice-rail-w`); below 1200px the incumbent card contract stands
  (660px head/card/bar, Match 860px) and the rail is absent with nothing
  task-critical lost. At ≥1200px Meet's context and goes-with move from the
  card to the rail (in-card copies hidden at desk, never both, never
  neither); Match's pair count and misses move from board header to rail.
  Gap sentence steps to `--text-2xl` from 600px; revealed word stays
  `--text-word`. **Alignment is the contract, not a preference:** at ≥1200px
  the head, slab and answer bar share one left and one right edge (their
  rects must match within 1px at every desk width), the stage text edge sits
  `--card-pad` inside the slab edge (Match's board keeps its own clamp
  padding) and Quiz feedback text shares that same edge, and the rail is a
  cell of the slab — no gap, no card of its own —
  hairline-divided sections with a sticky inner column. Below 1200px the
  same edges hold at card scale (head/card/bar share the 660px edge; Match
  860px). Any new practice view joins the desk (`.activity.pd-desk` +
  `.pd-layout` + `.pd-side`) or documents its exception in this section;
  nobody reintroduces a second top bar, a centred card track with a floating
  rail, or fixed frame heights.
- Every study face (the Learn sheets, Meet and the opened Check answer)
  shares the cream `--paper-card` and one edge, composed like a notebook
  page. The surface is one shared class,
  `.study-surface` (`paper-card`, `--line-strong`, `--r-lg`, `--shadow-1`,
  padding `--card-pad`, width `--card-max`): Learn's Meet sheet and the
  opened answer under its fold, Quiz's question, Match's board, and the
  Recall / Spell / Speak / Use-it cards all wear it. A study face never wears the white `.card` — that was the split
  that made Recall feel like a different app. Match alone opts out of the
  660px cap through `--activity-wide` (860px) on its wrapper. No notes, traps or tips sit on the
  card face itself — teaching lives in the feedback after the answer. Foot
  copy is never under 13px, and the fixed phone answer bar never covers the
  card's foot. From 1200px inside the desk slab the study face is flat — no
  border, radius or shadow of its own; the slab declares elevation once
  (`--line` + `--shadow-1`). This includes the desk rail: no trap is shown
  pre-answer at any width; Spell's traps stay in post-answer card feedback.
- **Use it** is a page in the same 660 column (top-flow in every state,
  never centred mid-screen; shadowless — hairline and `--r-lg` corners
  only), so header, card and bar share one edge: a meta run (level ·
  type · frequency), the marked
  headword, hear/IPA and definition, a hairline, then "Write one sentence
  about your own life." with its "Use … in any form. Four words or more."
  line, the box, live checks as you type (the word used, the four-word
  count — a green tick when met, a hollow dot while not, never red),
  "Try it with" chips that insert at the cursor, and the grammar switch
  row. The "Mistakes Arab learners make with …" disclosure is attached
  directly under the sheet as a closed footnote row (no gap, no second
  rule — the sheet's bottom edge is the line; its text sits on the
  sheet's text edge) — the editor face carries no example and no traps.
- **Use it, marked:** the same sheet flips from `--paper-card` to
  `--surface`; a mistake turns its **top edge** and title red — the
  documented orientation exception to "one red edge" (Use it keeps its
  bar under the sheet, so the red reads at the top, where the eye lands). A
  pass stays ink, with no red. "You wrote" keeps the learner's ink with
  the wrong fragment struck through (`.pen-wrong`); "Say it like this"
  carries the green tick and, when a trap's fix itself passes, "Use this
  sentence"; one `--note-soft` teacher's note ("From your teacher") holds
  every explanation and, when the sentence is keepable, Keep it anyway
  inside it. The fail bar is Try again + Next — Next there advances as a
  skip — and a pass bar is Next only.
- Every activity ends through one factory (`VS.ui.summary` /
  `emptyActivity`): results and empty states share one anatomy.

### Phones first

- Nothing scrolls sideways; an input never widens its page; textareas grow
  with their text and never resize by hand.
- Choices never hide off-screen: the status filter scrolls in its row with an
  edge fade that shows only while more is off-screen.
- Week strips shorten "Today" to "Now" at ≤360px so seven labels never
  collide.

### System states: loading, offline, not found

- Boot is a true splash, not a blank page and not a screen you must get
  through (`app/page.html` + `.boot` in shell.css; full contract and
  constants in [SPLASH.md](SPLASH.md)). It is a fixed, opaque overlay
  above the app: no CTA, no skip, and the app underneath is inert until
  release. It never fakes progress — the 1·3·7·14·30·60 timeline is a
  one-shot brand motif built from the real review days, while the status
  line reports the actual boot stage (opening → words → plan → ready).
  A first open plays the full film (the name is written with a gold pen
  tip, status line in by ~1.80s, last timeline node by ~2.17s), holds a
  1.8s minimum, then reveals: the highlighter sweeps under "easy", a blue
  disc grows from the logo, and the first screen is already rendered and
  laid out underneath. A warm open (the theme mirror says this browser
  has opened VOLISH before) is the lockup with the name written once in
  240ms, 300ms minimum and gone by 560ms. `prefers-reduced-motion` keeps
  the finished lockup and the real status line and uses one 160ms fade,
  no film.
  The controller's hard deadline is inside the 3.5s cap: if the store is
  not ready it reveals the app's own `#appLoading` state instead of
  trapping anyone; a boot that throws fades the splash and lands on the
  shared error screen. Every path clears the overlay and leaves focus on
  `#view`. A boot failure, a lazy screen that fails to load, and an
  unknown `#/…` address all share the same `.empty.system-state`
  anatomy: say what happened, reassure that words are safe, offer a way
  home — never a dead end.
- Server-level misses are `404.html` (GitHub Pages serves it at any depth,
  so its links are absolute and its CSS is inline: it must render even if
  every asset fails) and `offline.html`, the service worker's last
  fallback for an address this device has never opened. Both are
  `noindex`, stay out of the sitemap and discovery files, and carry
  English copy only.
- The in-app 404 (`VS.views.notfound`) names the address as typed and
  aims the primary action at the learner's place: first run → Start,
  otherwise → Library.

### The word page (`#/word?id=…`, a two-register study page)

- A full page route, not a dialog: Back returns through history
  (`VS.backOr`), and the learner keeps their place anyway — browse scroll
  places are captured trailing-edge (`sessions.js` `trailingCapture`,
  flushed on pagehide before the save debounce), so the final position —
  the top included — is never dropped; a reload restores the true last
  place. Focus returns to the triggering row through a one-shot token
  (`VS._wordReturnFocusId`) consumed by the library/pairs mount.
- The page is the canvas, not a sheet: no `--surface` frame, no radius,
  no shadow, no separate panel around the hero. The page centres at
  `--word-page-max` (1120px) in the shell; below 600px it goes full-bleed
  and keeps `--word-pad` (20px) at the sides. One Back row opens it.
- Editorial order: the hero masthead, then a sticky running head, then the
  two registers. The hero is the word's front page: `.mark` headword at
  `--text-word` × 1.35 with the spelling face, a 44px hear button and a
  quiet Slow, the sense, then one plain fact line — status dot + state,
  IPA with stress dots, type · level (bold, in its `--lvl-*` colour) ·
  frequency, and "Tricky" as plain text when it applies. "In Arabic" is
  the hero's other masthead fact: a 240px right column from 1200px, a
  hairline row under the meta line below it. Actions follow: one primary
  "Practise this word" (the word-scoped menu), tonal Edit, "Fill in with
  AI" only while fields are missing, and a 44px More actions menu at the
  page's far edge (Card image, Share, Delete last). The spelling flag
  (`VS.ui.checkLine`) sits under the actions.
- The running head is the page's spine: a 52px sticky bar with the word,
  the chapter links (one `aria-current="location"`, scroll-spied at a line
  45% down the viewport) and, only after the hero has scrolled away, the
  hear button and a compact Practise menu. Until then the tools are
  `display:none`, `aria-hidden` and `inert`, so two primaries are never on
  screen and nothing hidden can take focus. "Your memory" is the last
  chapter link below 1200px; at 1200px it is hidden because the cream
  register is already beside the dictionary. On a phone the bar becomes
  two rows: the word with hear/Practise, then a horizontally scrolling
  chapter list that keeps the active link in reach without moving the
  page. Chapter links scroll the page, never the address (the router would
  read the hash as a route).
- From 1200px the spread is a 1.35 : 1 two-register page: the dictionary
  register reads down the left (with a 48–64px gutter between the
  registers); the cream memory register (`--paper-card`, one inline
  `--line` edge, 24px inner padding) starts on the same top line and holds
  what the learner has made of the word. Its head is quiet — "Your memory"
  and the added date, level with "Meaning" — and its colophon pins the one
  forward fact, "Next recall", at the foot so the cream field never ends
  in dead space. Below 1200px the spread is one column and the memory
  register becomes a full-bleed page section after the dictionary
  chapters.
- Chapters carry the hierarchy, not cards: Meaning, Example, Mistakes to
  avoid, Remember, Words around it, Sounds, each with a 20px title, one
  hairline between chapters, and a comfortable reading measure. Every trap
  source merges into one Mistakes to avoid chapter in the AVOID/SAY
  pattern (struck AVOID, SAY in ink); the example keeps the dictionary
  italic voice. The cream register's sections are Where you met it, Your
  sentences, Recall, and Note and tags. Its note is a ruled field on the
  cream (no white card); tags are slips in the margin (the `#` is the
  shape), with the inline add-tag form; Recall keeps the shared 26px ruler
  with its 1 · 3 · 7 · 14 · 30 · 60 path, score and reset. Empty chapters
  keep one order: `No definition yet. Add a definition`, `Find a meaning`,
  `No example yet. Add an example`, then `More examples`.
- Order is importance: Meaning and Example come before anything about the
  learner's memory, and Recall/progress never sits above Meaning, Example
  or Mistakes. Languages are separated by whitespace, not rules.
- Below the page, Previous/Next word follow the list the learner came from
  (captured at open) as page-style links with the neighbour's word, then a
  quiet H/P/E/←/→ shortcut line on fine pointers only.
- Edit and the quick AI panel replace the study page's body in place: the
  running head and the Previous/Next footers go away (they describe a page
  that is no longer there), Back stays, and the page returns with the
  keyboard on the control that opened it. Delete sits last in More
  actions and turns red only at the final confirm. The page arrives with
  the shared `.view-enter` lift; reduced motion removes it.
- Print drops the running head, the actions, the toast, the footers and
  the cream, keeps the two registers in one reading column, and avoids
  breaking a chapter across pages. Forced colours keep the highlighter,
  the ruler and the status dot meaningful.

### The word lookup page (`word-pop.js` / `selection-pop.js`, D-019)

- A full page (`#/lookup?…`) for a tapped word (`.tap-word`, any Latin
  token — one letter included — with a faint `--line-strong` hairline
  underline that turns solid `--brand` on hover and `:focus-visible`,
  solid system colours in forced-colors) and for a
  selection after its Translate tap (see the bar below): headword (plus
  its IPA when a known word already has one),
  Listen, Copy, then flat labelled sections divided by 1px `--line`
  hairlines — no nested panel. **Translation** carries the Arabic gloss
  as the primary line (`lang="ar"`, RTL, `--font-arabic` at
  `--arabic-scale`, letter-spacing 0), from the same sense whose
  definition shows below, so the gloss matches its part of speech; when
  that sense carries a type the label is POS-aware — the type renders
  in Arabic ("Translation · اسم"), never as English grammar jargon;
  an unmapped type omits the suffix (plain "Translation"). Opening the
  lookup is the request, so no second tap hides it. **Meaning**
  follows with the English definition secondary (primary when there
  is no gloss) — main sense only: alt senses and example aids are
  not rendered (founder simplification; learning lives in
  wallet → library); loading and error states sit flat inside Meaning.
  The page arrives with the shared `.view-enter` lift. One alignment
  system: every section shares the page's `var(--s-3)` inset, each hairline
  sits `var(--s-3)` from the content above and below, and alignment is
  language-zoned — Translation is an RTL zone (label and gloss
  start-aligned right), Meaning and the headword are LTR (start-aligned
  left), so switching languages never shifts the insets. Keep in wallet stays the one
  footer choice in the full tier — and it stores the English word (+
  where you met it) only: gloss and definition are lookup display,
  filled later at Add-to-library time.
  When a lookup cannot complete — or no gloss exists — the lookup page
  shows a short Arabic help line under the simple English message (inside
  Meaning, box-announced; the success announcer stays silent there).
- Selection is two-step: a persistent bar (`selection-pop.js`, one
  singleton row anchored above the selection) offers Translate (text
  button), Listen, Copy, a Keep/Open slot and Close for full selections
  (1–5 words, ≤80 chars) — no lookup fetch happens until Translate is
  tapped, which navigates to the lookup page. Compact (6–20 words or
  81–300 chars) and field (inside an input, textarea or editable region,
  fine pointer or keyboard only) bars carry Listen + Copy + Close and a
  one-line hint only — no page ever opens for them; longer or Latin-less
  selections show nothing. The bar moves no focus; Translate navigates,
  which focuses the page's headword like every page. A press inside the
  bar never collapses the selection it anchors to, and an explicit dismiss
  holds that exact selection until it changes or collapses. Failure
  states (offline, not found, meanings switched off) keep simple
  action-first messages inside Meaning, with Listen/Copy/Keep usable.
- Graded pre-answer faces (`data-no-lookup`: Learn fronts, Recall, Quiz,
  Spell, Speak, Use it, Match prompts) never open it — tap-words there are
  inert and selection is suppressed. Teaching and post-answer faces keep
  the full lookup page.

### Add words (`#/add`)

- Three quiet doors on one page: Type (always on screen), From text, With
  AI. A CSV/TSV is not a door here — list import lives in Backup & export,
  linked from this page's foot.
- The AI flow is a checklist, not a form: only the current step is open;
  copying or opening a chat moves to Paste, a paste that parses at least one
  word moves to Check, and typing never moves steps by itself.
- One card per meaning in every prompt. `sense` is required (two to four
  English words) and never blank beside a headword; a dash (`—`) means
  "nothing honest to say", never an empty field for the AI to fill.
- Copy is never a dead end: Clipboard API, then the selection fallback, then
  a manual sheet with the prompt selected plus Try again. Nothing writes
  into the learner's answer box. The install invitation never appears here.

### The wallet (`#/wallet`)

- Words saved for later — typed here or kept while reading — are unscheduled
  and never mixed into recall scopes or counts.
- A capture bar across the top (the word slot, the "Saving to" picker and
  Save in one grid row from 1024px; stacked rows below, so the field is
  never starved at phone or 600px widths), then the folder chips sharing a
  row with the wallet search. The current folder is the solid logo-blue
  reversal, like every other current place.
- One slip per word in a two-column grid from 1024px (one column below):
  its number and folder tag on a top row, the word large with copy and
  speak, its English "Meaning" (definition) when known, the
  where-you-met-it sentence in a mark-soft block with the word marked
  (long sentences clamp to three lines behind "Show full sentence"), its
  source lead and saved day; two doors (Make with AI, Add now) and remove.
  Add now carries the tonal brand treatment; Make with AI is the plain
  secondary door, and the bulk AI actions (the bar's and the capture
  foot's) stay tonal, never the page's primary.
- English is looked up only when Auto-fill is on (and online). Clear asks in
  the confirm sheet, names its scope in the title, and clears only what is
  on screen.
- Search is always visible in a non-empty folder (`/` focuses it, Esc or the
  clear button empties it at once); sort and the quick-filter chips are
  in-memory only — never in the URL, and sessions' browse-signature base is
  untouched (the wallet appends sort and filter locally).
- Tick slips to act on them together from the bulk bar, one Undo per action;
  the capture bar's "Saving to" picker overrides the folder on screen until
  its folder is gone, then falls back silently.

### Paths (`#/paths`, `#/paths/<id>`, `#/today`)

- **Browse is a chooser, read-only.** Title, hint, filter chips (All,
  the five level routes, Exams, Work), then — when the learner's
  Settings level has a roadmap and the filter admits it — one featured
  stage card, and the grid of the rest (the featured roadmap never
  appears twice). Choosing happens on the detail page, where the plan
  is already on screen; there is no level picker here, because the
  level already lives in Settings. Cards carry the level badge (or a
  plain badge for exams/work), the promise, its week count at 45
  minutes, a neutral **Free** label and one "View roadmap" link. No
  skill bar on browse cards: a bar with no legend is decoration, and
  the split earns its place on the detail page instead.
- **Colour contract.** Green is completion only — a done task, a done
  day, a finished phase. **Free is neutral ink on `--note-soft`**, never
  green (it is a property of the roadmap, not a reward). No yellow
  anywhere: yellow stays memory, and a roadmap is the app talking. Blue
  is never a tint: solid `--brand-fill`/`--logo-blue` only for the one
  primary action, the selected minutes chip, the current phase node
  and today's week cell; everything else is `--surface`/`--surface-2`/
  `--note-soft` neutrals. The featured card is the pinned stage
  (`--hero-bg`, `--r-hero`, white button on blue) — the one stage spend
  on the page.
- **One primary per state.** Browse: the featured card's button (grid
  links stay quiet text links). Detail: the plan card's single action —
  "Go to today's roadmap", "Start this roadmap" or "Resume this
  roadmap". Today: the current task's Start, and only once all four
  tasks are done does "Finish today" take the primary (the finish
  button is a plain disabled button before that, so two solid blues
  never share the screen). Mark-done is always quiet.
- **Detail layout.** On a phone the plan card sits full-width right
  after the intro — the commitment and its numbers come before the
  long content, and there is deliberately **no sticky bottom bar**:
  a sticky call-to-action would spend a second accent over the whole
  scroll and fight the dock for the thumb zone. From
  1024px the plan becomes the sticky right rail (300px) beside the
  sections, the practice/Home two-column pattern. Phases show their
  week ranges at the *selected* daily minutes, so turning the minutes
  chip re-plans the whole page in one render.
- **Today** opens with three stats (streak, day, week), then the week
  strip and the tasks. The strip is one accessible list: a done day is
  a green check, today is the solid blue circle, a rest day a neutral
  `--note-soft` circle, and every cell speaks its state in sr-only
  text. Tasks are explicit — the learner opens the resource, comes
  back, and taps Mark done; nothing is inferred. Sunday replaces the
  tasks with the check-in card. All counts, streaks and the projected
  finish come from `core/paths.js`; the views draw, they never compute
  a second time.

### The margin

Navigation is the margin of the study desk, not a strip laid over the page.
There is no global top app bar at any width: the brand lives at the rail's
head from 1024px and in Home's masthead below it, and the country, streak
and profile are content on Home and You rather than chrome.

One primary nav per band — exactly one exposed "Main" landmark and one
`aria-current="page"` at every width and mode, with one stated exception:
an activity below 1024px carries its own head and no `aria-current`
anywhere (see the table). The hidden projection is `display:none` **and**
rendered without `aria-current`:

| Mode | <1024 | ≥1024 |
| --- | --- | --- |
| browse | the dock owns current; You owns `#/more` and every page with no dock stop of its own | the rail owns; search lives in the rail |
| activity | its own head; dock hidden | the rail persists; nav chrome stays |
| read/article | the dock persists | the rail persists |
| start / splash | all chrome hidden | all hidden, **no rail offset** |

- One list draws both projections: `VS.NAV` in `app/js/core/nav.js`. Each
  item carries `id`, `label`, `icon`, `route`, `count`, `group`, `youGroup`,
  `external` and `dock`; counts read live from the store; a route may be a
  function (Community) and a few doors reopen the learner's last context
  through `VS.sessions`. There is no `#/explore` route: Explore is a group
  heading whose items link the Articles and Votube pages themselves.
- **The rail (≥1024px).** Fixed at the inline start, `15rem` wide, the
  page's own paper with a hairline at its edge. Top to bottom: the wordmark,
  the outline Add words action, the search field, Home, Study (Practice,
  Recall, Learn new words), Your words (Library, Wallet), Explore
  (Articles, Votube), then Settings pinned at the foot above the profile
  card. The current place is the one index card pulled forward from the
  stack: a solid logo-blue fill (`--rail-current`), white icon and label, an
  8px radius and the 2px paper gap between rows. It is the only filled
  object in the margin; hovering a row paints `--rail-hover`, never a pale
  blue. Add is an action, not a sixth place: it takes the blue fill only
  while the learner is on the Add screen. The profile card names the
  country and the day's streak (level rides in its avatar), opens You, and
  takes the blue fill on `#/more`; it stands down where a rail row already
  owns the screen (Settings) or the Add row does (Add).
- **The search.** It lives only in the rail from 1024px and mirrors the
  Library's `q`: typing and submitting opens `#/library?q=…`, and the field
  shows the current query. `/` focuses it (or the Library's own field when
  one is on screen); below 1024px `/` opens the Library and focuses its
  search after the render.
- **The dock (<1024px).** Five stops — Home, Library, Practice, Wallet, You
  — fixed at the bottom edge: 60px tall on phones, 64px on tablets, with
  the inner row capped at 520px so a tablet reads as one thumb-wide rail.
  Active is a solid blue icon tile and a heavier ink label, plus
  `aria-current`; never colour alone. The only badge is Practice's due
  count, in highlighter yellow, because yellow means memory. There is no
  floating action button and no raised stop: Add lives in the rail, Home's
  capture strip and the Library.
- **You (`#/more`).** A real page at every width, the dock's fifth stop and
  the rail's profile card. Its `h1` is You; it opens with the learner's
  identity (level, country), three numbers (words, due today, day streak)
  and the one primary Add words action, then the places the margin does not
  hold as grouped index cards — Plan (Paths, Progress), Explore (Articles,
  Votube), App (Settings, Share, Backup & move) and VOLISH (Community,
  About, external) — from each item's `youGroup`. Rows are at least 56px:
  icon tile, label, count where the item has one, and a chevron (the
  external mark for doors that leave). The page closes on "Your words stay
  on this device." Settings is both a rail row and a You row; there is no
  More redirect at any width.
- **Current families.** The activities keep Practice current; `#/library?…`
  keeps Library and `#/wallet?…` keeps Wallet; on the rail Articles and
  Votube carry their own items (the article and Votube channel/watch pages
  included). The dock has no stop for them, so its You stop stands in
  there, exactly as it stands in for every other page with no dock stop of
  its own — Settings, Share, Backup & move, Progress, Paths, Today, Pairs
  and Add. On the rail the profile card owns `#/more` and those same
  stopless pages, with one exception: Settings keeps its own row current
  and the card stands down, so only one thing is ever filled.
- **Counts** ride on five items: Recall shows `totals().due` in the
  highlighter (yellow means memory); Learn new words shows today's
  allowance left, capped at the unlearned queue; Library shows
  `totals().words`, capped at `99+`; Wallet shows `wallet().length`;
  Articles shows `VS_ARTICLES.length`. The dock carries only Practice's due
  count, so the shelf never turns into a dashboard.
- **Band crossings.** The two projections are one list and one focus
  contract: resizing across 1024 re-renders the newly visible nav, moves
  focus from the hidden nav's destination to the same destination in the
  visible one, and leaves `#view` focused if the item has no counterpart.
  Focus survives a re-render by `data-nav-id` (capture/restore), so a live
  count updating never drops the keyboard.
- Print & PDF stays in the Library's More actions, and Tricky words / Words
  you mix up stay on the Practice page — neither moves into the rail foot
  or the You groups.

### The Practice page (`#/practice`)

- Practice is a **page**, not a popup: the rail's and the dock's Practice
  doors are ordinary links to `#/practice`, carrying `aria-current`
  while the learner is on the page (and during the activities, as
  before). Back leaves it like every other page; there is no scrim,
  no dialog and nothing to dismiss. The Library's list-scoped
  "Practise" menu and Home's shortcuts keep their own direct links
  unchanged. The rail's Study group links Recall and Learn new
  words directly; this page remains the door to today's modes and
  scopes.
- A full-frame page on the standard `.page` frame (content-max +
  gutter, so its edges sit on the same lines as every other page —
  a centred narrow column read as inset content) on the page's own
  `--paper`; every card inside it is `--surface` with a `--line` edge
  and `--r-lg` corners (`--r-hero` never appears here). From 1200px
  the next step spans the frame and Focus on becomes a sticky
  `--practice-rail-w` right rail beside the tiles (Home's two-column
  pattern); below that everything stacks in order. It scrolls with
  the window and arrives with the shared `.view-enter` lift.
- Built from live store data on every render (`practiceData()` in
  `views/practice.js`): the header says
  `"{due} due · {learnable today} new words left today"`, where the
  learnable count is today's allowance left, capped at the unlearned
  queue — never the bare allowance.
- **One primary action, in a fixed chain.** The "Next step" card
  spends the page's one solid blue button: recall what's due
  ("You have **9 words** to recall." with `.mark` under the due count —
  the page's only yellow), then learn today's new words, then
  practise today's words, then "You're done for today" with no button
  at all. Its quiet line names whatever follows ("Then learn 4 new
  words and practise today's 6 words."). Two tiles follow — Quick 5 and
  Learn new words (`"{n} left today"`) — stacked with chevrons on a
  phone, two columns without chevrons from 600px.
- **"Practise today's words"** is a tile grid (2 columns on a phone,
  3 from 1024px): Quiz, Spell, Match, Use it, Speak. Each tile carries
  one honest status — "Up next" for the first unfinished Quiz → Spell
  → Match step (never two), "Done today ✓" when `doneToday` says so
  for today's words, otherwise a short hint ("Write a sentence",
  "Say it aloud"). Match hides below two of today's words and Speak
  hides where Speak is off or the browser cannot listen. Statuses
  stay ink, never green: green is right/wrong only.
- **Focus on** is one card of hairline-separated rows (Tricky words,
  Words you mix up, Your whole library) with plain-ink counts — never
  yellow. Tricky words and Your whole library name a scope, so their
  rows open the mode choice in place (`#/tricky/<mode>` /
  `#/all/<mode>`, the same five modes filtered per scope); Words you
  mix up links straight to Pairs (`#/pairs`).
- An **empty library** folds every section away into one compact card
  (Add a word / Get 5 starter words, the Library empty card's doors).
- Motion: the shared page lift only; tiles and rows sink 1.5% while
  pressed, landing instantly under reduced motion (the global 1ms
  collapse). The primary action's
  accessible name carries its count.

### Match and Quiz

- Match: the board never jumps (option counts are fixed per screen size);
  a mismatch teaches the difference between the two words.
- Quiz: question and options share one cream-paper board across four
  question shapes. Every answer reveals the full word, and a wrong pick
  shows what that picked word means — the difference is the lesson.

### Share (`#/share`, `#/shared`)

- One screen sends and receives; received links open the received list
  directly. Send by link, QR, message or CSV (up to 200 words); the payload
  carries only dictionary fields the sender chose — never notes or the
  sender's own sentences.
- Share-the-app is its own sheet of brand-mark channels. The community door
  (one WhatsApp group) is always on Home once the library has a word — no
  dismiss, no cooldown, so every newcomer sees it — and permanently in
  Settings and the You page's VOLISH group, never as a popup.
- The Share page also gains a "Shared with you" door to
  `#/wallet?folder=shared` and a "Share VOLISH" button opening the
  app-share sheet.

### Articles (`#/articles`)

- A plain, left-aligned editorial column with generous leading and its tools
  pinned above the sheet. Word buttons are not tab stops — a novel-length
  article would be a thousand stops — but tap/click still opens the word.
  Size, face, lead and highlights are the learner's (`Aa` reading prefs).

### Votube (`#/votube`)

- The Library stays the one word list. Votube is an Explore satellite like
  Articles — in the Explore group (rail and You page), never a dock
  stop, no chrome count, never the hero stage or yellow.
- Feed: one section per channel — newest unwatched lead, watched quiet
  in ink-3; yellow stays memory-only.
- One channel page (`#/votube/channel/<id>`), then a full-page watch
  (`#/votube/watch/<id>`) in read mode: façade player, no autoplay;
  "Watch on YouTube" stays beside the player — the way out for videos
  YouTube will not play inside Votube. The video's description sits
  under the player; only safe https links are kept.
- Add a channel by pasting a handle or link: it saves instantly on
  this device — with Votube off or undecided too — and is checked in
  the background afterwards; a pending handle migrates to its UC id
  once resolved. Subscriptions and watched stay on-device.
- Every channel sits on the channels page (`#/votube/channels`):
  search, each channel's state, retry and remove. Channel tiles show
  the channel's picture when it was fetched, with the initial as
  fallback.
- `votubeOnline` gates the feed check: `ask` (neither On nor Off
  pressed), `on`, `off` — the owned reader worker
  (`workers/votube/`, free plan) fetches the channel's public feed;
  Settings says what it can see. Off shows only what is already saved.
- Layout: lead card stacked below 600, horizontal from 600; channel
  grid 1 → 2 → 3 columns at 1024; the watch rail (`--votube-rail-w`)
  stacks below 1024.

### The card studio (`#/image`)

- Reached only from a word's card ("Card image"); it is in no nav or tab.
  Dictionary fields only — never the learner's notes or sentences.
  Square or story, Daylight or Lamplight, editorial typography, branding,
  and a QR that opens the whole entry ready to add. Canvas faces are
  Instrument Serif (the written word), Newsreader (body/label,
  unchanged by the font restructure), Caveat (hand asides), Aref Ruqaa
  (Arabic poster), Atkinson Hyperlegible Next (display/postmark) and
  Noto Serif (IPA).

### Confirmations, profile, reset, install

- Loss asks in `.confirm`: the title names the exact scope, and destructive
  reads red only at the final button. Never the browser's `confirm()`/
  `alert()` — they block the page and cannot be styled.
- The profile chip (level + dialect) opens one sheet from the bar's
  country control (from 600px) and the avatar,
  Settings and first run alike — one place to change who the AI writes for.
- Start over lives in Settings and Backup & export: backup first, then type
  RESET. The install invitation and update bar float above the dock,
  never over a primary button, and never inside an activity or on Add.

### Settings (`#/settings`)

- A study-desk index: every section open in a white hairline card, rows
  label-left / control-right. From 1024px a sticky rail carries a live
  one-line summary per section (`aria-current="location"` on the current
  one); below it a horizontal chip strip jumps instead (`aria-pressed`).
  A jump scrolls to and focuses the section heading — no re-render.
- Binary prefs are switches (`.switch`); multi-way prefs and tri-state
  ones (Grammar check, Votube feed: ask / on / off) stay segmented.
- Sound opens with a full-width hear preview (a speak button, so the
  current voice, speed and recorded choice are heard before changed).
  Look opens with the study-surface preview (`.mark` word; the IPA line
  only while Pronunciation is on), theme thumbnail cards, and the accent
  circle swatches.

### Mixed direction

- The interface is English/LTR built on logical properties; learning is
  English immersion, and the app-supplied Arabic displayed is the
  Library word card's "In Arabic" field plus the Arabic primary line
  inside the lookup page when the learner opens it (D-019, including its
  short Arabic help line when a lookup fails) — exactly those two homes — set RTL at `--arabic-scale`
  (×1.12): line-height 1.7 in the app, 1.75 for guides body and 1.40–1.50
  for headings, letter-spacing 0 always — positive tracking breaks
  joining. The learner's own Arabic text (notes, typed Arabic) renders
  RTL the same way, and a quoted Arabic word inside English sits on a
  small soft chip so both directions read correctly.
- The font stacks are bidirectional, set by field rather than by a
  `[lang="ar"]` override (attribute selectors lost on specificity to the
  Latin stacks they meant to replace): `--font-word` puts IBM Plex Sans
  Arabic after Atkinson so Arabic runs in mixed English fields render in
  Plex, and `--font-arabic` puts Atkinson after Plex so Latin strays in
  Arabic runs render in Atkinson.
- The studio's canvas faces (Instrument Serif, Newsreader, Caveat, Aref
  Ruqaa, Atkinson display/postmark, Noto Serif IPA — see The card studio)
  are the intentional exception: they set the exported artifact, not the
  UI (Atkinson Hyperlegible Next / IBM Plex Sans Arabic).

## Motion (`app/css/motion.css`)

Motion shows what just happened and is over in under a second — with two
documented exceptions: the boot splash (a true boot sequence, 1.8–3.5s,
[SPLASH.md](SPLASH.md)) and the celebration rain tiers (see Celebrations
below), which fall 2.3–3.2s per piece with a gentle sway and flutter —
tier 2 gone by ~3.9s, tier 3's last wave by ~4.3s. Everything else is
still under a second. Four durations
and one easing, from `tokens.css`: `--fast` 140ms (hover, press),
`--base` 240ms (opening, leaving, answering), `--slow` 320ms (a screen
arriving), `--draw` 560ms (the highlighter and meters), all on `--ease`.
The splash is the one scripted exception: its beat sheet is the
`--boot-*` group (see [SPLASH.md](SPLASH.md)), and its fades are `linear`.
**Text you are about to read never fades in piece by piece** — the screen
fades in once, and only marks that carry meaning draw. Nothing
animates layout: only opacity and transform move (the highlighter's
`background-size` and the mic's shadow are paint-only). No *animated* blur:
the only blurs are static backdrop tints (the studio veil).

| Moment | Animation |
| --- | --- |
| A new screen | one 240ms fade (`.view-enter`, opacity floored at .4; no lift on the screen itself — small blocks settling into a live screen keep theirs) — or, on a drill-down where the View Transitions API is available, an opacity-only root crossfade at the same 240ms (`forward`/`backward` types from the hash history; no directional drift, because the root snapshot includes the persistent rail and dock and sliding them reads as a jump; never wrapped around lazy loads, dialogs or re-renders, and suppressed under reduced motion). Switching between the primary places (Home, Library, Practice, Wallet, Progress) skips the View Transition entirely: capturing the old page leaves the tap unanswered, and a tab must answer in the same frame — the pressed tab's current state is drawn before any transition starts, and the fade alone carries the switch. A navigation that restores a saved scroll place applies it before the new snapshot is captured, so the reveal never jumps from the list top to the saved place. Re-rendering the same screen drops the class first, so typing, filtering and answering never replay it |
| Home on arrival | streak chip pops, goal track fills; the chips are already still. Crossing the daily goal or moving the streak pops once (`.is-just-done` / `.is-fresh`, compared against the previous strip) |
| First run | view-enter fade; one 240ms settle per step; the preview word and badge swap 240ms; the stage highlighter and review rail draw once on arrival; reduced motion removes it all |
| A new quiz question | question and options settle in together (`q-fresh`, the `.view-enter` lift) |
| A new spelling or recall card | card settles in (`spell-fresh`, `recall-fresh`); in Recall the next card enters from the side just answered (good/easy from the right, again from the left). Match's next board and Speak's next word enter the same way, once |
| Learn fold | the answer settles down from the crease (240ms, opacity .4 → 1, 6px); one-way, never a 3-D flip. Reduced motion opens it in the same frame |
| A new word | highlighter draws in (560ms) |
| Study card answered | card flies right (know) / left (learning); swipe on phones |
| Right / wrong | pop / shake; the option's icon pops |
| Streak of right answers | combo badge pulses |
| Results | arrive with their screen; the title's highlighter draws and a milestone block pops. A perfect retrieval round of 8-19 gets sound and a block only (tier 1, no rain); rain (tier 2) is only for an exceptional perfect round of 20+, a first completed Learn session, a first mastered word, or mastered 25/50; tier 3 waves for mastered 100+. Match perfects never qualify; a mastery rain can still fire after a Match round because it rewards the mastery, not the Match. |
| Sheets, menus, opened rows | sheet lifts from the bottom edge, a menu scales from its trigger, a row body fades down |
| Practise / More actions opens | the page dims behind one scrim while the rail and dock stay live; the menu is the only paper in the light |
| An AI answer arrives | its closed rows cascade 24ms apart; opening one fades its fields down |
| A word is deleted | the row fades out for 170ms before the list closes the gap |
| The share sheet | the same bottom-edge arrival as every other sheet |
| Charts and meters | bars rise from their base with a capped 40ms stagger (first eight); the week milestone track and every progress/goal bar grow by `scaleX` — never by `width` |
| Boot splash | the tile settles, the V and the gold highlighter draw, then **VOLISH is written** left-to-right with a gold pen tip, the tagline settles, and the log-spaced review motif (1·3·7·14·30·60 days) draws once with its nodes; the status line reports the real boot stage. On release the highlighter sweeps under "easy", holds 450ms, a blue disc grows from the logo and the overlay fades (160ms); the first screen is already underneath. A warm open is the lockup with the name written in 240ms (300–560ms); reduced motion is the finished lockup, the status line and one fade |
| A nav switch | the newly current card lands once (240ms, 0.985 → 1, `card-land`); a due count that changed pops once; no sliding indicator |
| Presses | options and tiles sink 1.5% while held, nav icons 6%; the hero arrow leans on hover |
| Speak | the mic pulses only while it is listening — the app's one loop once the splash is gone |

The screen entrance (`.view-enter`) runs `view-in` with no fill mode. `both`
would leave the final transform on `.page`, create a stacking context and trap
the fixed Practise / More actions scrim below the rail and the dock. A future
entrance that needs a fill uses `backwards`, never `both`. Where a View
Transition runs instead, `.view-enter` is stripped for that render (the
snapshots would otherwise freeze it) and the fallback path is unchanged.

`prefers-reduced-motion` sets every animation and transition to 1ms and every
delay to 0 (`base.css`), so nothing is still waiting to start after the screen
is already visible.

### Celebrations

Celebrations are delivered only in summary blocks and in the home strip —
never mid-activity, never as a floating card over work in progress. Tier 1
(small) is capped at 3 a day; tier 2 rain at 1 a day, by priority, never
stacked. The 1/day tier-2 cap binds session events (perfect/first-Learn
via `mediumDate`); mastered milestones are exempt — once-ever, finite
thresholds. Celebration copy is English only — the learner lives in English
from first tap to celebration (founder ruling, 2026-12-09); the Arabic
meaning is shown in the Library word card's "In Arabic" field and the
lookup page when opened — those two only — never in chrome. The
Celebrations
setting gates the rain and the celebration
blocks; a mastered milestone's information still shows,
only its rain is off.

The rain falls gently and evenly: mixed pieces — strips, dots and
squares at varied sizes and opacities (depth-driven) — each fall
2.3–3.2s with a gentle sway and flutter on translate/rotate keyframes
(motion.css §7), distributed evenly across the viewport width with edge
clamping and per-piece `--d`/`--sway`/`--o` set in `shared.js`. Negative
delays at a 0.85 factor pre-populate the screen, so it is already raining
at the first frame — transform and opacity only, opacity ceiling 0.85.
Tier 2 is 84 pieces in two sub-waves (42 + 42, staggered 600ms), the
last gone by ~3.9s; tier 3 is three waves of 45 pieces (135 total),
staggered 0/500/1000ms, the last gone by ~4.3s.

Two inherited exceptions are documented here pending a redesign, not
introduced with the celebration tiers: the confetti layer sits at
`calc(var(--z-dialog) + 10)` — 70, above the dialog layer at 60 — and
every third strip (3n+1) is `--good`, against the rule that green/red are
only for right/wrong. Both pre-date this system; fix them together,
deliberately, not by accident in a tier change.

## Files

`tokens.css` → `base.css` → `shell.css` → `components.css` → `overlays.css` → `forms.css` → `word-bits.css` → `ai-bits.css` → `views/*.css` → `motion.css` → `celebrate.css`
→ `system.css`. Screens combine components; they never restyle them.
