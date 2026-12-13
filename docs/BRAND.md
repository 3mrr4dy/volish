# Brand

The VOLISH logo is **the marked V**: a white V over a gold highlighter
underline on the logo-blue tile. It is the same mark at every size — the
favicon, the rail, the launch film and the printed page all show this
one drawing. The wordmark is written beside it, and on launch the name is
written on screen.

This file is the brand contract. The artwork is duplicated in a few
static pages for offline-first reasons; `tools/check.py` fails if any
copy drifts from the geometry, colour or type rules below.

## 1. The mark

Canvas `0 0 32 32`. Blue tile, gold underline, white V, in that paint
order so the V sits on the highlighter.

| Part | Geometry | Colour | Notes |
| --- | --- | --- | --- |
| Tile | `rect 32×32`, `rx 8` | `--logo-blue` `#2b48d6` | corner = ¼ of the tile, the app's tile family |
| Underline | `M6.4 21.6h19.2` | `--logo-yellow` `#ffe066` | width `4.8`, round caps; it is the highlighter, wider than the V |
| V | `M8.6 8.4 16 22.2 23.4 8.4` | `--logo-white` `#ffffff` | width `3.4`, round caps and join; the point rests in the underline |

Why these numbers:

- The V path is 14.8 wide and 13.8 tall in a 32 tile: large enough to
  read at 16px, with about 6.7px of air on each side after the stroke.
- The underline is 19.2 wide and 4.8 thick — a marker stroke, not a rule.
  It is 2.2px wider than the V on each side, so the mark reads as a V
  *marked*, not a V underlined by accident.
- The V's tip stops at the underline's lower edge: the gold stays one
  continuous stroke behind the letter, so the mark reads as a highlighter
  mark, never as a V spearing a broken line.
- White on blue is 7.0:1; gold on blue is 5.4:1. Both clear the 3:1
  non-text contrast floor. Gold on paper is 1.2:1, so the mark never
  appears on paper without its blue tile (the first-run stage is a blue
  field, so its tile disappears into the field but the field is blue).
- The 8px tile radius is the same ¼-step as the app's icon tiles
  (`docs/design/system.md`, Shape). The mark never gets a shadow, gradient,
  outline, rotation or second colour.

The mark alone is the app icon and the favicon. The horizontal lockup is
the mark plus the wordmark.

## 2. The wordmark

`VOLISH` in **Bricolage Grotesque 700**, uppercase, tracking
`--logo-track` (`.02em`), no other styling.

Bricolage is the display companion: a contemporary grotesque with a
slightly flared, cut-in skeleton, compact enough for the rail and
confident at film sizes. It is **not** a reading face — Atkinson
Hyperlegible Next stays the product's voice for every word, label and
paragraph. Bricolage is reserved for the wordmark, the launch film's
name, and (in future) brand display only.

| Context | Mark | Wordmark | Gap |
| --- | --- | --- | --- |
| Home masthead (below 1024px) | 30px | 18px | 8px |
| Rail (≥1024px) | 32px | 18px | 8px |
| Launch film | `clamp(76px, 16.5cqmin, 116px)` | `clamp(34px, 9.5cqmin, 58px)` | `clamp(12px, 2.6cqmin, 22px)` |
| Website header | 32px | 1.15rem | 9px |
| Website footer | 32px | 17px | 10px |
| Print header | 18px | inherited | 6px |

- The mark and the wordmark are optically centred on one horizontal
  axis, not baseline-aligned. The mark is a tile; the wordmark is a
  cap-height run.
- **Clear space:** at least ¼ of the mark's height on all sides of the
  lockup, and at least ⅛ of the mark's height between mark and wordmark.
  Nothing enters that space: no text, rules, badges or images.
- **Minimum sizes:** mark 16px (favicon); lockup 24px mark with a 13px
  wordmark. Below that, use the mark alone.
- On the blue first-run stage the same SVG is used; the tile and field
  are the same blue, so only the V and its underline are visible. That is
  intentional: the stage shows the mark alone, never a capsule.

## 3. Motion: the name is written

The film is a one-shot, not a loop. It answers a launch, tells the
learner the app is opening, and then gets out of the way. The real status
line remains the only loading truth (`docs/SPLASH.md`).

