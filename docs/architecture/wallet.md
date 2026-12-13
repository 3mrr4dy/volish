# Architecture - Wallet

Part of [ARCHITECTURE.md](../ARCHITECTURE.md) - start there.

## The wallet (`core/store.js`, `views/wallet.js`)

`state.wallet` is a list of `{ id, word, sentence, source, kind?, arabic?,
definition?, folder, added }`, newest last, capped at 300. `state.walletFolders` is
`[{ id, name }]`, built-ins first (`general`, `shared`). `walletAdd(word,
sentence, source, kind, arabic, folder)` refuses a word already in the library
and reports a duplicate; the folder defaults to `shared` for a shared word and
`general` otherwise; the stored Arabic may come from the learner (typed Arabic, or the
gloss on a word card) or silently from auto-fill senses after an English word is typed
(the slip displays the English definition, not that stored Arabic).
`walletRemove` returns the entry for Undo; `walletClear(folderId)` returns
everything removed from the whole wallet or one folder. `walletSetFolder` moves
one entry and returns `{ from }` for Undo. `walletFolderCreate`,
`walletFolderRename` and `walletFolderDelete` return `{ ok, folder }` or
`{ ok: false, error }`; deleting moves the folder's words to General.
`normalizeWallet` migrates old saves (shared → Shared, everything else →
General), adds missing built-ins, falls back from unknown ids, and enforces the
name rules. Adding a wallet word to the library removes it from the wallet
(`views/import.js`). The wallet is content, so **Reset progress** keeps it and
its folders and **Start over** returns them to General + Shared; `exportJSON`
includes both and `mergeJSON` joins folders by id then case-insensitive name,
remaps incoming entries and unions words by id, skipping words now in the
library.

The wallet is reached from the dock (fourth stop) and from the rail's
Your words group (with its count). Progress lives on the You page's
Plan group; Paths too.
`VS.walletCapture`
is the one capture path shared by the wallet's pocket and Home's compact box:
it keeps typed Arabic as the entry itself (English comes later through Make
with AI or Add now, which opens the From-Arabic picker in the Add flow),
refuses words already in the library or the wallet (with a toast that names
the folder), plays the pop, offers Undo, and for a typed English word looks
up its English definition afterwards via auto-fill `senses()` (Auto-fill on
and online only) — storing the definition for the slip and the sense's
Arabic silently for the later word card. The wallet searches past six entries and offers
two doors per word through `VS.walletDraft`: `{ ai: true, items, tag }` opens
Add → With AI with the words typed and their sentences and Arabic in
`st.ai.ctx`, so `VS.aiPrompt` / `VS.aiPromptMany` carry them ("use THAT
meaning") and each added row keeps its `context`, `source` and (when missing)
its wallet `arabic`; a folder batch also sets the visible batch tag and offers
a **Study** toast after adding. `{ word, context, source, arabic }` opens the
Add form. There is no sixth tab.

The page keeps the selected folder in the address (`#/wallet?folder=film`).
`views/wallet.js` validates it on `start()` and again in `render()`; an unknown
id falls back to All and the address is cleaned. Chips are links; the header,
pocket destination, search, no-results line, bulk AI, empty state and Clear
all read from `snapshot()`, which returns the whole wallet, the selected
folder's list and per-folder counts from one read. The folder sheet and move
sheet are body-level native dialogs so a re-render behind them does not close
them; the folder sheet stays open while `VS.confirm` deletes a folder.

**The slip (v20).** `slip(e, i)` renders one `<article class="wallet-slip">`:
a plain tabular index number (`wallet-slip-n`, no chip), a head with
the word itself and a square speaker, `.wallet-meaning` — a small
uppercase **Meaning** label above the English definition when one is known —
then the kept sentence as a
serif margin quote (`wallet-sentence`) with the word marked, and one meta line
where the folder is a quiet text button (`wallet-folder-tag`, opens the move
sheet) followed by source and day. There is no footer hairline:
`.wallet-actions` sits on spacing alone, with Make with AI, Add now and a quiet
remove. The English definition can arrive after the slip is painted
(auto-fill); `paintDefinition()` replaces the text and, when the slip had
none, inserts the whole `.wallet-meaning` block, so the label never appears
without its definition. The move sheet title and the remove confirm use `VS.cap(e.word)`,
matching the headword on the slip. A word kept from a definition, a memory
hook or a mistake reason stores that `kind` and the source word; `sourceLead`
turns it into the slip's one line (`From the memory hook for …`, `From a
mistake to avoid for …`) and the same lead travels into the Add form.

**Clear (v20).** `Clear wallet` / `Clear folder` is a `btn-danger-quiet` with
a trash icon in `.wallet-end` below the list — not a text link inside the page
head. The quiet line beside it says the wallet is saved on this device and in
the backup; the button opens `VS.confirm` (whose title names the whole wallet
or the folder) and the toast offers Undo through `walletRestore`. The folder
sheet's rows are unruled: spacing, a 6px hover fill and an 8px radius carry the
grouping, and the create form has no rule above it either.

Home's compact add box (`data-capture="wallet"`) routes its submit to
`VS.walletCapture` and names the current General folder; a pasted English
sentence of five or more words still opens Add → From text, checked after
Arabic. The empty library offers Add a word, or five complete starter cards
for the current level. The wallet count in the note and the bar comes from the
same `state.wallet`; the tab badge stays global while the chips show each
folder's count.
