#!/usr/bin/env node
/* tools/tests/test_notes.js — paper-note text (core/note-format.js) and
   the shelf normalizer (core/store-notes.js).
   ------------------------------------------------------------------
   The sanitizer is the one gate every note body passes on its way
   into storage: editor HTML, a restored backup and an AI paste-back
   all land here, so these pins hold the exact canonical output for
   hostile markup, the light-markdown converter (noteTextToHtml) and
   the plain-text readers the list/search/AI prompts use. The
   normalizer pins are the storage boundary: empty shells dropped,
   ids repaired, script bodies cleaned, the 300-doc cap keeping the
   most recently edited.

       node tools/tests/test_notes.js        (no dependencies)
   ------------------------------------------------------------------ */
"use strict";
const path = require("path");

global.window = { VS: {} };
global.VS = global.window.VS;   // browsers expose window.VS as the bare global VS
require(path.join(__dirname, "..", "..", "app", "js", "core", "note-format.js"));
global.VS.store = {};           // store-notes.js hangs its methods off VS.store
require(path.join(__dirname, "..", "..", "app", "js", "core", "store-notes.js"));
const VS = global.window.VS;

let failed = 0;
let cases = 0;

const fail = (msg) => { failed++; console.log("  FAIL  " + msg); };
const eq = (name, got, want) => {
  cases++;
  const a = JSON.stringify(got), b = JSON.stringify(want);
  if (a !== b) fail(name + ": got " + a + ", expected " + b);
};
const ok = (name, cond) => { cases++; if (!cond) fail(name); };

const S = VS.noteSanitize;
const T = VS.noteTextToHtml;
const P = VS.notePlainText;
const X = VS.noteExcerpt;

/* ── noteSanitize: the allowed subset, re-emitted canonically ────── */

// 1. b folds to strong; allowed markup round-trips tag for tag.
eq("sanitize b → strong", S("<p>Hello <b>bold</b></p>"), "<p>Hello <strong>bold</strong></p>");

// 2. script/style contents are dropped whole, never kept as text.
eq("sanitize script dropped whole", S("<p>a</p><script>alert(1)</script><p>b</p>"), "<p>a</p><p>b</p>");
eq("sanitize style dropped whole", S("<p>a</p><style>.x{color:red}</style><p>b</p>"), "<p>a</p><p>b</p>");
eq("sanitize unclosed script drops the rest", S("<p>a</p><script>alert(1)"), "<p>a</p>");

// 3. No attribute survives: handlers, hrefs and every other attr go.
eq("sanitize onclick stripped", S('<p onclick="x()">hi</p>'), "<p>hi</p>");
eq("sanitize a tag dropped, text kept (bare text wraps in p)", S('<a href="https://x">link</a>'), "<p>link</p>");
eq("sanitize img onerror dropped", S("<img src=x onerror=alert(1)>after"), "<p>after</p>");

// 4. A span carrying a background is a highlight; other spans are transparent.
eq("sanitize span background → mark",
  S('<p>a <span style="background-color: rgb(255, 224, 102)">hl</span> b</p>'),
  "<p>a <mark>hl</mark> b</p>");
eq("sanitize plain span transparent", S("<p>a <span>plain</span></p>"), "<p>a plain</p>");

// 5. div is the other contenteditable dialect: it becomes p.
eq("sanitize div → p", S("<div>one</div><div>two</div>"), "<p>one</p><p>two</p>");

// 6. Entities decode then re-escape: the canonical spelling comes back.
eq("sanitize entities round-trip", S("<p>fish &amp; chips &lt;3</p>"), "<p>fish &amp; chips &lt;3</p>");

// 7. Headings: h2/h3 are in the subset and kept. h1 is not — its tag is
//    dropped and the text kept bare (NOT folded to h2), pinned as built.
eq("sanitize h2/h3 kept", S("<h2>Head</h2><h3>Sub</h3><p>body</p>"), "<h2>Head</h2><h3>Sub</h3><p>body</p>");
eq("sanitize h1 tag dropped, text kept in its own paragraph", S("<h1>Big</h1><p>body</p>"), "<p>Big</p><p>body</p>");

