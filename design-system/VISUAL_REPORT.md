# Visual verification — Round 2 harness & report

## Harness (verified working 2026-12-15)
- **Primary:** OpenCode Browser MCP (Brave profile with real VOLISH data: 5 words, A2, Emirati Arabic) against `_site` served on `http://localhost:8931/` (python http.server). Interactions via snapshot refs + JS evaluate clicks; themes/accents via Settings→Look UI (stored IndexedDB settings override localStorage injection — proven: LS-only changes were overwritten on boot).
- **Width matrix:** `python3 tools/screenshots.py --profile-dir tools/.screenshots/profile-seed <screens>` (seeded profile; captures first-run/empty layouts at 375/600/768/1024/1200/1280/1440). Copies for BEFORE kept in `tools/.visual-r2/before-widths/` (gitignored).
- **Static pages:** headless Chrome screenshots (style-guide), MCP navigation (about, Arabic guide).
- Round 1's boot-splash failure was the *unseeded* profile in headless Chrome; seeded profile + MCP both render real screens (evidence below). Forced-colors emulation: not yet captured (listed unverified until attempted via CDP).

## BEFORE set (Round 1 result, main @ 59a6e11) — `design-system/visual-before/`
MCP (1000×700 viewport, real profile): home (goal bar 0/50 + streak after grading), library (seg + rows), settings (seg pressed, settings-card), start dialect step, start level cards (A2 selected: logo-blue edge + check), profile sheet (level rail sliding tile, dialect list entry), word page (Arabic meaning home #1, tabs), cards activity (study-surface), cards summary (summary anatomy — NOTE: capturing this graded 5 cards in the browser copy's separate library; layout evidence only), practice (done state), print (layout-opt pressed pale = choice-card family), share (word picker), studio (Advice card preview in dark desk), home/settings Night (lamplit), home violet-night (lowest-contrast accent pair), about (Arabic), Arabic guide (RTL), Arabic guide dark, style-guide (headless full page).
Width matrix (seeded empty/first-run profile): home/library/settings/start/print/stats × 7 widths in `tools/.visual-r2/before-widths/` (42 PNGs).

## AFTER set
(TBC — recapture same names into `design-system/visual-after/`; every diff explained here as intentional-change (changelog) or bug (fixed).)

## Unverified / limitations (honest list)
- Forced-colors mode: no capture yet (CDP emulation attempt pending).
- Violet accent captured at Night (lowest-contrast combo); violet-light not separately captured in BEFORE.
- MCP viewport fixed ~1000px; widths covered by seeded headless matrix (empty-state layouts, not data-rich screens).
- Print-to-PDF output itself (paper) not captured; screen print-preview + @media print rules verified in code + print view capture.
- Browser-copy library state changed during harness use (5 cards graded Know, streak/due counts moved) — AFTER captures must use same profile state discipline (done-state screens) or reset expectations in comparisons.
