# The boot splash: prototype deviations and tweaks

Part of the boot splash contract; the index is [SPLASH.md](../SPLASH.md).

## Deviations from the prototype, and why

1. **Official brand tokens, not the brief's hexes.** `#2b48d6` blue,
   `#ffe066` yellow, `#f3f5f9` paper, `#0a0c11` night, `#141b2d` ink —
   the repo's canonical logo tokens. The prototype's `#2d4bd8`,
   `#ffe07a`, `#f4f5f9`, `#0c1129`, `#111a33` are close but would make
   the app logo differ from `favicon.svg` / the installed icon.
2. **Self-hosted faces, brand and reading.** The prototype uses Work
   Sans from Google Fonts. The repo ships its own fonts (privacy, no
   third-party font server, no extra connection). The wordmark is
   Bricolage Grotesque 700, a display face reserved for the name; the
   tagline and status line stay in Atkinson Hyperlegible Next, the
   product's reading voice (`docs/BRAND.md`).
3. **No fake progress.** The brief itself forbids faking progress, so the
   prototype's filling timeline becomes a one-shot brand motif built from
   the real review days, and the status line reports real stages. The
   rail is not a progress bar.
4. **The blue disc exit, not a Continue button or a fake home screen.**
   A true splash must dismiss itself into the real first screen. The
   first screen is already rendered underneath, so the disc uncovers it.
5. **No animated blur.** The prototype blurs the tagline in; the repo
   forbids animated blur (paint-heavy, janky on low-end phones). The
   tagline settles with opacity and 8px translate instead.
6. **Warm detection uses the existing theme mirror, not a new flag.**
   Adding a storage key would break the enforced storage touch count and
   write on every boot; the theme mirror is already written and read
   before paint for the night flash fix.
7. **Status copy follows real stages, with a dwell.** The prototype's
   fixed status timings would lie on a fast or slow boot. The line is
   late/early only because the app is late/early — that is the point.
8. **Reduced motion is a different, shorter composition.** The prototype
   has no reduced-motion branch; WCAG 2.2 and the repo's motion rule
   require one. Finished lockup + status + fade, no loops.
9. **The timeline labels are generated from config.** `1d…60d` come from
   `cfg.days`; changing the scheduler's intervals means changing one
   array, not six labels in markup. Node positions are log-spaced.
10. **The name is written, not stacked.** The prototype/splash v1 raised
    one letter at a time; the film now sets the wordmark beside the mark
    and reveals it left-to-right with a gold pen tip, so the identity and
    the motion tell the same story: the word is written, then kept.

## How to tweak

- **Pacing / floors / caps / copy / days**: `VS_BOOT.config` in
  `app/page.html`. Keep `firstMaxMs` larger than the exit budget; the
  controller computes the start deadline itself.
- **The film's beat sheet**: `--boot-*` in `app/css/tokens.css`
  (`--boot-tile`, `--boot-v`, `--boot-bar`, `--boot-word`,
  `--boot-write-dur`, `--boot-tagline`, `--boot-timeline`,
  `--boot-status`, steps and draw durations). The keyframes are in
  `app/css/motion.css`.
- **The logo size / timeline width**: `.boot-mark-wrap`, `.boot-timeline`
  in `app/css/shell.css`, all container-relative (`cqmin`, `cqw`), no
  fixed pixel layout. `--boot-node-edge` is the room reserved for the
  first/last `1d`/`60d` labels; do not set it to 0.
- **Reusing the logo animation** (empty states, manual refresh): wrap any
  `VS.brandMark` output in `.logo-anim`. It runs the same pop + bar/V
  draw once and respects reduced motion.
- **After changing timings**, rebuild (`python3 tools/build.py`) and
  re-run the capture harness; check the first-launch reveal still starts
  at the floor and the overlay is gone inside the cap.