// 8. Mis-nested and unclosed markup still lands well-formed: the stack
//    closes whatever was actually opened, in stack order.
eq("sanitize unclosed strong closed", S("<p>open <strong>bold"), "<p>open <strong>bold</strong></p>");
eq("sanitize mis-nested inline re-nested",
  S("<p><strong><em>x</strong>y</em></p>"), "<p><strong><em>x</em></strong>y</p>");
eq("sanitize nested p splits", S("<p>one<p>two"), "<p>one</p><p>two</p>");

// 9. Leading/trailing empty paragraphs (the editor's spilled <br>s) go.
eq("sanitize leading/trailing empty p trimmed",
  S("<p></p><p><br></p><p>hi</p><p> </p><p><br></p>"), "<p>hi</p>");
eq("sanitize all-empty body", S("<p></p><p><br></p>"), "");

/* ── noteTextToHtml: an AI answer (light markdown) → the subset ──── */

// 10. Headings: # is the note's h2; ## and ### both land on h3.
eq("textToHtml # title + body", T("# Title\n\nBody text."), "<h2>Title</h2><p>Body text.</p>");
eq("textToHtml ## part", T("## Part"), "<h3>Part</h3>");
eq("textToHtml ### part", T("### Part"), "<h3>Part</h3>");

// 11. Lists keep their kind.
eq("textToHtml bullets", T("- a\n- b"), "<ul><li>a</li><li>b</li></ul>");
eq("textToHtml numbered", T("1. one\n2. two"), "<ol><li>one</li><li>two</li></ol>");

// 12. Inline light markdown.
eq("textToHtml inline bold/italic/marked",
  T("**bold** and *italic* and ==marked=="),
  "<p><strong>bold</strong> and <em>italic</em> and <mark>marked</mark></p>");

// 13. Blockquote and rule.
eq("textToHtml blockquote", T("> wise words"), "<blockquote><p>wise words</p></blockquote>");
eq("textToHtml hr between paragraphs",
  T("para one\n\n---\n\npara two"), "<p>para one</p><hr><p>para two</p>");

// 14. Wrapped plain lines join into one paragraph.
eq("textToHtml wrapped lines join", T("line one\nline two"), "<p>line one line two</p>");

// 15. Fence markers are stripped; the words inside stay as text.
eq("textToHtml fenced block", T("```\ncode line\n```"), "<p>code line</p>");
eq("textToHtml fenced block with language", T("```js\ncode line\n```"), "<p>code line</p>");

// 16. Raw markup in the text is escaped before any tag is added: the
//     paste-back can never smuggle a live tag into a stored body.
eq("textToHtml raw script escaped",
  T("a <script>x</script> b"), "<p>a &lt;script&gt;x&lt;/script&gt; b</p>");
ok("textToHtml raw script makes no script tag", T("a <script>x</script> b").indexOf("<script") === -1);

/* ── notePlainText / noteExcerpt / noteIsEmpty ───────────────────── */

// 17. Block ends become lines; inline tags vanish; entities come back.
eq("plainText paragraphs + inline",
  P("<p>Hello <strong>bold</strong></p><p>Next</p>"), "Hello bold\nNext");
eq("plainText heading + list items",
  P("<h2>Title</h2><p>Body</p><ul><li>one</li><li>two</li></ul>"), "Title\nBody\none\ntwo");
eq("plainText blockquote", P("<blockquote><p>wise words</p></blockquote>"), "wise words");
eq("plainText entities decoded", P("<p>fish &amp; chips</p>"), "fish & chips");
eq("plainText br line break", P("<p>a<br>b</p>"), "a\nb");

