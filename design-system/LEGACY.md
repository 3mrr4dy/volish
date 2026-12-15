# Legacy Register — final statuses (2026-12-15)

| # | Item | Status |
|---|---|---|
| L-001 | print.css hex/radius → --print-* + --r-3 | **resolved (MIGRATED)** — lazy ratchet zero |
| L-002 | word-image.css 23 hex + 6 radius + rgb() → --studio-* + --r-1 | **resolved (MIGRATED)** hex/radius; alpha rgb() family + JS canvas THEMES/ACCENTS documented as the canvas twin (canvas cannot read var()) |
| L-003 | share.css #fff/5px → --qr-bg + --r-5 | **resolved (MIGRATED)** |
| L-004 | confetti calc(--z-dialog + 10) | accepted documented exception (celebrations strip fix owns it) |
| L-005 | website .final radius allowlist | accepted documented exception |
| L-006 | outline inventory 13 files | delegated rings verified; heading/copy-text cases **rewritten**; inventory itself stays warn-only by design |
| L-007 | ungated exact-token literals | **resolved (MIGRATED + gate)**: ~700 identical-value migrations; check.py exact-match gate for line-height/tracking/spacing. Off-scale literals (5px gaps tokenised as --gap-icon; 9/14/18px geometry) remain literal by documented decision — gate polices token-equal values only |
| L-008 | unused --studio-chip-bg | **resolved (DELETED)** |
| L-009 | night component rules in tokens.css | **resolved (MOVED)** to overlays.css/motion.css; .mark !important dropped (order wins) |
| L-010 | about.css + system.css !important | **resolved (REWRITTEN)** |
| L-011 | home.css width/height transitions | **resolved** goal/week → transform; mastery segments documented exception (widths are the data) |
| L-012 | mask-image pairing | **verified clean** (Audit D false positive; both sites pair -webkit-/standard) |
| L-013 | guide.css -webkit-overflow-scrolling | **resolved (DELETED)** |
| L-014 | website reset subset vs base.css | **accepted**: deliberate Arabic adaptations documented in site.css header + DECISIONS; loading base.css would need overrides for most rules |
| L-015 | 404/offline duplication | **resolved**: build splices 404's style into offline; gate now checks all 4 token blocks/file + print presence + first-paint metas in 4 files |
| L-016 | print hide-list ×3 (print/notes/overlays) | **open follow-up** (low): shared block move touches eager/lazy print timing; documented in Audit C P14 |
| L-017 | 9 #id selectors | **open opportunistic** (migrate when touched; #view justified) |
| L-018 | .word-reset dead class | **resolved (DELETED)** + floor entries |
| L-019 | dead classes/keyframes strong list | **resolved (DELETED)**: .lang-switch .word-tags .muted .feedback.is-note .ai-in ancestor .votube-tile-xs, boot-rise + count-pop keyframes. .word-pop animation selectors verified LIVE (article.word-pop ancestor) |
| L-020 | dead sub-44 declarations | **resolved** for .seg/.check (now var(--tap)); .meaning-*/speak-btn floor-rescued declarations remain (harmless, noted) |
| L-021 | studio faces eager in fonts.css | accepted (unicode-range: no download until canvas use) |
| L-022 | duplicate components | **partially resolved**: states completed, .form-error unified, selected-treatment aligned, settings-card composes .card. Remaining follow-ups (documented, need product care): level-picker ×2 merge (P6), practice-desk/word-page component-home moves (P5), lookup-page home (P7), toast-action mini-system kept + states completed (P3), card-recipe copies on website (P8) |
| L-023 | studio infinite loops | accepted (working-state loops, reduced-motion covered) |
| L-024 | .word-manage-btn ghost doc | **resolved (doc fixed)** |
| L-025 | stats.js/start.js inline styles | open opportunistic (low) |
| L-026 | JS .style. manipulations ×47 | verified dynamic geometry only — accepted |

## Fix-loop addendum (Phase 8 findings, commit b6f8dc8)
- Hover guards: 124 remaining unguarded rules wrapped (app+website+views); selector-multiset proof attached in session log.
- Pressed alignment completed: articles controls/save/topic-row and import .tok now logo-blue; toolbar (notes) and choice-card (print/ai2/studio) pale fills documented in-code as exceptions.
- `.lang-switch` emitter removed from tools/build_guides.py (V2 catch: CSS deleted, producer alive in 12 built pages → now 0).
- `.form-field.is-error` dead rule (added by orchestrator, caught by V2) deleted.
- Lazy four exact-match literals migrated (108) and gate extended to lazy surface; one residual fixed (print.go padding).
- Docs: --studio-chip-bg row removed; print-block hex count corrected (7 occ in 3 files, gate-blanked).

