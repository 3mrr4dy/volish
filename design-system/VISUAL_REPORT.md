# Visual verification — Round 2 harness & report

## Harness (verified working 2026-12-15)
- **Primary:** OpenCode Browser MCP (Brave profile with real VOLISH data: 5 words, A2, Emirati Arabic) against `_site` served on `http://localhost:8931/` (python http.server). Interactions via snapshot refs + JS evaluate clicks; themes/accents via Settings→Look UI (stored IndexedDB settings override localStorage injection — proven: LS-only changes were overwritten on boot).
- **Width matrix:** `python3 tools/screenshots.py --profile-dir tools/.screenshots/profile-seed <screens>` (seeded profile; captures first-run/empty layouts at 375/600/768/1024/1200/1280/1440). Copies for BEFORE kept in `tools/.visual-r2/before-widths/` (gitignored).
- **Static pages:** headless Chrome screenshots (style-guide), MCP navigation (about, Arabic guide).
- Round 1's boot-splash failure was the *unseeded* profile in headless Chrome; seeded profile + MCP both render real screens (evidence below). Forced-colors emulation: not yet captured (listed unverified until attempted via CDP).

## BEFORE set (Round 1 result, main @ 59a6e11) — `design-system/visual-before/`
MCP (1000×700 viewport, real profile): home (goal bar 0/50 + streak after grading), library (seg + rows), settings (seg pressed, settings-card), start dialect step, start level cards (A2 selected: logo-blue edge + check), profile sheet (level rail sliding tile, dialect list entry), word page (Arabic meaning home #1, tabs), cards activity (study-surface), cards summary (summary anatomy — NOTE: capturing this graded 5 cards in the browser copy's separate library; layout evidence only), practice (done state), print (layout-opt pressed pale = choice-card family), share (word picker), studio (Advice card preview in dark desk), home/settings Night (lamplit), home violet-night (lowest-contrast accent pair), about (Arabic), Arabic guide (RTL), Arabic guide dark, style-guide (headless full page).
Width matrix (seeded empty/first-run profile): home/library/settings/start/print/stats × 7 widths in `tools/.visual-r2/before-widths/` (42 PNGs).

## AFTER set + independent verdicts (V4 re-run, 0 regressions)

AFTER captured with the same harness into `design-system/visual-after/` (20 frames, same names) + width matrix in `tools/.visual-r2/after-widths/` (42 PNGs). Independent reviewer V4 compared every pair:

- **SAME:** start-dialect, share, studio, about.
- **INTENTIONAL-DIFF (explained):** home/home-dark/home-violet-night (data state due→done from harness grading + ≤599px stacking; goal bar transform end-state identical), library (≤599 table→cards reflow; "Due today" tab hidden at 0 due by design), settings/settings-dark (tab strip scrolls; segs stack — ≤599 behaviour), start-level (1-col at ≤599; picker anatomy identical — blue border/check/A2; rules verified in components.css with same breakpoints), profile-sheet (bottom-sheet ≤599 pre-existing; rail/tile/desc identical), word-page (anatomy identical; tab strip scrolls at ≤599), cards-activity (different word order; Space pill breakpoint-hidden by design), cards-summary (BEFORE frame was mislabeled activity; AFTER real summary anatomy judged clean), practice (2×2 grid ≤599), print (seg wraps; sticky Download bar now visible — BEFORE was dock-cropped), guide-ar/guide-ar-dark (nav wraps ≤599, RTL intact), style-guide (new Round 2 tokens section only).
- **REGRESSIONS: none confirmed.** No missing elements, wrong colours, or overlap/clipping beyond scrollable-strip edges and sticky bars (all by design).

**Evidence limitation (honest):** BEFORE MCP captures are ~755px wide, AFTER ~468px (the desktop app window narrowed between batches; the browser tool has no viewport-resize parameter — verified). Verdicts therefore judge anatomy/elements/colours/states at each width, not desktop pixel-identity. Desktop-width rules for the rewritten pickers/settings were verified in code (same breakpoints/declarations moved verbatim) + behavior tests at narrow width + the seeded width matrix (which itself shows first-run screens). A same-width desktop recapture remains possible later by widening the app window and re-running the harness commands in this file.

**Home-after artifact fixed:** first AFTER home frame had the transient "new version ready" update banner over content; recaptured clean (banners dismissed) — layout unchanged.

**Intentional visual changes (complete list):** icon snaps 18→16/15→14/13→14px on icon overrides; 34px boxes→32px; field min-height 46→44px; lib-search 42→44px; chapter/word-list rows 50→48px; padding 9→8px / 7→6px and gap 7→6px at audited sites; `.lib-tab` 40→44px (≥600px); focus ring darker (72% mix); print-faint #888→#767676; night LinkedIn tile tint; dock current focus ring white-on-blue. Everything else is byte-identical under token expansion (proven per commit).

## Unverified / limitations (honest list)
- Forced-colors mode: rules added and statically verified (V3 PASS); no forced-colors *render* captured (no CDP emulation in harness) — **unverified visually**.
- Violet accent captured at Night (lowest-contrast combo); violet-light not separately captured.
- Desktop-width pixel identity: BEFORE/AFTER MCP widths differ (755 vs 468 CSS px; window resized between batches, browser tool cannot resize viewport) — see verdicts above.
- Width matrix (seeded profile) shows first-run/empty layouts per width, not data-rich screens (pre-existing tool behavior).
- Print-to-PDF output itself (paper) not captured; screen print-preview + @media print rules verified in code (V5 PASS) + print view capture.
- Browser-copy library state changed during harness use (5 cards graded Know, streak/due counts moved) — home/practice BEFORE→AFTER content diffs are data state, layout judged separately.
- Impeccable detector (`detect --changed`): 9 findings, all in style-guide.html specimens (token swatch/button specimens computed out of context); **zero in product files**. Doctor: clean ("No drift found").