// 18. Excerpt: the flat text, cut at the limit with an ellipsis.
eq("excerpt truncates at limit", X("<p>abcdefghijklmnopqrstuvwxyz</p>", 10), "abcdefghi…");
eq("excerpt short text untouched", X("<p>short</p>", 10), "short");
eq("excerpt default limit is 140 chars", X("<p>" + "x".repeat(200) + "</p>").length, 140);
ok("excerpt default cut ends with …", X("<p>" + "x".repeat(200) + "</p>").slice(-1) === "…");
eq("excerpt joins blocks with a middle dot, not run-on prose",
  X("<h2>The rule</h2><p>Use it daily.</p>"), "The rule · Use it daily.");
eq("fenced markdown table becomes a real table",
  T("```markdown\n| Wrong | Correct |\n|---|---|\n| He work every day. | He works every day. |\n```"),
  "<table><tr><th>Wrong</th><th>Correct</th></tr><tr><td>He work every day.</td><td>He works every day.</td></tr></table>");
eq("sanitize keeps table structure, strips cell attrs",
  S('<table onclick="x()"><tr><td onclick="y()">a</td></tr></table>'),
  "<table><tr><td>a</td></tr></table>");

// 19. Emptiness is about words, not tags.
eq("isEmpty empty p", VS.noteIsEmpty("<p></p>"), true);
eq("isEmpty p with only a br", VS.noteIsEmpty("<p><br></p>"), true);
eq("isEmpty p with text", VS.noteIsEmpty("<p>hi</p>"), false);

/* ── _normalizeNoteDocs: the storage boundary ────────────────────── */

const norm = (docs) => {
  const st = { noteDocs: docs };
  VS.store._normalizeNoteDocs(st);
  return st.noteDocs;
};
// A missing/garbage shelf normalizes to an empty one, never a crash.
eq("normalize missing shelf → []", norm(undefined), []);
eq("normalize non-object entries dropped",
  norm([null, "junk", 42, { id: "nabc123", title: "T", body: "<p>hi</p>", created: 1, updated: 2 }]),
  [{ id: "nabc123", title: "T", body: "<p>hi</p>", created: 1, updated: 2 }]);

// 20. An empty shell (no title, no words) is dropped; a doc with only
//     body text is content and kept whole.
eq("normalize empty shell dropped", norm([{ id: "nabc", title: "", body: "" }]), []);
eq("normalize body-only doc kept",
  norm([{ id: "nabc123", title: "", body: "<p>hi</p>", created: 100, updated: 200 }]),
  [{ id: "nabc123", title: "", body: "<p>hi</p>", created: 100, updated: 200 }]);

// 21. Title whitespace collapses; a script body is sanitized, not kept.
eq("normalize title whitespace collapsed",
  norm([{ id: "nabc123", title: "  Hello   world\n again ", body: "<p>hi</p>", created: 100, updated: 200 }]),
  [{ id: "nabc123", title: "Hello world again", body: "<p>hi</p>", created: 100, updated: 200 }]);
const scripted = norm([{ id: "nabc123", title: "T", body: "<p>a</p><script>alert(1)</script><p>b</p>", created: 100, updated: 200 }]);
eq("normalize script body sanitized", scripted[0].body, "<p>a</p><p>b</p>");
ok("normalize script body has no script tag", scripted[0].body.indexOf("script") === -1);

// 22. Ids: a valid one is preserved; an invalid or duplicate one is
//     regenerated (the first copy of a duplicate keeps the shared id).
eq("normalize valid id preserved",
  norm([{ id: "nAbc_123-x", title: "T", body: "<p>hi</p>", created: 100, updated: 200 }])[0].id,
  "nAbc_123-x");
