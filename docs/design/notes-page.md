# Design - Paper notes

The learner's own notebook page: `#/notes` (the shelf) and `#/notes/<id>`
(the sheet). Built on the Arab school desk like every screen — the sheet
is a ruled notebook page, not a generic notes app. Data and rules live
in [database.md](../architecture/database.md); this file owns the look
and the interaction contract.

## The page frame

Both screens sit in the shared `.page` frame (`--content-max`) like
every other page — no width of its own. Measures inside the frame
vary by job, as everywhere: the shelf rows span the frame, the sheet
is the paper surface other pages' cards are.

## The shelf

- Page head: `Notes` (one `--text-2xl` h1), a live-status line under it
  only when notes exist ("N paper notes · saved on this device"), and
  the one primary action `New note` on the far side.
- Search appears at two or more notes: a `.field` that filters rows
  live in place (no re-render, focus stays). A no-match line offers
  Clear search; no screen is a dead end.
- Rows are paper slips (one per note) on `--paper-card` with a hairline
  rule under the title, matching the sheet: title (`dir=auto`, so an
  Arabic title reads right; an untitled note falls back to its first
  heading or words), the first lines as an excerpt (blocks joined with
  " · ", never run-on), and `Edited today / yesterday / 12 Dec` below.
  One column on phones and tablets, two from 1024px. Rows are links to
  the sheet. Search filtering announces its result count to screen
  readers (`role=status`).
- Empty shelf: the shared `.empty` anatomy — "No notes yet", one calm
  line, `New note`.

## The sheet

- Head: a quiet `Notes` back door, the saved line (`Saved on this
  device` / `Saving…` — visual only; a separate visually-hidden
  status speaks just the settled state), and Print / Save PDF beside
  it, so finishing actions are reachable at any scroll position on
  every width. There is no Save button; saving is automatic (600ms
  debounce, a flush loop that re-passes while typing lands during a
  slow save, flushed on leave, hide and `pagehide`). A failed save
  says "tap the page to try again" — and a tap does retry. The
  edited day moves only when the words change.
- The sheet is `--paper-card` (cream by day, the lamplit warm charcoal
  at night) with a hairline border and `--shadow-1`, spanning the
  shared frame; writing runs the sheet's full width like ink on paper
  (a capped measure left a stranded blank column inside the sheet,
  founder, 2026-12-15). Paragraphs separate by half a ruled line;
  blank paragraphs a paste leaves behind render nothing. The title
  is an input on the sheet's own underline; the body is
  `contenteditable` with `aria-placeholder` and no outline ring of
  its own (caret + sheet carry focus), and each block carries live
  `dir=auto` (storage stays attribute-free) so the learner's Arabic
  gets its font (`--font-arabic` at `--arabic-scale`) and
  right-to-left reading.
- Ruled lines: body paragraphs and list items carry a hairline rule at
  the writing leading (`--note-leading`, period `1em × leading`), so
  the rule lands under its line at any text scale. Headings and the
  quote slip sit bare. The quote is a `--note-soft` slip with radius,
  never a side bar.
- The learner's highlight is a real `<mark>` in `--mark`/`--on-mark`
  (highlighter yellow means the learner's own memory mark here, as
  everywhere). Green/red never appear. The sheet foot carries the
  word count and the edited day in `--ink-3`.
- An untouched fresh sheet prunes itself on leave; a deleted note
  keeps its Undo toast.

## The toolbar

- One `role=toolbar` under the title, sticky within the sheet while
  writing on tablet/desktop; on phones it wraps to two rows and
  scrolls away (no sideways page scroll, nothing hidden behind a
  swipe). Groups: Style (B, I, U, Mark), Headings (H2, H3, Text),
  Lists and quote (Bullets, Numbered, Quote), Insert and clear
  (Line, Clear).
- Real buttons, 44px (`--tap`). Toggles carry `aria-pressed` (styled
  from the attribute: `--brand-soft` fill plus an inset `--brand`
  ring, so the state never rides on colour alone); momentary commands
  (Text, Line, Clear) carry none. Letter buttons (B/I/U/H2/H3) stay
  typographic; icon buttons carry their word visibly (Mark, Bullets,
  Numbered, Quote, Line, Clear) — the word is the accessible name, so
  touch never depends on a hover tooltip.
