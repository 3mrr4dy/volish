# Design - Patterns: Add, Wallet and Paths

Part of [DESIGN.md](../DESIGN.md) - start there.

### Add words (`#/add`)

- Three quiet doors on one page: Write, From text, With AI. The app's
  segmented control swaps one open chapter; a CSV/TSV is not a door here —
  list import lives in Backup & export, linked from this page's foot.
- From 1024px the working chapter sits beside a "Your words" rail (260px,
  300px from 1200px); below 1024px the rail follows the chapter. The
  chapter is one shared `.card`, never a grid of tiles.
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

- **Browse is a chooser, read-only.** Title and description, then one
  pinned stage: **Continue** — the active roadmap's day, phase, streak
  and finish, with "Go to today" as the page's one primary and a quiet
  "See your plan" text link — or, with no active roadmap, the
  **recommended** roadmap for the Settings level (C2 gets C1 → C2),
  with its promise and "See the plan". Then "How Paths work" (choose,
  set your daily time, follow Today; three numbered steps on the phase
  node), the filter chips (All, the five level routes, Exams, Work),
  and the rest in two groups, "Level roadmaps" and "Roadmaps for a
  goal" (the stage roadmap never appears twice). With an active
  roadmap the how-it-works card moves below the groups. Choosing
  happens on the detail page, where the plan is already on screen;
  there is no level picker here, because the level already lives in
  Settings. Cards carry the level badge (or a plain badge for
  exams/work), one neutral tag when it applies (Your level, In
  progress, Paused), the promise, where to start ("Start at A2" /
  "Best from B1") with the week count at 45 minutes, a neutral
  **Free** tag and one "See the plan" link. No skill bar on browse
  cards: a bar with no legend is decoration.
- **Detail tells the learner whether it fits and how to follow it.**
  Under the promise a quiet fit line compares the roadmap with the
  Settings level and links the roadmap that fits; it never blocks. The
  sections are: By the end you can; How you follow it (open Today, mark
  each task done, close the week on Sunday, move through the phases —
  only what the app really does); the phases with week ranges at the
  selected minutes, their lead skill and "you are here"; where the time
  goes; and Free resources, two columns from 600px, each a link that
  opens in a new tab (`rel="noopener"`) with its use and its host. Links
  come only from the checked `SOURCES` table in `core/paths.js`.
- **Colour contract.** Green is completion only — a done task, a done
  day, a finished phase. **Free, Your level, In progress and Paused are neutral ink on
  `--note-soft`** (`.paths-tag`), never
  green (it is a property of the roadmap, not a reward). No yellow
  anywhere: yellow stays memory, and a roadmap is the app talking. Blue
  is never a tint: solid `--brand-fill`/`--logo-blue` only for the one
  primary action, the selected minutes chip, the current phase node
  and today's week cell; everything else is `--surface`/`--surface-2`/
  `--note-soft` neutrals. The featured card is the pinned stage
  (`--hero-bg`, `--r-hero`, white button on blue) — the one stage spend
  on the page.
- **One primary per state.** Browse: the stage's button (Go to today
  or See the plan; grid links stay quiet text links). Detail: the plan card's single action —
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
