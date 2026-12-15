#!/usr/bin/env python3
"""tools/tests/test_design_tokens.py — the design-token gate, both directions.

Drives check.check_design_tokens / check_a11y_floors with ROOT monkeypatched
to a temp fixture (mock content only; tools/ is not shipped or scanned):
  (i)   hex outside tokens.css in app-core is a violation,
  (ii)  border-radius: var(--r-lg) passes, var(--paper) fails (var loophole),
  (iii) hex in website CSS is a violation (website surface enforces),
  (iv)  an empty app-core scope errors instead of passing silently,
  (v)   a canonical breakpoint passes, 768px in app-core fails,
  (vi)  --tap below 44px fails the a11y floor,
  (vii) z-index var(--paper) / an undefined --z-* fail (var loophole),
  (viii) lazy print hex warns only (ratchet), never errors.

    python3 tools/tests/test_design_tokens.py   (tools/check.py runs it too)
"""
import importlib.util
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
spec = importlib.util.spec_from_file_location("volish_check", ROOT / "tools" / "check.py")
check = importlib.util.module_from_spec(spec)
spec.loader.exec_module(check)

fails = []


def expect(name, cond, detail=""):
    print(("  PASS  " if cond else "  FAIL  ") + name + (("  -- " + detail) if detail else ""))
    if not cond:
        fails.append(name)


TOKENS = """:root {
  --tap: 44px;
  --r-lg: 12px; --r-md: 8px;
  --z-dialog: 60; --z-base: 1;
  --paper: #f3f5f9; --surface: #ffffff;
  --ink: #141b2d; --ink-2: #465066; --ink-3: #56617a;
  --brand: #2b48d6; --brand-fill: var(--brand); --on-brand: #ffffff;
  --focus-ring: #7386e4;
  --good: #0f744f; --good-soft: #dcf4e9;
  --bad: #b3302f; --bad-soft: #fce3e3; --on-bad: #ffffff;
  --mark: #ffe066; --on-mark: #4a3900;
  --note-soft: #eef2f8; --note-ink: #22344f;
}
@media screen {
  :root[data-theme="night"] {
    --paper: #15171c; --surface: #1c1f25;
    --ink: #e6e3dc; --ink-2: #b8b4ac; --ink-3: #a3a097;
  }
}
"""

SYSTEM = """.x:focus-visible { outline: 2px solid var(--focus-ring); }
@media (prefers-reduced-motion: reduce) { .x { animation: none; } }
@media (forced-colors: active) { .x { outline: 1px solid Highlight; } }
"""

BENIGN = ".ok { color: var(--ink); }\n"

DEFAULT_FILES = {
    "tools/build.py": 'STYLES = ["app/css/tokens.css", "app/css/components.css", "app/css/system.css"]\n',
    "app/css/tokens.css": TOKENS,
    "app/css/system.css": SYSTEM,
    "app/css/components.css": BENIGN,
    "website/css/site.css": BENIGN,
    "website/css/about.css": BENIGN,
    "website/css/guide.css": BENIGN,
    "website/css/footer.css": BENIGN,
    "app/css/views/print.css": BENIGN,
    "app/css/views/word-image.css": BENIGN,
    "app/css/views/share.css": BENIGN,
    "app/css/views/pairs.css": BENIGN,
}


def run_fixture(overrides, fn):
    with tempfile.TemporaryDirectory() as td:
        base = Path(td)
        files = dict(DEFAULT_FILES)
        files.update(overrides)
        for rel, text in files.items():
            p = base / rel
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(text, encoding="utf-8")
        errors, warnings = [], []
        old = check.ROOT
        check.ROOT = base
        try:
            fn(errors, warnings)
        finally:
            check.ROOT = old
        return errors, warnings


def design(overrides):
    return run_fixture(overrides, lambda e, w: check.check_design_tokens(e, w))


def a11y(overrides):
    return run_fixture(overrides, lambda e, w: check.check_a11y_floors(e, w))