- Keyboard: one tab stop for the whole toolbar (native `focusgroup`
  where the platform offers it, the roving-tabindex fallback
  elsewhere — arrows travel, Home/End jump, RTL flips). Shortcuts in
  the body: Ctrl/Cmd+B/I/U, Ctrl/Cmd+Shift+M (mark), Alt+1/2/0
  (heading/subheading/text), Ctrl/Cmd+S saves now; each is named in
  the button's title and in the sheet-foot "Formatting & shortcuts"
  details. Mouse presses never steal the selection (`mousedown` is
  prevented; the range is also remembered and restored for keyboard
  activation). A refused formatting command says so once ("That
  formatting isn't available here") instead of failing silently.
- Paste inserts plain text only. Every save passes the one sanitizer
  (`core/note-format.js`), so the stored subset is: p, h2, h3,
  strong, em, u, mark, ul, ol, li, blockquote, hr, br — no
  attributes, ever.

## AI help ("Write it with AI")

- The panel is rebuilt from zero as a teacher's-margin slip under the
  sheet (`.ai2`, `--note-soft`/`--note-line`): sparkles header with a
  visible "Ask the AI" affordance, then a plain-words choice —
  **Write a new note** (from the title alone) or **Tidy my draft**
  (fix and format what's written), defaulting from the sheet (bare →
  write, drafted → tidy) and switchable at any time. The level chip
  (`VS.levelPick()`) and provider tiles (`VS.aiAsk`) keep their
  shared behavior; the composition is the sheet's own.
- Step 1 (Ask) shows a "See exactly what will be sent" preview of the
  prompt (`VS.aiPromptNote`, built fresh: level line, spoken-dialect
  help line, title, draft text) before anything is sent. Step 2
  (Paste) holds the answer; `Put it on the page` stays disabled
  until a paste exists, then confirms the exact scope (the writing
  is replaced; the title stays), sets the converted HTML, and saves
  — with an Undo on the toast that brings the previous writing back,
  like delete. The paste box itself is kept per note (kv store)
  across a tab death and cleared on apply. Nothing is sent by
  VOLISH itself.
- The focus ring app-wide is `--focus-ring`: the learner's accent
  softened toward white (still ≥3:1), calm on paper instead of the
  solid accent (tokens.css; system.md → Focus).

## Paper out

- Print and PDF grow from one hidden `.print-doc` sheet (always
  light, day ink pinned by tokens), refreshed from the live sheet
  before either runs — dropping a first heading that merely echoes
  the title, and stamping the note's own edited day. Print shows it
  alone (`@page` A4, 12mm). PDF draws a full-size copy off-screen
  with the vendored html2pdf maker (the print view's technique,
  including the Arabic word boxing), stamps the maker's credit and
  page numbers as real PDF text (an Arabic title falls back to
  "VOLISH paper note" in the stamped header, which helvetica cannot
  encode), and never re-renders the editor (caret and focus survive).
  The sheet foot warns as a body approaches the 120k-character cap
  instead of truncating silently.
- Text file gives a `.md` file with the same structure (headings,
  lists, quote, bold/italic/highlight preserved), labelled in plain
  words ("Text file — opens in any text editor"). The file name is
  `volish-note-<title-slug>-<date>.pdf` / `.md`.
- The maker's credit rides every printed page, in ink, as on the
  word sheets — never on screen.

## Navigation and states

- One `VS.NAV` entry (`notes`, pen icon, Your words group + You
  group, count = paper notes) draws the rail row and the You row;
  Home carries a Notes door among its tools. The dock keeps its five
  stops. `aria-current` rides the notes views through `navOn`.
- Unknown or deleted id: the shared system-state empty ("This note
  is gone", words-safe reassurance, way back to the shelf).
- Night: the sheet is the lamplit `--paper-card`; toolbar pressed
  state and focus ride the night tokens. Printed paper stays light.
- Reduced motion: nothing in the editor animates beyond the shared
  hover/press transitions; no loops.
