# Design - Home signature and layout

Part of [DESIGN.md](../DESIGN.md) - start there.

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
- **The Library** (#/library) is the word list, laid out for finding
  (rebuilt 2026-12-13, screen-rebuilds item 2): the page head (title, one
  line of description, Practise, the quiet More-actions menu, Add words),
  then the finding tools in the order a learner reaches for them — search
  with Filters beside it, then the status tabs (below 1024px search leads
  the page; from 1024px the rail's search is the field and filters the
  list live on this page, and the tabs + Filters bar stays pinned at the
  top while the list scrolls). Then one results line — how many match
  ("12 of 120 words") and Sort — and every active filter (the search and
  each advanced filter; status has its tabs) as a chip whose × removes
  it, with Clear all once two or more narrow the list. Clear all keeps
  the sort. The words sit on the page, not in a boxed sheet: column names
  over a rule, hairlines between rows, a row lifting to the card white
  under the pointer or keyboard. Desktop rows read word · meaning and
  example · level · type · frequency · status · hear; at 1024–1199px Type
  and Frequency step out, and a page narrower than 680px turns each word
  into its own small card. A footer button shows the next 60. An empty
  result names the search or the empty status tab and offers the way
  back (Clear the search / Show all words) and Add words. Old `#/words`
  links and `#/?…` filter links land here with their query intact.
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
