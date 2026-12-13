# The boot splash: accessibility and performance

Part of the boot splash contract; the index is [SPLASH.md](../SPLASH.md).

## Accessibility

- The splash status is `role="status" aria-live="polite" aria-atomic="true"`.
  Stage changes are announced; they do not interrupt.
- The logo SVG is `role="img"` with `aria-label="VOLISH"`. The wordmark,
  tagline, timeline, dots and disc are `aria-hidden` or hidden —
  decorative.
- No focusable control lives in the splash, so there is no trap and no
  focus target to lose. `#view` and the chrome are `inert` until release.
- Focus moves to `#view` (`tabindex="-1"`) only if the document has focus.
- Reduced motion removes the film, the loops and the disc; the finished
  lockup and the honest stage line remain. All splash text meets WCAG AA
  in both themes (measured: status `--ink-2` 7.4:1 on paper, 9.6:1 at
  night; timeline labels `--ink-3` 5.7:1 / 7.3:1, and they are decorative).
- `noscript` hides the splash and shows the real no-JS fallback instead of
  an overlay nothing could dismiss.

## Performance

The splash does not own a loader, a framework or a network request. It is
inline controller + inline critical CSS (paper background, tile and
lockup row, centring) so a slow stylesheet shows the tile and never
unstyled copy. Everything animated is `transform` or `opacity`, except
the two one-shot SVG stroke draws, the name's small clip reveal and the
static radial glow. The status dots loop stops when the overlay is done.
Timers and the stage queue are cleared in `finish()`.

Measurements below are **Chrome DevTools CPU/network throttling on a
Linux desktop**, not a physical low-end phone. No device was attached
(`adb devices` empty), so they are a proxy and are labelled as such.

| Scenario | First screen rendered | App interactive / splash gone |
| --- | --- | --- |
| Old splash, local cold | ~0.20s store ready | ~4.27s |
| Old splash, warm | ~0.09–0.35s store ready | ~4.25s |
| Old splash, 3G + 4× CPU | ~4.21s DCL | ~4.39s |
| New splash, local cold | ~0.48s | ~3.22s interactive, ~3.42s hidden |
| New splash, local 4× CPU | ~1.17s | ~3.24s interactive, ~3.44s hidden |
| New splash, warm | ~0.29s | ~0.49s interactive, ~0.65s hidden |
| New splash, reduced motion | ~1.3–1.6s | ~1.6–2.0s hidden |
| New splash, 1.6Mbps + 150ms | ~2.64s | ~3.37s interactive, ~3.57s hidden (full exit) |
| New splash, 1.6Mbps, no latency, 10s store | app loading at ~3.0s | splash hidden ~3.41s (late-start fade); first screen ~10.3s, no trap |

The first-launch sequence starts its reveal at the 1.8s floor and its
exit budget is 1.56s, so the cap holds. Warm is capped at 560ms from the
controller start; the test harness's controller start (100–400ms after
navigation) explains the 0.68–0.89s `hidden` readings in some runs — the
visual fade itself ends at 300–460ms after the controller starts.

The cap is measured from the controller, and 26 render-blocking
stylesheets can delay that controller on a very slow connection. When it
starts after the exit deadline (`lateStart`), the full film is skipped:
the overlay takes the 160ms fade instead of sweep + hold + disc, so a
first paint at ~3.0s still hands over by ~3.4s. The full exit is for
boots that arrive with time to play it.