## Round 2 register (from re-audit A–E; statuses updated as work lands)

| # | Item | Decision |
|---|---|---|
| R2-01 | Level picker ×2 semantics (start native radios vs profile button radiogroup) | REWRITE: one native-radio component, variants card\|rail (core factory; CSS→components.css) |
| R2-02 | Dialect data/helpers in start view: COUNTRY_ORDER sync list, LEVEL_TIPS fork, VS.countryInfo inversion, duplicated defaults | MIGRATE to core learner-profile.js (VS.countries/countryInfo/dialectSummaryLine, LEVELS.tip, DEFAULT_*) |
| R2-03 | `.region-chip` clone of `.chip`; other pressed-chip clones (remind-week/articles/tok/write-chip) | MIGRATE: compose `.chip` (+size/content modifiers kept local) |
| R2-04 | pd/summary/feedback/q-label/gap/spell-diff/speak-xl in activities.css | MIGRATE → shell.css (desk slab) + components.css |
| R2-05 | `.word-list/.word-row/.tag/.step-n` in library.css; word remnants split library/word-card; `.word-memory` DEAD | MIGRATE/DELETE per Audit B P2 (transplant-before merge discipline) |
| R2-06 | Lookup page in forms.css; remind sheet in ai-bits.css; `.link-btn` in forms.css; `.add-line` in home.css | MIGRATE → views/lookup.css (new), overlays.css, components.css, forms.css |
| R2-07 | Today rules inside paths.css | MIGRATE → views/today.css split (adjacent STYLES) |
| R2-08 | `.note-head` class collision (notes sheet vs word noteBox) | REWRITE: rename notes side `.note-sheet-head` |
| R2-09 | 18 ID-selector occurrences / 8 IDs | MIGRATE per Audit C (data-*/class hooks; keep #view/#profile-panel-*/#startCountry ids for skip-link/ARIA/for) + gate |
| R2-10 | Print hide-list at 8 sites; cold-print correctness depends on eager notes.css by accident | MIGRATE: one floor block in system.css; per-surface rules stay; test_notify pin repointed |
| R2-11 | Dead emitted hooks: guide-ar/en, has-channel, is-sunday, is-unsure, tap-word-common, is-pairs-one, copy-sheet, app-share-sheet, print size-normal/layout-* undefined; UNSTYLED_OK 5 stale | DELETE emissions; prune UNSTYLED_OK; extend check_styles to build_guides.py |
| R2-12 | Dock current focus ring ~1.0:1 on logo-blue tile (shell.css:463) | REWRITE: --hero-focus (as rail) |
| R2-13 | --focus-ring on --surface-2 = 2.88 (light) | REWRITE token mix + add gate pairs (surface-2/-3/brand-soft) |
| R2-14 | Sub-44 residuals: .lib-tab 40≥600, .word-chapter-link 43≤599, website skip-link ~37, .hint a unexpanded | REWRITE to --tap / ::after expansion |
| R2-15 | Forced-colors holes: progress/bar/mastery/reading fills, pressed chip/seg | REWRITE: forced fills block in system.css |
| R2-16 | --print-faint text 3.54; night --channel-linkedin icon 2.90 | REWRITE tokens (intentional, logged) |
| R2-17 | Off-scale clusters (Audit D table) | TOKENIZE/SNAP/KEEP per cluster with evidence |
| R2-18 | build_icons.py og literals outside gates | ACCEPTED (self-contained raster generator sampled from favicon; document) |
| R2-19 | Confetti z wart + .final radius allowlist | MIGRATE → --z-rain / --r-xl tokens, allowlists deleted |
| R2-20 | Boot inline hexes + VS_BOOT durations unsynced with tokens (drift-silent) | MIGRATE: add sync checks to check_system_pages |

Verified-clean negatives (Phase 1 + re-verified Phase 8): 0 transition:all,
0 float/table layout, 0 commented-out code, 0 orphan files, 0 duplicate
loads, 0 hex in enforced surfaces, 0 non-canonical breakpoints.
