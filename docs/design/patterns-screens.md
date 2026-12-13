# Design - Patterns: remaining screens

Part of [DESIGN.md](../DESIGN.md) - start there.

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
### Articles (`#/articles`) and the reader (`#/articles/<id>`)

Rebuilt 2026-12-13 as the reader's own copy with a margin. The list is a
daftar index: title and deck, three controls only (All, Saved with its
count, Topics opening a sheet with per-topic counts), a count line, then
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
- Start over lives in Settings and Backup & move ([backup-page.md](backup-page.md)): backup first, then type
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
