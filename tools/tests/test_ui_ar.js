/* Test the localization boundary without opening a learner's database. */
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.resolve(__dirname, "../..");
const messages = require("../../app/data/ui-ar.json");
const window = { VOLISH_AR_MESSAGES: messages };
vm.runInNewContext(fs.readFileSync(path.join(root, "app/js/core/ui-ar.js"), "utf8"), { window });
const { t, markup, pageTitle } = window.VOLISH_UI;
const chunks = (parts) => Array.from(markup(parts));
assert.equal(t("Backup & move"), "النسخ الاحتياطي والنقل");
assert.equal(t("a hard word"), "a hard word");
assert.equal(t("constructor"), "constructor");
assert.equal(pageTitle({ title: () => "Home" }), "الرئيسية · VOLISH");
assert.equal(pageTitle({ title: () => "Notes", contentTitle: p => p.title }, { title: "Home" }), "Home · VOLISH");
assert.equal(pageTitle({ title: () => "Notes", contentTitle: () => "" }), t("Notes") + " · VOLISH");
assert.equal(t("That file is not a VOLISH backup."), "هذا الملف ليس نسخة احتياطية من ڤولش.");
assert.deepEqual(chunks(['<button aria-label="Close" data-title="Close">Close</button>']),
  ['<button aria-label="إغلاق" data-title="Close">إغلاق</button>']);
assert.deepEqual(chunks(['<p lang="en" dir="ltr">', '</p><button>Save</button>']),
  ['<p lang="en" dir="ltr">', '</p><button>حفظ</button>']);
assert.deepEqual(chunks(['<input placeholder="Search your words" value="', '">']),
  ['<input placeholder="ابحث في كلماتك" value="', '">']);
assert.deepEqual(chunks(['<!-- <p>Home</p> --><label>Level &amp; Arabic</label>']),
  ['<!-- <p>Home</p> --><label>المستوى والعربية</label>']);
for (const [source, localized] of Object.entries(messages)) {
  assert.ok(localized.length, source);
  assert.deepEqual(localized.match(/\{[a-z]+\}/g)?.sort() || [], source.match(/\{[a-z]+\}/g)?.sort() || [], source);
  assert.ok(!/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/.test(localized), source);
}
console.log("Arabic UI: labels, accessibility attributes, data boundaries, message placeholders and bidi checks passed.");