const badId = norm([{ id: "bad id!", title: "T", body: "<p>hi</p>", created: 100, updated: 200 }]);
ok("normalize invalid id regenerated", badId.length === 1 && /^n[A-Za-z0-9_-]+$/.test(badId[0].id));
const dup = norm([
  { id: "nsame1", title: "One", body: "<p>a</p>", created: 100, updated: 300 },
  { id: "nsame1", title: "Two", body: "<p>b</p>", created: 100, updated: 200 },
]);
eq("normalize duplicate ids: both docs kept", dup.length, 2);
eq("normalize duplicate ids: earlier-updated copy keeps the id", dup[0].id, "nsame1");
eq("normalize duplicate ids: titles in order", dup.map((d) => d.title), ["One", "Two"]);
ok("normalize duplicate ids: second copy regenerated",
  dup[1].id !== "nsame1" && /^n[A-Za-z0-9_-]+$/.test(dup[1].id));

// 23. Timestamps: numeric, positive, and each falls back to the other
//     (created ← updated ← now; updated ← created).
eq("normalize created falls back to updated",
  norm([{ id: "nabc123", title: "T", body: "<p>hi</p>", updated: 777 }]),
  [{ id: "nabc123", title: "T", body: "<p>hi</p>", created: 777, updated: 777 }]);
eq("normalize updated falls back to created",
  norm([{ id: "nabc123", title: "T", body: "<p>hi</p>", created: 555 }]),
  [{ id: "nabc123", title: "T", body: "<p>hi</p>", created: 555, updated: 555 }]);
const noTimes = norm([{ id: "nabc123", title: "T", body: "<p>hi</p>" }])[0];
ok("normalize missing times become one fresh stamp",
  typeof noTimes.created === "number" && noTimes.created > 0 && noTimes.updated === noTimes.created);
const badTimes = norm([{ id: "nabc123", title: "T", body: "<p>hi</p>", created: "x", updated: -5 }])[0];
ok("normalize invalid times become one fresh stamp",
  typeof badTimes.created === "number" && badTimes.created > 0 && badTimes.updated === badTimes.created);

// 24. The cap: over 300 docs the most recently edited survive, returned
//     oldest-created first; the five least recently edited are dropped.
const capped = norm(Array.from({ length: 305 }, (_, i) => ({
  id: "n" + i, title: "Doc " + i, body: "<p>b" + i + "</p>", created: 1000 + i, updated: 1000 + i,
})));
eq("normalize cap keeps 300", capped.length, 300);
eq("normalize cap's _MAX_NOTEDOCS is 300", VS.store._MAX_NOTEDOCS, 300);
eq("normalize cap's noteDocLimit is 300", VS.store.noteDocLimit, 300);
eq("normalize cap drops the oldest-updated five", capped[0].id, "n5");
eq("normalize cap keeps the newest", capped[capped.length - 1].id, "n304");

// 25. Style-carried inline formatting (some browsers write bold /
//     italic / underline / highlight as styled spans) becomes its tag.
eq("sanitize span font-weight bold becomes strong",
  VS.noteSanitize('<p>a <span style="font-weight: bold">b</span></p>'), "<p>a <strong>b</strong></p>");
eq("sanitize span font-weight 700 becomes strong",
  VS.noteSanitize('<p>a <span style="font-weight:700">b</span></p>'), "<p>a <strong>b</strong></p>");
eq("sanitize span font-style italic becomes em",
  VS.noteSanitize('<p>a <span style="font-style: italic">b</span></p>'), "<p>a <em>b</em></p>");
eq("sanitize span underline becomes u",
  VS.noteSanitize('<p>a <span style="text-decoration: underline">b</span></p>'), "<p>a <u>b</u></p>");
eq("sanitize span background still becomes mark (highlight wins)",
  VS.noteSanitize('<p>a <span style="background-color: yellow; font-weight: bold">b</span></p>'), "<p>a <mark>b</mark></p>");

// 26. A self-closed script tag opens nothing: the words after it stay.
eq("sanitize self-closed script keeps the remainder",
  VS.noteSanitize("<p>a</p><script/><p>b</p>"), "<p>a</p><p>b</p>");

if (failed) {
  console.log("test_notes FAILED (" + failed + " problem(s), " + cases + " cases)");
  process.exit(1);
}
console.log("test_notes OK (" + cases + " cases)");