| Beat | Start | What happens |
| --- | --- | --- |
| Tile | 40ms | tile settles in (scale .86 → 1 with a 1.5% overshoot), 380ms |
| V | 210ms | the V draws left-to-right in 360ms |
| Underline | 430ms | the gold highlighter draws under it in 360ms |
| Name | 640ms | **VOLISH is written** left-to-right in 620ms; a 2px gold pen tip travels with the reveal and fades at the full stop |
| Tagline | 1260ms | settles in as the name lands (opacity + 8px, no blur) |
| Review motif | 1350ms | rail draws, then the six real days (1·3·7·14·30·60) land 90ms apart |
| Status | 1450ms | the real boot stage appears |

- The name is written with a clip-path reveal on the wordmark and a pen
  tip that moves with `transform` (never `left`). The reveal is the only
  non-composited property besides the two one-shot SVG stroke draws; the
  surface is small and this happens while the first screen is already
  rendering underneath.
- Easing: `cubic-bezier(.45, .05, .25, 1)` for the write, `cubic-bezier(.5,
  .05, .25, 1)` for the draws. Nothing bounces except the tile's 1.5%
  settle and the review nodes' arrival.
- **Warm open:** the lockup alone, the name written in 240ms, no tagline,
  motif or visible status; 300–560ms total.
- **Reduced motion:** the finished lockup and the real status line, one
  160ms fade. No draw, no write, no loops.
- **Hover:** the rail mark is still. The film is a launch moment, not
  an ambient effect; nothing loops (the splash's status dots are the
  documented status exception and stop on release).
- The pen tip and all decorative motion are `aria-hidden`. The SVG is
  `role="img" aria-label="VOLISH"` in the splash and `aria-hidden` beside
  visible text; the link keeps `aria-label="VOLISH — home"`.

## 4. Don't

- Don't stretch, skew, rotate or outline the mark.
- Don't recolour the V or the underline; don't put the gold on paper
  without the blue tile.
- Don't put the mark in a circle or a second container.
- Don't set the wordmark in another typeface, lowercase, italics or with
  a gradient.
- Don't use Bricolage for reading copy, labels, headings or the tagline.
- Don't animate the mark on scroll, on every hover or on a loop.
- Don't use the mark as a bullet, a background or a loading spinner.

## 5. Files

| File | Role |
| --- | --- |
| `app/favicon.svg` | canonical vector (browser tab, PWA source) |
| `app/icons/icon-192.png`, `icon-512.png` | installable app icons |
| `app/icons/maskable-512.png`, `apple-touch-icon.png` | full-bleed maskable / iOS |
| `app/icons/og.png` | shared-link card |
| `app/page.html` | launch film + app loading mark |
| `app/js/core/icons.js` | `VS.brandMark` (rail, Home masthead, stage, print, install) |
| `app/404.html`, `app/offline.html` | system pages (inline, must render without assets) |
| `website/about.html`, `website/guide.html` | static site header/footer |
| `app/fonts/bricolage-grotesque-*.woff2` | the wordmark face (self-hosted, OFL) |
| `tools/vendor.py` | fetches the Bricolage subsets with the other fonts |
| `app/css/tokens.css` | `--logo-*`, `--logo-track`, `--font-brand`, `--boot-*` beats |
| `app/css/shell.css`, `app/css/motion.css` | lockup layout and the film |
| `tools/check.py` | the brand-drift gate |
| `docs/SPLASH.md` | the launch-film contract |
| `docs/DESIGN.md` | the design system references to the mark |

Regenerate the PNGs after changing `app/favicon.svg`:

```bash
python3 tools/build_icons.py     # needs google-chrome or chromium
```

## 6. Rollout checklist

- [x] Direction locked with the founder: keep the V + underline; make the
      name-writing the signature animation
- [x] Motion prototype approved in a browser (lockup, write, pen tip,
      responsive at 320 / 375 / 1280)
- [x] Wordmark face chosen: Bricolage Grotesque 700
- [x] Mark redrawn in `favicon.svg`, `VS.brandMark`, the splash and the
      app loading state
- [x] Splash rewritten as the horizontal lockup + name write; warm and
      reduced-motion branches updated
- [x] System pages updated
- [x] Static website marks and the guide footer updated
- [x] Icons and OG regenerated
- [x] Brand book, SPLASH and DESIGN updated
- [x] `tools/check.py` brand-drift gate added
- [x] `python3 tools/build.py`, screenshots and browser checks green
- [x] Committed and pushed
