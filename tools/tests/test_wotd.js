#!/usr/bin/env node
/* tools/tests/test_wotd.js — VS.wotd (core/wotd.js): the Wiktionary word of
   the day feed parser, its free-dictionary and Tatoeba enrichment picks,
   and the load/cache/settings gate around them.
   ------------------------------------------------------------------
   The feed fixture mirrors the live featuredfeed shape verified
   2026-12-15: items oldest-first, the description is XML-escaped HTML
   (no CDATA), the word sits in a WOTD-rss-title span wrapped by the real
   entry anchor, the part of speech is the <i> right after it, and the
   definition is the first <li> of WOTD-rss-description only. Network is
   faked by URL route; VS.store is a minimal stub ({ settings, state,
   flush }) defined after vs.js and before wotd.js, exactly the surface
   wotd.js is allowed to touch.

       node tools/tests/test_wotd.js        (no dependencies)
   ------------------------------------------------------------------ */
"use strict";
const path = require("path");

/* Minimal browser globals for core/vs.js at load time (as test_store.js). */
global.window = { addEventListener() {} };
global.document = {
  addEventListener() {},
  getElementById: () => null,
  querySelector: () => null,
  querySelectorAll: () => [],
  createElement: () => ({ style: {}, classList: { add() {}, remove() {}, toggle() {} }, appendChild() {}, remove() {} }),
  body: { classList: { add() {}, remove() {}, toggle() {} }, appendChild() {} },
  head: { appendChild() {} },
  activeElement: null,
};
require(path.join(__dirname, "..", "..", "app", "js", "core", "vs.js"));
global.VS = global.window.VS;
const VS = global.window.VS;

/* Minimal store stub: the exact surface core/wotd.js may use. */
let settingsObj = { wotdOnline: true };
let flushCalls = 0;
VS.store = {
  settings: () => settingsObj,
  state: {},
  flush: () => { flushCalls++; return Promise.resolve(true); },
};

require(path.join(__dirname, "..", "..", "app", "js", "core", "wotd.js"));
const wotd = VS.wotd;

let failed = 0, cases = 0;
const fail = (m) => { failed++; console.log("  FAIL  " + m); };
const ok = (name, cond) => { cases++; if (!cond) fail(name); };
const eq = (name, got, want) => {
  cases++;
  if (JSON.stringify(got) !== JSON.stringify(want)) fail(name + ": got " + JSON.stringify(got) + ", expected " + JSON.stringify(want));
};
const NOW = new Date(Date.UTC(2026, 11, 15, 12, 0, 0));   // 2026-12-15, UTC noon

/* ── Fixtures ─────────────────────────────────────────────────────── */

/* Live-shaped feed: oldest item first (as served), description is
   XML-escaped HTML, entry anchor wraps the title span, junk after the
   first <li> inside the description div (as seen on polluted days). */