# (i) Hex outside tokens.css in app-core is a violation; benign passes.
errors, _ = design({"app/css/components.css": ".bad { color: #ff0000; }\n"})
expect("(i) hex in app-core fails",
       any("components.css" in e and "design-token hex" in e for e in errors), "; ".join(errors))
errors, _ = design({})
expect("(i2) benign tree passes the design gate", not errors, "; ".join(errors))

# (ii) Radius var(): a defined --r-* passes; any other var fails.
errors, _ = design({"app/css/components.css": ".ok { border-radius: var(--r-lg); }\n"})
expect("(ii) border-radius var(--r-lg) passes",
       not any("design-token radius" in e for e in errors), "; ".join(errors))
errors, _ = design({"app/css/components.css": ".bad { border-radius: var(--paper); }\n"})
expect("(ii2) border-radius var(--paper) fails",
       any("design-token radius" in e for e in errors), "; ".join(errors))

# (iii) Website surface enforces hex too.
errors, _ = design({"website/css/site.css": ".bad { color: #123456; }\n"})
expect("(iii) hex in website CSS fails",
       any("website/css/site.css" in e and "design-token hex" in e for e in errors), "; ".join(errors))

# (iv) Empty scope guard: STYLES with nothing to scan must error, not pass.
errors, _ = design({"tools/build.py": 'STYLES = ["app/css/tokens.css"]\n'})
expect("(iv) empty app-core scope fails closed",
       any("design-token scope" in e and "empty" in e for e in errors), "; ".join(errors))

# (v) Canonical breakpoint passes; 768px in app-core fails.
errors, _ = design({"app/css/components.css":
                    "@media (min-width: 600px) { .ok { color: var(--ink); } }\n"})
expect("(v) canonical 600px breakpoint passes",
       not any("design-token breakpoint" in e for e in errors), "; ".join(errors))
errors, _ = design({"app/css/components.css":
                    "@media (min-width: 768px) { .ok { color: var(--ink); } }\n"})
expect("(v2) 768px breakpoint in app-core fails",
       any("design-token breakpoint" in e for e in errors), "; ".join(errors))

# (vi) --tap below the 44px floor fails; the benign 44px passes.
errors, _ = a11y({"app/css/tokens.css": TOKENS.replace("--tap: 44px;", "--tap: 40px;")})
expect("(vi) --tap 40px fails the a11y floor",
       any("--tap" in e for e in errors), "; ".join(errors))
errors, _ = a11y({})
expect("(vi2) benign tokens pass the a11y floors", not errors, "; ".join(errors))

# (vii) z-index var() loophole: non---z-* and undefined --z-* both fail.
errors, _ = design({"app/css/components.css": ".bad { z-index: var(--paper); }\n"})
expect("(vii) z-index var(--paper) fails",
       any("design-token z-index" in e for e in errors), "; ".join(errors))
errors, _ = design({"app/css/components.css": ".bad { z-index: var(--z-nope); }\n"})
expect("(vii2) z-index var(--z-nope) (undefined) fails",
       any("design-token z-index" in e and "does not define" in e for e in errors), "; ".join(errors))
errors, _ = design({"app/css/components.css": ".ok { z-index: var(--z-dialog); }\n"})
expect("(vii3) z-index var(--z-dialog) passes",
       not any("design-token z-index" in e for e in errors), "; ".join(errors))

# (viii) Lazy surface: hex is warn-only (ratchet), never an error.
errors, warnings = design({"app/css/views/print.css": ".bad { color: #888888; }\n"})
expect("(viii) lazy print hex warns, does not error",
       not any("print.css" in e and "design-token hex" in e for e in errors)
       and any("print.css" in w and "hex" in w and "warn-only" in w for w in warnings),
       f"errors={errors} warnings={warnings}")

print(f"design-tokens FAILED: {len(fails)} check(s)" if fails else "design-tokens OK")
sys.exit(1 if fails else 0)
