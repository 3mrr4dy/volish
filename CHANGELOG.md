# Changelog

User-visible changes, newest first. Add a line in the same commit that ships
the change, and link the decision in [docs/DECISIONS.md](docs/DECISIONS.md)
when one applies. Past history is in git log; search-operations history is
in [docs/SEO-SETUP.md](docs/SEO-SETUP.md) §7. The `v10` / `v20` / `V4.x`
stamps inside specs are spec versions, not releases — release naming is TBD.

## Unreleased

### Added

### Changed

- Recall is now a full page rather than a box: the sheet stays at the top
  (showing the answer no longer makes the page jump on a phone), runs edge
  to edge on phones, and each answer button says what it does to the word
  ("back tomorrow", "back in 7 days"). The empty Recall and 5-minute review
  pages explain how words come back.
- The round-finished page is rebuilt: the score sits under a split line
  for Recall, the numbers are larger from tablet up, and from 1200px the
  word lists sit beside the score. A round that offers "Stop for now" no
  longer shows a second "Done" button.
- Library rebuilt for finding words at every width: search first, every active filter shown as a removable chip, a results line with the count and Sort, the rail search filtering live on the Library, the tabs and Filters pinned while the list scrolls on a computer, the words set on the page (one card per word on a phone), and empty results that name the search or tab and offer the way back.
- Wallet rebuilt as one page: the keep line sits on the page, words are a
  ruled list with Add to words as the main door, search and filters show
  only from two words, ticks appear only in Select mode, and a new wallet
  explains the three ways a word lands there.

### Fixed

### Removed
