# Design - Articles and the reader

Part of [DESIGN.md](../DESIGN.md) - start there. Split out of
[patterns-screens.md](patterns-screens.md) when the Articles pages and
their reading sources were rebuilt (screen rebuild 7, 2026-12-13).

### Articles (`#/articles`) and the reader (`#/articles/<id>`)

Rebuilt 2026-12-13 as the reader's own copy with a margin. The list is a
daftar index: title and deck, four controls at most (All, Easier when
that shelf has articles, Saved with its count, Topics opening a sheet
with per-topic counts), a count line, then
contents slips — solid topic tab, title link whose overlay opens the whole
slip, two-line deck, byline/date/minutes/level, Read state, a kept-words
chip when the learner kept any, and the 44px Save icon. No folios, no
feature plate, no chip wall. From 1200px the slips sit beside a sticky
rail holding the learner's saved titles and the topic index.
- The reader is clean page text directly on the paper — no sheet, no card
  box. A slim mini-head carries the back door naming the shelf it came
  from, the clamped title, a progress bar with its percent as visible
  text, and Aa. The head opens with topic tab, level and Read state,
  then title, deck and byline. Tap any word to hear it spoken at once,
  then its lookup page opens (Arabic primary there, the only sanctioned
  home beside the Library card); no Arabic ever appears in the reader.
  Words are clean by default — the line shows on hover/focus only — and
  words the learner kept wear the highlighter in the text.
- The margin collects what was kept from this article: kept words with
  the sentence each was met in (tapping one returns to that sentence,
  pulsed), a contents list for long pieces, a keyboard "look up a word"
  field with the same hear-first flow, and the source/licence credit at
  its foot. From 1200px it is a sticky column beside the text; below that
  it stacks after the body. Word buttons are not tab stops — a
  novel-length article would be a thousand stops — the margin buttons and
  lookup field are the keyboard path.
- Size, face, lead and word marks are the learner's (`Aa` reading prefs);
  hiding word marks hides the hover line, never the kept highlighting.
- The finish is one primary action: kept words as highlight chips, then
  Open your wallet (n) when any were kept, otherwise Back to the shelf;
  Save and Mark as read stay quiet. Read is marked at 82% of the scroll
  after 6 seconds, or when the closing block enters the screen, and the
  heading says Finished. Print hides the mini-head, margin and foot, and
  keeps the credit.

### Reading sources and the Easier shelf (rebuild 7, 2026-12-13)

- **Two sources, each with its own licence.** `tools/articles.py` builds
  one data file from:
  - **The Conversation** (theconversation.com/us), CC BY-ND 4.0: newest
    six per topic, words exactly as published, photographs left out.
    Mostly B2-C2 by the Flesch estimate.
  - **Simple English Wikipedia** (simple.wikipedia.org), CC BY-SA 4.0 and
    GFDL, written "for everyone, such as children and adults who are
    learning English" (its Main Page, read 2026-12-13, which also states
    the licence; the page footer links CC BY-SA 4.0 and the Terms of
    Use). A fixed, hand-picked shelf of 36 everyday, culture-wide pages
    (`SIMPLE_WIKI`), each checked live on 2026-12-13 through the
    site's own API (all exist; `Olive` was a disambiguation page and was
    dropped; `Exercise` and `Email` redirect, so their canonical titles
    are listed). Pages are fetched as plain text through the MediaWiki
    API; the text ends at the first link or notes section (References,
    Related pages, Other websites ...), a page over 1,800 words or under
    120 is left out (never cut short), and a bracket that holds Arabic
    script is left out, with any line that still holds Arabic, because
    the app shows Arabic in two places only (AGENTS.md, D-019).
- **Licence duties, met on every page.** BY-SA asks for the source, the
  authors, the licence and any change: the reader's credit names Simple
  English Wikipedia with a link to the page, credits "its volunteer
  editors" through the page history link, links CC BY-SA 4.0 and states
  what was left out (`changes`). BY-ND keeps The Conversation's words
  untouched; nothing in the Arabic rule above applies to it.
- **One topic index.** Wikipedia pages take the same topic keys and
  labels as the feeds (World, Environment, Science & Tech, Health,
  Education, Culture, Business), so the Topics sheet and rail stay one
  list.
- **The Easier shelf** (`#/articles?cat=easy`). A fourth control,
  `Easier` with the open-book icon, after All. It holds every Simple
  English page plus any article the build rated A1-B1; it appears only
  when it has articles (an older data file without the new source shows
  the three controls as before). A one-line note under the count says the
  pages are written in simple words and that the level is an estimate.
  The Topics sheet and the desktop rail list "Easier reads" under All.
  **Decision needed (2026-12-13):** every Simple English page sits on
  the Easier shelf, including some the Flesch estimate rates B2 (the
  Nile page misses B1 by one point). Question for the owner: keep every
  Simple English page on the shelf (written for learners), or show only
  pages rated A1-B1 there?
- **Level fit.** When the learner's level (profile popup) is A1-B1 and
  the Easier shelf has articles, a quiet line under the page head says
  most articles are harder and offers "start with n easier reads"
  (`.articles-fit`, the same shape as the Paths level note). It is not
  shown on the Easier shelf, above B1 or with no level.
- **Slips and reader.** A Wikipedia slip's signpost is the source name
  instead of "By ..."; its date reads "Updated 9 Dec" (the last edit,
  not a publication day). The reader byline reads "From Simple English
  Wikipedia, written by volunteers", with no deck (it would repeat the
  opening sentence; the slip keeps it). The back door names "Easier reads"
  when opened from that shelf, and the next-article door after an easier
  read offers another easier read first.
- **Source line.** The foot of the index lists one line per source on
  the shelf, each with its licence and what the app changed.
- **Phones.** At 599px and below the controls tighten (6px gap, 12px side
  padding) so All, Easier, Saved and Topics share one row at 375px; at
  374px and below the Easier and Saved icons drop.
- **Not checked on screen.** The rebuild was checked by code, the build
  and an offline fixture of the real `Nile` API answer
  (`tools/tests/test_articles.py`); the four-width Light and Night
  screenshot baseline is still owed. The Simple English shelf first
  appears after the publish workflow's daily article refresh.
