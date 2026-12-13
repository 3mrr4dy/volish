# Design - The margin and the Practice page

Part of [DESIGN.md](../DESIGN.md) - start there.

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
  shows the current query. On the Library itself it filters the list as
  you type, like the Library's own field below 1024px. `/` focuses it (or the Library's own field when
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
