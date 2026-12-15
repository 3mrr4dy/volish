# Legacy Register

Verify-before-delete done in Phase 1 (whole-repo search incl. JS template literals/classList/dynamic producers — Audit C §4 lists live dynamic classes that must NOT be deleted: .sw-*, .seq-*, .is-almost/.is-mark/.is-dup…, .lvl-*, .icon-sm/lg, .studio-glyph-*, .size-*/.layout-*).

| # | Location | Issue | Decision | Status |
|---|---|---|---|---|
| L-001 | views/print.css 9 hex + 2 radius | raw print greys beside partial --print-* | MIGRATE to completed --print-* + --r-3 | found |
| L-002 | views/word-image.css 23 hex + 6 radius + 22 rgb() | studio palette parallel to --studio-*; JS canvas twin (measure 34 hex, draw 14 rgba, #0f5fc8 tokenless) | MIGRATE CSS to extended --studio-* + --r-1; JS → one named constants object | found |
| L-003 | views/share.css 1 hex (#fff QR) + 1 radius | QR must stay white in night | MIGRATE to fixed --qr-bg primitive; radius → --r-5 | found |
| L-004 | motion.css confetti calc(--z-dialog + 10) | documented z wart | KEEP documented (fix w/ celebrations strip per DESIGN) | found — accepted exception |
| L-005 | website site.css .final calc(--r-lg + --s-1) | off-scale radius allowlisted | KEEP documented | found — accepted exception |
| L-006 | 13 files outline:none inventory | delegated rings verified (Audit C/D); heading-focus drift start.css:167, share.css:285, learn.css:216; .copy-text mouse ring overlays.css:172 | REWRITE heading/copy-text cases; rest KEEP sanctioned | found |
| L-007 | sizes/spacing/font/shadow ungated | 259 lh + ~361 spacing exact-token raws; future drift silent | MIGRATE + new exact-match gate in check.py | found |
| L-008 | tokens.css:275 --studio-chip-bg | unused token (214/215 used) | DELETE | found |
| L-009 | tokens.css:475-487 night .mark/.toast rules + !important in token file | component/motion rules in token layer | MIGRATE .mark motion rules to motion.css; toast night rule stays documented? → move to overlays.css theme block | found |
| L-010 | about.css:202 !important; system.css:127 redundant !important | specificity war / dead emphasis | REWRITE both | found |
| L-011 | home.css:269,397,419 transition width/height | layout animation vs transform-only rule | REWRITE to scaleX/scaleY | found |
| L-012 | components.css:186, votube.css:469 -webkit-mask-image w/o standard | fades absent Firefox | REWRITE add mask-image | found |
| L-013 | guide.css:302 -webkit-overflow-scrolling | dead since iOS13 | DELETE | found |
| L-014 | site.css reset subset vs base.css (70ch vs 68ch drift) | hand-synced duplicate | MIGRATE: website loads base.css, delete subset (keep Arabic overrides) — verify guides | found |
| L-015 | 404.html ≈ offline.html (~480 identical lines, 130 hex ea, 4 palette blocks ea, gate checks 2) | duplication + half-gated | REWRITE: build-generate inline style from tokens.css single mechanism; extend gate to all blocks + page/about first-paint | found |
| L-016 | print.css vs notes.css @media print hide-list identical + overlays partial | triplication | MIGRATE shared block to eager overlays/system, keep per-doc | found |
| L-017 | 9 real #id selectors (profile-sheet ×5, activities, start, library ×2) | specificity fragility; #view justified | MIGRATE when touched; keep #view | found — low, opportunistic |
| L-018 | library.css:612,617 .word-reset dead + negative margins | dead class (markup .word-reset-btn) | DELETE class + floor entries | found |
| L-019 | Dead CSS strong list: .lang-switch, .word-tags, .muted, .feedback.is-note, .ai-in ancestor, .votube-tile-xs; keyframes boot-rise, count-pop (motion.css:209,371) | zero tokens + no dynamic producer (Audit C proof) | DELETE | found |
| L-020 | Dead sub-44 declarations under system floor (.seg 36px, .check 34px, .meaning-this/use, .more-ex speak-btn) | misleading sizes | DELETE declarations (floor governs) | found |
| L-021 | Studio fonts (Aref/Caveat/Newsreader/Instrument, 14 faces) eager in fonts.css | CSS weight on every page; unicode-range prevents download | KEEP (unicode-range) — documented, no action this round | found — accepted |
| L-022 | Duplicate components: toast-action shadow buttons, sel-bar-translate, settings-card recipe, level picker ×2, toggle-groups ×6, selected ×4, form-error ×4 bespoke, lookup in forms.css, reminder in ai-bits.css | divergence + missing states | MIGRATE/REWRITE per Audit C P1–P17 (states + form-error + selected alignment now; picker merge documented as follow-up if risky) | found |
| L-023 | word-image infinite studio loops (shimmer/veil) | AGENT-DESIGN nothing loops except mic; reduced-motion covered | KEEP w/ reduced-motion (studio working state) — documented exception | found — accepted |
| L-024 | .word-manage-btn ghost doc (system.md:87) | implements nowhere | DELETE doc mention | found |
| L-025 | stats.js:63,89 inline height:% vs --h pattern; start.js SVG inline style fills | ungated inline literals | MIGRATE when touched (low) | found — opportunistic |
| L-026 | JS .style. manipulations ×47 | dynamic geometry only, no static styling | KEEP verified | found — accepted |
