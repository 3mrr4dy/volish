# The boot splash: timing, motif and exit

Part of the boot splash contract; the index is [SPLASH.md](../SPLASH.md).

## Constants

All of these live in `window.VS_BOOT.config` in `app/page.html`. The
visual beat sheet is the `--boot-*` group in `app/css/tokens.css` and the
`boot-*` keyframes in `app/css/motion.css`.

| Constant | Value | Meaning |
| --- | --- | --- |
| `firstMinMs` | 1800 | Minimum visible time before the exit may start |
| `firstMaxMs` | 3500 | Hard cap; the exit must start early enough to finish inside it |
| `warmMinMs` / `warmMaxMs` | 300 / 560 | Warm logo-only window |
| `reducedMinMs` / `reducedMaxMs` | 500 / 2500 | Reduced-motion window |
| `sweepMs` | 450 | Highlighter sweep under "easy" |
| `holdMs` | 450 | Calm hold after the sweep |
| `discMs` | 500 | Blue disc expansion |
| `fadeMs` | 160 | Overlay fade |
| `warmFadeMs` / `reducedFadeMs` | 160 / 160 | The short exits |
| `statusDwellMs` | 420 | Minimum time a stage line stays before the next |
| `retryAfterMs` | 10000 | When `#appLoading` offers a reload link |
| `days` | `[1, 3, 7, 14, 30, 60]` | The real review days |

The cap is respected by construction:
`maxStartAt = firstMaxMs − (sweepMs + holdMs + discMs + fadeMs)`.
Changing the exit durations automatically moves the deadline; no second
number to keep in sync.

The beat sheet (`tokens.css`): `--boot-tile` 40ms, `--boot-v` 210ms,
`--boot-bar` 430ms, `--boot-word` 640ms (+ `--boot-write-dur` 620ms),
`--boot-tagline` 1260ms, `--boot-timeline` 1350ms (+90ms per node),
`--boot-status` 1450ms. The status line is in by ~1.80s; the last timeline
node lands at ~2.17s, before the content fades at the end of the exit
hold, so the 1.8s floor never cuts the film.

## The timeline is a motif, not progress

The 1·3·7·14·30·60 days come from the scheduler (`WAIT_DAYS`,
`MASTERED_BOX` in `app/js/core/store.js`), not from a decorative list.
Nodes are placed at `log(day) / log(last)` — the same widening gaps the
scheduler uses — and draw once. The rail never fills "by percent loaded",
because the app cannot know that honestly. The only loading indicator is
the status line, which reports real stages:

- `opening` — the inline controller is up, the store is loading
- `words` — `VS.store.ready` resolved and words are being applied
- `plan` — sessions are loading and the first screen is being prepared
- `ready` — the app called `release()`

Stages are coalesced by a 420ms dwell so a fast boot does not flicker
copy. If a stage arrives after release, it is ignored.

## Exit and handover

On release the controller measures the logo's real position and sets
`--boot-ox` / `--boot-oy`; the disc grows from there. The app underneath
is inert until `finish()`, which removes the overlay, restores the app,
sets `aria-hidden` on the splash and moves focus to `#view`.

If the store is not ready by the cap, `beginExit("timeout")` runs the
same exit but reveals `#appLoading` first. The controller hides
`[data-static-summary]` at init, so the handover shows `#appLoading`
alone; the summary stays visible only with JS off. A ready exit onto a
lazy first screen that is still loading reveals the same card (the node
is already disconnected after an eager render, so that is a no-op
there). Its retry link appears after `retryAfterMs`. The splash is
never the place a learner waits forever.

A script error calls `VS_BOOT.fail()`: the overlay fades, the app renders
its error screen, focus lands on `#view`. Slow startup is not an error;
it is a handover.