const FEED_XML = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Wiktionary:Word of the day</title>
<link>https://en.wiktionary.org/wiki/Wiktionary:Word_of_the_day</link>
<description>Each day a new word.</description>
<item><title>ponderous</title>
<link>https://en.wiktionary.org/wiki/Wiktionary:Word_of_the_day/2026-12-14</link>
<guid>https://en.wiktionary.org/wiki/Wiktionary:Word_of_the_day/2026-12-14</guid>
<pubDate>Mon, 14 Dec 2026 00:00:00 GMT</pubDate>
<description>&lt;b&gt;&lt;a href="/wiki/ponderous#English"&gt;&lt;span id="WOTD-rss-title"&gt;ponderous&lt;/span&gt;&lt;/a&gt;&lt;/b&gt; &lt;i&gt;adj&lt;/i&gt;. &lt;div id="WOTD-rss-description"&gt;&lt;ol&gt;&lt;li&gt;Heavy and slow.&lt;/li&gt;&lt;/ol&gt;&lt;/div&gt;</description></item>
<item><title>slippery slope</title>
<link>https://en.wiktionary.org/wiki/Wiktionary:Word_of_the_day/2026-12-15</link>
<guid>https://en.wiktionary.org/wiki/Wiktionary:Word_of_the_day/2026-12-15</guid>
<pubDate>Tue, 15 Dec 2026 00:00:00 GMT</pubDate>
<description>&lt;b&gt;&lt;a href="/wiki/slippery_slope#English"&gt;&lt;span id="WOTD-rss-title"&gt;slippery slope&lt;/span&gt;&lt;/a&gt;&lt;/b&gt; &lt;i&gt;n&lt;/i&gt;. &lt;div id="WOTD-rss-description"&gt;&lt;ol&gt;&lt;li&gt;A &lt;a href="/wiki/course"&gt;course&lt;/a&gt; of action that seems harmless at first but leads to trouble &amp;amp; regret.&lt;ol&gt;&lt;li&gt;sub note must not appear&lt;/li&gt;&lt;/ol&gt;&lt;/li&gt;&lt;/ol&gt;&lt;p&gt;Extra polluting note.&lt;/p&gt;&lt;/div&gt;</description></item>
</channel></rss>`;

/* No title span and no entry anchor: the title element and the item
   link are the fallbacks, and the trailing feed artifact is stripped. */
const FALLBACK_XML = `<?xml version="1.0"?><rss version="2.0"><channel>
<item><title>serendipity : Word of the day for Tuesday, 15 Dec 2026</title>
<link>https://en.wiktionary.org/wiki/Wiktionary:Word_of_the_day/2026-12-15</link>
<pubDate>Tue, 15 Dec 2026 00:00:00 GMT</pubDate>
<description>&lt;i&gt;n&lt;/i&gt;. &lt;div id="WOTD-rss-description"&gt;&lt;ol&gt;&lt;li&gt;The faculty of making fortunate discoveries by accident.&lt;/li&gt;&lt;/ol&gt;&lt;/div&gt;</description></item>
</channel></rss>`;

/* CDATA variant (older feed shape): raw HTML inside the description. */
const CDATA_XML = `<?xml version="1.0"?><rss version="2.0"><channel>
<item><title>lucid</title>
<link>https://en.wiktionary.org/wiki/Wiktionary:Word_of_the_day/2026-12-15</link>
<pubDate>Tue, 15 Dec 2026 00:00:00 GMT</pubDate>
<description><![CDATA[<b><span id="WOTD-rss-title">lucid</span></b> <i>adj</i>. <div id="WOTD-rss-description"><ol><li>Clear and easy to understand.</li></ol></div>]]></description></item>
</channel></rss>`;

/* Newest item unusable (no <li>), older one valid: the valid one wins. */
const INVALID_LATEST_XML = `<?xml version="1.0"?><rss version="2.0"><channel>
<item><title>ponderous</title>
<link>https://en.wiktionary.org/wiki/Wiktionary:Word_of_the_day/2026-12-14</link>
<pubDate>Mon, 14 Dec 2026 00:00:00 GMT</pubDate>
<description>&lt;b&gt;&lt;a href="/wiki/ponderous#English"&gt;&lt;span id="WOTD-rss-title"&gt;ponderous&lt;/span&gt;&lt;/a&gt;&lt;/b&gt; &lt;i&gt;adj&lt;/i&gt;. &lt;div id="WOTD-rss-description"&gt;&lt;ol&gt;&lt;li&gt;Heavy and slow.&lt;/li&gt;&lt;/ol&gt;&lt;/div&gt;</description></item>
<item><title>broken</title>
<link>https://en.wiktionary.org/wiki/Wiktionary:Word_of_the_day/2026-12-15</link>
<pubDate>Tue, 15 Dec 2026 00:00:00 GMT</pubDate>
<description>&lt;b&gt;&lt;span id="WOTD-rss-title"&gt;broken&lt;/span&gt;&lt;/b&gt; &lt;i&gt;n&lt;/i&gt;. No list here.</description></item>
</channel></rss>`;

const FREE_OK = {
  word: "slippery slope",
  entries: [{
    partOfSpeech: "noun",
    pronunciations: [{ type: "ipa", text: "/ˈslɪpəri sloʊp/" }],
    senses: [{ definition: "A course of action that leads to trouble.", examples: ["This slippery slope is dangerous indeed today."] }],
  }],
};

const TATOEBA_OK = {
  data: [
    { id: 1, text: "Slippery slope arguments are very common in politics today.", license: "CC BY 2.0 FR", owner: "alice", is_unapproved: false },
    { id: 777, text: "A slippery slope can trouble everyone.", license: "CC0", owner: "carol", is_unapproved: false },
  ],
};

/* Fake fetch routed by URL substring; records every URL it was asked for. */
function fakeFetch(routes) {
  const calls = [];
  const fn = async (url) => {
    calls.push(String(url));
    for (const r of routes) {
      if (String(url).indexOf(r.match) > -1) {
        if (r.throw) throw new Error(r.throw);
        return r.respond;
      }
    }
    throw new Error("unexpected fetch: " + url);
  };
  fn.calls = calls;
  return fn;
}
const resText = (xml) => ({ ok: true, status: 200, text: async () => xml, json: async () => { throw new Error("not json"); } });
const resJson = (obj) => ({ ok: true, status: 200, json: async () => obj, text: async () => JSON.stringify(obj) });
function resetStore() {
  VS.store.state = {};
  settingsObj = { wotdOnline: true };
  flushCalls = 0;
}

(async () => {
  /* ── FEED_URL ───────────────────────────────────────────────────── */
  eq("FEED_URL exact (origin=* is load-bearing for CORS)",
    wotd.FEED_URL, "https://en.wiktionary.org/w/api.php?action=featuredfeed&feed=wotd&origin=*");

  /* ── utcKey ─────────────────────────────────────────────────────── */
  eq("utcKey ISO boundary stays on its UTC day", wotd.utcKey("2026-12-15T23:30:00Z"), "2026-12-15");
  eq("utcKey Date object, zero-padded", wotd.utcKey(new Date(Date.UTC(2026, 0, 5, 23, 59))), "2026-01-05");
  eq("utcKey epoch ms", wotd.utcKey(Date.UTC(2026, 11, 15, 0, 30)), "2026-12-15");
  eq("utcKey RFC pubDate", wotd.utcKey("Tue, 15 Dec 2026 00:00:00 GMT"), "2026-12-15");
  eq("utcKey invalid string", wotd.utcKey("not a date"), "");
  eq("utcKey undefined", wotd.utcKey(undefined), "");

  /* ── cleanText ──────────────────────────────────────────────────── */
  eq("cleanText strips tags", wotd.cleanText("<p>Hello <b>world</b></p>"), "Hello world");
  eq("cleanText strips script/style content",
    wotd.cleanText('<script>alert("x")</script>Hello<style>.a{color:red}</style> world'), "Hello world");
  ok("cleanText leaves no script text", wotd.cleanText("<script>secret()</script>Visible").indexOf("secret") === -1);
  eq("cleanText decodes named + decimal + hex entities",
    wotd.cleanText("fish &amp; chips &#39;n&#x27; &#65; &lt;ok&gt;"), "fish & chips 'n' A <ok>");
  eq("cleanText keeps punctuation attached", wotd.cleanText("<b>word</b>, next"), "word, next");
  eq("cleanText collapses whitespace", wotd.cleanText("  a\n \t b   c "), "a b c");
  eq("cleanText null is empty", wotd.cleanText(null), "");

  /* ── posName ────────────────────────────────────────────────────── */
  const posCases = [
    ["n", "noun"], ["v", "verb"], ["adj", "adjective"], ["adv", "adverb"],
    ["prep", "preposition"], ["pron", "pronoun"], ["conj", "conjunction"],
    ["intj", "interjection"], ["num", "numeral"], ["phr", "phrase"],
    ["N", "noun"], ["n.", "noun"], ["noun", "noun"], ["xyz", "xyz"], ["", ""], ["  ", ""],
  ];
  posCases.forEach(([raw, want]) => eq("posName(" + JSON.stringify(raw) + ")", wotd.posName(raw), want));

  /* ── parseFeed ──────────────────────────────────────────────────── */
  const parsed = wotd.parseFeed(FEED_XML);
  ok("parseFeed live fixture parses", !!parsed);
  eq("parseFeed picks latest item (feed is oldest-first)", parsed && parsed.word, "slippery slope");
  eq("parseFeed pos n -> noun", parsed && parsed.pos, "noun");
  eq("parseFeed definition is first li only, cleaned, entities decoded, sub-list stripped",
    parsed && parsed.definition,
    "A course of action that seems harmless at first but leads to trouble & regret.");
  eq("parseFeed date is pubDate in UTC", parsed && parsed.date, "2026-12-15");
  eq("parseFeed link is the entry anchor, absolutised, fragment kept",
    parsed && parsed.link, "https://en.wiktionary.org/wiki/slippery_slope#English");

  const fb = wotd.parseFeed(FALLBACK_XML);
  eq("parseFeed fallback word from title, artifact stripped", fb && fb.word, "serendipity");
  eq("parseFeed fallback link is the item link", fb && fb.link,
    "https://en.wiktionary.org/wiki/Wiktionary:Word_of_the_day/2026-12-15");
  eq("parseFeed fallback pos from head <i>", fb && fb.pos, "noun");
  eq("parseFeed fallback definition", fb && fb.definition,
    "The faculty of making fortunate discoveries by accident.");

  const cd = wotd.parseFeed(CDATA_XML);
  eq("parseFeed CDATA word", cd && cd.word, "lucid");
  eq("parseFeed CDATA pos adj -> adjective", cd && cd.pos, "adjective");
  eq("parseFeed CDATA definition", cd && cd.definition, "Clear and easy to understand.");

  const inv = wotd.parseFeed(INVALID_LATEST_XML);
  eq("parseFeed skips invalid newest item, keeps latest valid", inv && inv.word, "ponderous");

  eq("parseFeed empty xml is null", wotd.parseFeed(""), null);
  eq("parseFeed garbage is null", wotd.parseFeed("not xml at all"), null);
  eq("parseFeed null is null", wotd.parseFeed(null), null);
  eq("parseFeed item without definition is null",
    wotd.parseFeed(`<rss><channel><item><title>x</title><link>https://en.wiktionary.org/wiki/x</link><pubDate>Tue, 15 Dec 2026 00:00:00 GMT</pubDate><description>&lt;span id="WOTD-rss-title"&gt;x&lt;/span&gt;</description></item></channel></rss>`),
    null);

  /* ── pickFreeDict ───────────────────────────────────────────────── */
  const freeJson = {
    word: "slippery slope",
    entries: [
      { partOfSpeech: "verb", pronunciations: [{ type: "ipa", text: "/vɜrb/" }],
        senses: [{ definition: "verb def", examples: ["He will verb it very carefully today."] }] },
      { partOfSpeech: "noun",
        pronunciations: [{ type: "text", text: "ignore me" }, { type: "ipa", text: "/slɪpəri/" }, { type: "ipa", text: "/slɪpəri/" }],
        senses: [
          { definition: "noun def", examples: ["Too short."] },
          { definition: "second noun def", examples: ["A good example sentence lives here today."] },
        ] },
    ],
  };
  const freeNoun = wotd.pickFreeDict(freeJson, "noun");
  eq("pickFreeDict prefers the pos-matching entry (ipa, slashes stripped)", freeNoun.ipa, "slɪpəri");
  eq("pickFreeDict scans all senses for a usable example", freeNoun.example, "A good example sentence lives here today.");
  eq("pickFreeDict definition is the chosen entry's first sense", freeNoun.definition, "noun def");
  eq("pickFreeDict pos is the chosen entry pos, mapped", freeNoun.pos, "noun");

  const freeFallback = wotd.pickFreeDict(freeJson, "adjective");
  eq("pickFreeDict no pos match falls back to first entry", freeFallback.pos, "verb");
  eq("pickFreeDict pos mismatch yields no example or definition",
    [freeFallback.example, freeFallback.definition], ["", ""]);
  eq("pickFreeDict abbreviation pos matches", wotd.pickFreeDict(freeJson, "n").pos, "noun");

  const long25 = Array.from({ length: 25 }, (_, i) => "w" + (i + 1)).join(" ") + ".";
  const freeLong = wotd.pickFreeDict({
    entries: [{ partOfSpeech: "noun", pronunciations: [],
      senses: [{ definition: "d", examples: [long25, "Short but usable example lives here."] }] }],
  }, "noun");
  eq("pickFreeDict skips the 25-word example", freeLong.example, "Short but usable example lives here.");

  const freeEmpty = wotd.pickFreeDict({ word: "nope", entries: [] }, "noun");
  eq("pickFreeDict empty entries (live 200 shape) is all empty",
    [freeEmpty.ipa, freeEmpty.example, freeEmpty.definition, freeEmpty.pos], ["", "", "", ""]);
  const freeNull = wotd.pickFreeDict(null, "noun");
  eq("pickFreeDict null json is all empty, never throws",
    [freeNull.ipa, freeNull.example, freeNull.definition, freeNull.pos], ["", "", "", ""]);

  /* ── pickTatoeba ────────────────────────────────────────────────── */
  const tato = wotd.pickTatoeba({
    data: [
      { id: 1, text: "Slippery slope arguments are very common in politics today.", license: "CC BY 2.0 FR", owner: "alice", is_unapproved: false },
      { id: 2, text: "This slippery slope is dangerous.", license: "CC0", owner: "bob", is_unapproved: true },
      { id: 777, text: "A slippery slope can trouble everyone.", license: "CC0", owner: "carol", is_unapproved: false },
      { id: 3, text: "Short one here.", license: "CC0", owner: "dan", is_unapproved: false },
      { id: 4, text: "An unrelated sentence about cooking dinner tonight.", license: "CC0", owner: "erin", is_unapproved: false },
    ],
  }, "slippery slope");
  eq("pickTatoeba prefers CC0 approved match, attribution intact",
    tato && [tato.text, tato.license, tato.owner, tato.id],
    ["A slippery slope can trouble everyone.", "CC0", "carol", 777]);

  const stemmed = wotd.pickTatoeba({
    data: [{ id: 9, text: "Slipping on ice can hurt someone badly today.", license: "CC BY 2.0 FR", owner: "x", is_unapproved: false }],
  }, "slippery slope");
  eq("pickTatoeba stem-only sentence is rejected", stemmed, null);

  const bare = wotd.pickTatoeba({
    data: [{ text: "The slippery slope leads onward from here today." }],
  }, "slippery slope");
  eq("pickTatoeba missing license/owner/id is rejected", bare, null);

  eq("pickTatoeba empty data is null", wotd.pickTatoeba({ data: [] }, "slope"), null);
  eq("pickTatoeba null json is null", wotd.pickTatoeba(null, "slope"), null);
  eq("pickTatoeba no match is null",
    wotd.pickTatoeba({ data: [{ text: "Cooking dinner tonight smells wonderful indeed.", license: "CC0", owner: "e" }] }, "slippery slope"),
    null);

  /* ── enabled / cachedToday / save ───────────────────────────────── */
  resetStore();
  eq("enabled() defaults on", wotd.enabled(), true);
  settingsObj = { wotdOnline: false };
  eq("enabled() honours wotdOnline:false", wotd.enabled(), false);
  settingsObj = { wotdOnline: true };

  const todayCard = { date: "2026-12-15", word: "slippery slope", definition: "A course of action.", link: "https://en.wiktionary.org/wiki/slippery_slope" };
  VS.store.state.wotd = todayCard;
  eq("cachedToday returns today's card", wotd.cachedToday(NOW), todayCard);
  VS.store.state.wotd = { date: "2026-12-14", word: "old", definition: "old def", link: "https://en.wiktionary.org/wiki/old" };
  eq("cachedToday shows yesterday's lagging card", wotd.cachedToday(NOW) && wotd.cachedToday(NOW).word, "old");
  VS.store.state.wotd = { date: "2026-12-15", word: "noword" };
  eq("cachedToday rejects a card without a definition", wotd.cachedToday(NOW), null);

  resetStore();
  const saved = { date: "2026-12-15", word: "w", definition: "d", pos: "noun", ipa: "", example: "", exampleSource: "", link: "" };
  eq("save() returns the card", wotd.save(saved), saved);
  ok("save() writes state.wotd", VS.store.state.wotd === saved);
  ok("save() calls the store persist method", flushCalls >= 1);

  /* ── load(): feed + freedict, then cache ────────────────────────── */
  resetStore();
  const fakeOk = fakeFetch([
    { match: "en.wiktionary.org", respond: resText(FEED_XML) },
    { match: "freedictionaryapi.com", respond: resJson(FREE_OK) },
  ]);
  const card = await wotd.load({ now: NOW, fetchImpl: fakeOk });
  ok("load() returns a card", !!card);
  eq("load() card word", card && card.word, "slippery slope");
  eq("load() card pos from feed", card && card.pos, "noun");
  eq("load() card definition from feed", card && card.definition,
    "A course of action that seems harmless at first but leads to trouble & regret.");
  eq("load() card ipa from freedict, slashes stripped", card && card.ipa, "ˈslɪpəri sloʊp");
  eq("load() card example from freedict", card && card.example, "This slippery slope is dangerous indeed today.");
  eq("load() card exampleSource dictionary", card && card.exampleSource, "dictionary");
  eq("load() card attribution empty for dictionary source",
    card && [card.exampleLicense, card.exampleOwner, card.exampleId], ["", "", ""]);
  eq("load() card link is the entry anchor", card && card.link, "https://en.wiktionary.org/wiki/slippery_slope#English");
  eq("load() card date", card && card.date, "2026-12-15");
  ok("load() saved the card to state.wotd", VS.store.state.wotd === card);
  ok("load() persisted via flush", flushCalls >= 1);
  eq("load() first fetch is the feed URL", fakeOk.calls[0], wotd.FEED_URL);

  let cacheFetches = 0;
  const card2 = await wotd.load({ now: NOW, fetchImpl: async () => { cacheFetches++; throw new Error("must not fetch"); } });
  eq("load() second call returns the cached card", card2, card);
  eq("load() cache hit makes no network call", cacheFetches, 0);

  /* ── load(): freedict fails -> Tatoeba, attribution survives ────── */
  resetStore();
  const fakeTato = fakeFetch([
    { match: "en.wiktionary.org", respond: resText(FEED_XML) },
    { match: "freedictionaryapi.com", throw: "network down" },
    { match: "api.tatoeba.org", respond: resJson(TATOEBA_OK) },
  ]);
  const cardT = await wotd.load({ now: NOW, fetchImpl: fakeTato });
  ok("load() freedict failure still returns a card", !!cardT);
  eq("load() falls back to the Tatoeba example", cardT && cardT.example, "A slippery slope can trouble everyone.");
  eq("load() exampleSource tatoeba", cardT && cardT.exampleSource, "tatoeba");
  eq("load() Tatoeba card preserves license/owner/id",
    cardT && [cardT.exampleLicense, cardT.exampleOwner, cardT.exampleId],
    ["CC0", "carol", "777"]);
  ok("load() Tatoeba URL keeps the required sort param",
    fakeTato.calls.some((u) => u.indexOf("api.tatoeba.org") > -1 && u.indexOf("sort=relevance") > -1));

  /* ── load(): feed failure, disabled, stale cache ────────────────── */
  resetStore();
  const fakeFeedDown = fakeFetch([
    { match: "en.wiktionary.org", respond: { ok: false, status: 503, text: async () => "" } },
  ]);
  eq("load() feed HTTP failure is null", await wotd.load({ now: NOW, fetchImpl: fakeFeedDown }), null);
  eq("load() feed failure saves nothing", VS.store.state.wotd, undefined);

  resetStore();
  const fakeGarbage = fakeFetch([{ match: "en.wiktionary.org", respond: resText("garbage, not xml") }]);
  eq("load() unparseable feed is null", await wotd.load({ now: NOW, fetchImpl: fakeGarbage }), null);
  eq("load() garbage feed saves nothing", VS.store.state.wotd, undefined);

  resetStore();
  VS.store.state.wotd = { date: "2026-12-14", word: "oldword", definition: "old definition", link: "https://en.wiktionary.org/wiki/oldword" };
  eq("load() feed failure returns yesterday's cached card",
    await wotd.load({ now: NOW, fetchImpl: fakeFeedDown }), VS.store.state.wotd);

  resetStore();
  settingsObj = { wotdOnline: false };
  let disabledFetches = 0;
  eq("load() disabled setting is null",
    await wotd.load({ now: NOW, fetchImpl: async () => { disabledFetches++; throw new Error("must not fetch"); } }), null);
  eq("load() disabled makes no network call", disabledFetches, 0);
  settingsObj = { wotdOnline: true };

  resetStore();
  VS.store.state.wotd = { date: "2026-12-14", word: "oldword", definition: "old definition", pos: "noun", ipa: "", example: "", exampleSource: "", link: "" };
  const fakeStale = fakeFetch([
    { match: "en.wiktionary.org", respond: resText(FEED_XML) },
    { match: "freedictionaryapi.com", respond: resJson(FREE_OK) },
  ]);
  const cardStale = await wotd.load({ now: NOW, fetchImpl: fakeStale });
  eq("load() stale (yesterday) cache refetches", cardStale && cardStale.word, "slippery slope");
  ok("load() stale cache was replaced", VS.store.state.wotd === cardStale);
  ok("load() stale cache hit the network", fakeStale.calls.length >= 1);

  /* ── Store missing entirely: guards never throw ─────────────────── */
  const realStore = VS.store;
  delete VS.store;
  eq("enabled() with no store is true", wotd.enabled(), true);
  eq("cachedToday() with no store is null", wotd.cachedToday(NOW), null);
  let saveThrew = false;
  try { wotd.save({ word: "w", definition: "d" }); } catch (e) { saveThrew = true; }
  eq("save() with no store does not throw", saveThrew, false);
  VS.store = realStore;

  console.log(failed ? "test_wotd FAILED (" + failed + "/" + cases + ")" : "test_wotd OK (" + cases + " cases)");
  process.exit(failed ? 1 : 0);
})().catch((e) => {
  console.log("  FAIL  unexpected throw: " + ((e && e.stack) || e));
  process.exit(1);
});
