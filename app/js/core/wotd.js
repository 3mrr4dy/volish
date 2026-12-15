/* core/wotd.js — the word of the day: one shared English word a day.
   ------------------------------------------------------------------
   Wiktionary publishes a featured word every day (00:00 GMT) in an
   RSS feed; everyone opening VOLISH that UTC day sees the same word.
   The feed item itself is a pointer (its <title> is "Word of the day
   for December 15" and its <link> is a Special:FeedItem page), so the
   word, its part of speech and the real entry link all come from the
   description head: the WOTD-rss-title span inside the entry anchor,
   and the <i> abbreviation right after it. The description is
   XML-escaped HTML (no CDATA): it is unescaped to a plain string,
   then read with string scans only — never injected as markup, and
   never parsed with DOMParser, so this file also runs in the Node
   tests unchanged.

   The card is enriched best-effort from two free services (only the
   English word is ever sent, and only when Settings → Word of the day
   is on, the default): FreeDictionaryAPI for the IPA and an example
   sentence, Tatoeba when the dictionary has none. Whatever the
   enrichment finds or misses, the card fields stay plain strings;
   a Tatoeba example keeps its sentence id, owner and license for
   attribution. The day's card is cached in the store state under
   wotd (meta key) so a second visit the same UTC day needs no
   network at all.

   Why string scans instead of DOMParser? The feed is not trusted
   markup to render — the card is finished as soon as the title span,
   the first definition list item and the entry anchor are read, and
   every field passes through cleanText() on the way out.
   ------------------------------------------------------------------ */
(function () {
  "use strict";

  /* The featured-feed endpoint always answers RSS XML; format params
     are ignored. origin=* is load-bearing: without it the response
     carries no CORS header and the browser blocks the read. */
  const FEED_URL = "https://en.wiktionary.org/w/api.php?action=featuredfeed&feed=wotd&origin=*";
  const FREE_BASE = "https://freedictionaryapi.com/api/v1/entries/en/";
  /* sort is required by Tatoeba (400 without it); same base/params as
     the More examples lookup in views/shared.js, with a smaller limit
     because the card needs only one sentence. */
  const TATOEBA_BASE = "https://api.tatoeba.org/unstable/sentences?lang=eng&sort=relevance&limit=10&q=";
  const ENTRY_BASE = "https://en.wiktionary.org";

  /* ── Dates ─────────────────────────────────────────────────────── */

  const pad2 = (n) => String(n).padStart(2, "0");

  /** "YYYY-MM-DD" in UTC from a Date, an ms timestamp or a date string
      (ISO or RFC822). "" when the input does not parse: callers treat
      an empty key as "no date", never guess one. UTC because the feed
      publishes at 00:00 GMT — one word for everyone, everywhere. */
  function utcKey(input) {
    let d = null;
    if (input instanceof Date) d = input;
    else if (typeof input === "number") d = new Date(input);
    else if (typeof input === "string" && input.trim()) d = new Date(input);
    if (!d || isNaN(d.getTime())) return "";
    return d.getUTCFullYear() + "-" + pad2(d.getUTCMonth() + 1) + "-" + pad2(d.getUTCDate());
  }

  /* ── Plain text ────────────────────────────────────────────────── */

  const NAMED = { amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " " };

  /* One pass, so "&amp;lt;" decodes to "&lt;" and never double-decodes
     into "<". Unknown entities are left as written text. */
  function decodeEntities(text) {
    return String(text || "").replace(/&(#(?:x|X)[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (m, body) => {
      if (body.charAt(0) === "#") {
        const hex = body.charAt(1) === "x" || body.charAt(1) === "X";
        const code = parseInt(body.slice(hex ? 2 : 1), hex ? 16 : 10);
        if (!isFinite(code) || code < 0 || code > 0x10FFFF) return m;
        try { return String.fromCodePoint(code); } catch (e) { return ""; }
      }
      const named = NAMED[body.toLowerCase()];
      return named === undefined ? m : named;
    });
  }

  /** Markup to plain text: script/style blocks and comments go whole,
      every other tag is stripped, entities decode AFTER stripping (so
      escaped tags in the source become text, never live markup), and
      whitespace collapses. The result is safe to show as text. */
  function cleanText(html) {
    let s = String(html == null ? "" : html);
    s = s.replace(/<!--[\s\S]*?-->/g, " ");
    s = s.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, " ");
    s = s.replace(/<br\b[^>]*>/gi, " ");
    s = s.replace(/<[^>]*>/g, "");
    return decodeEntities(s).replace(/\s+/g, " ").trim();
  }

  const wordCount = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;

  /* ── Part of speech ────────────────────────────────────────────── */

  const POS = {
    n: "noun", v: "verb", adj: "adjective", adv: "adverb", prep: "preposition",
    pron: "pronoun", conj: "conjunction", intj: "interjection", num: "numeral", phr: "phrase",
  };

  /** Abbreviation → full name ("n." → "noun"). Anything else is kept
      as cleaned lower-case text ("noun" stays "noun", "proper noun"
      stays "proper noun"); "" stays "". */
  function posName(raw) {
    const t = cleanText(raw == null ? "" : String(raw)).toLowerCase().replace(/\.+$/, "").trim();
    return t ? (POS[t] || t) : "";
  }

  /* ── Feed parsing (pure string scans; no DOMParser) ────────────── */

  const unwrapCdata = (s) => String(s || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");

  function innerOf(block, tag) {
    const m = String(block || "").match(new RegExp("<" + tag + "\\b[^>]*>([\\s\\S]*?)</" + tag + "\\s*>", "i"));
    return m ? m[1] : "";
  }

  /* The span carrying the marker as its id (live feed) or a class that
     contains it (defensive): <span id="WOTD-rss-title">word</span>. */
  function markerSpan(html, marker) {
    const re = new RegExp("<span\\b[^>]*\\b(?:id|class)\\s*=\\s*([\"'])[^\"']*" + marker + "[^\"']*\\1[^>]*>([\\s\\S]*?)</span\\s*>", "i");
    return re.exec(String(html || ""));
  }

  /* The word span sits inside the entry anchor:
     <b><a href="/wiki/slippery_slope#English"><span ...>word</span></a></b>
     so the entry link is the LAST anchor opened before the span.
     Without a span, the first anchor in the description is the head
     anchor. Relative hrefs are made absolute against the entry host;
     anything else is rejected here and left to the item-link fallback. */
  function entryHref(desc, spanMatch) {
    const head = spanMatch ? desc.slice(0, spanMatch.index) : desc;
    const re = /<a\b[^>]*\bhref\s*=\s*(["'])([^"']*)\1[^>]*>/gi;
    let m, href = "";
    while ((m = re.exec(head))) {
      href = m[2];
      if (!spanMatch) break;
    }
    const h = decodeEntities(href).trim();
    if (!h) return "";
    if (h.indexOf(ENTRY_BASE + "/") === 0) return h;
    if (h.indexOf("//en.wiktionary.org/") === 0) return "https:" + h;
    if (h.charAt(0) === "/") return ENTRY_BASE + h;   // fragment kept as published
    return "";
  }

  /* Fallback only: the item <link> is a Special:FeedItem page, not the
     entry — accepted (sanitized to this wiki's host) only when the
     description head carries no usable entry anchor at all. */
  function itemLink(block) {
    const h = decodeEntities(unwrapCdata(innerOf(block, "link"))).trim();
    return h.indexOf(ENTRY_BASE + "/") === 0 ? h : "";
  }

  /* The word when there is no title span: <title> cleaned, with the
     "Word of the day for …" furniture stripped from either end. The
     live title ("Word of the day for December 15") strips to "" —
     correctly, since it never contained the word. */
  function wordFromTitle(titleRaw) {
    let w = cleanText(unwrapCdata(titleRaw));
    w = w.replace(/\s*[:\u2014\u2013-]\s*Word of the day for\b.*$/i, "").trim();
    w = w.replace(/^\s*Word of the day for\b.*$/i, "").trim();
    w = w.replace(/^Word of the day(?:\s+for\b[^:\u2014\u2013-]*)?\s*[:\u2014\u2013-]\s*/i, "").trim();
    return w.replace(/[\s\u2014\u2013:-]+$/, "").trim();
  }

  /* First <li> inside the WOTD-rss-description block only — the rest
     of that div is polluted some days (holiday notes after the list),
     and a nested sub-list under the first sense is not the sense.
     The matching close is found by counting nested <li> opens. */
  function firstDefinition(desc) {
    const di = desc.search(/\b(?:id|class)\s*=\s*["'][^"']*WOTD-rss-description/i);
    const scope = di >= 0 ? desc.slice(di) : desc;
    const open = /<li\b[^>]*>/i.exec(scope);
    if (!open) return "";
    const start = open.index + open[0].length;
    const re = /<\/?li\b[^>]*>/gi;
    re.lastIndex = start;
    let depth = 1, m, end = -1;
    while ((m = re.exec(scope))) {
      if (m[0].charAt(1) === "/") { depth--; if (!depth) { end = m.index; break; } }
      else depth++;
    }
    let body = end >= 0 ? scope.slice(start, end) : scope.slice(start);
    let prev;
    do { prev = body; body = body.replace(/<(ol|ul)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, " "); } while (body !== prev);
    return cleanText(body);
  }

  function parseItem(block) {
    let desc = unwrapCdata(innerOf(block, "description"));
    /* Live shape: the whole description is XML-escaped HTML. Unescape
       it into the HTML string the scans below expect; a description
       that already carries real tags is used as-is. */
    if (!/<[a-zA-Z!/]/.test(desc) && /&lt;/i.test(desc)) desc = decodeEntities(desc);

    const span = markerSpan(desc, "WOTD-rss-title");
    const word = span ? cleanText(span[2]) : wordFromTitle(innerOf(block, "title"));

    /* POS: the <i> abbreviation immediately after the title span's
       </a></b> — searched in a short head window so an italic example
       deeper in the text can never be mistaken for it. */
    let pos = "";
    const head = span ? desc.slice(span.index + span[0].length, span.index + span[0].length + 240) : desc.slice(0, 240);
    const im = /<i\b[^>]*>([\s\S]*?)<\/i\s*>/i.exec(head);
    if (im && cleanText(head.slice(0, im.index)).length <= 40) pos = posName(im[1]);

    const link = entryHref(desc, span) || itemLink(block);
    const definition = firstDefinition(desc);
    const pubRaw = cleanText(unwrapCdata(innerOf(block, "pubDate")));
    const date = utcKey(pubRaw);
    if (!word || !definition || !link || !date) return null;
    const ms = Date.parse(pubRaw);
    return {
      ms: isNaN(ms) ? 0 : ms,
      card: { word, pos, definition, link, date },
    };
  }

  /** Latest valid item by pubDate overall (the feed is oldest-first,
      ten items) → { word, pos, definition, link, date }, or null when
      no item has a word, a definition, a link and a date. */
  function parseFeed(xml, nowMs) {
    if (typeof xml !== "string" || !xml.trim()) return null;
    const blocks = xml.match(/<item\b[^>]*>[\s\S]*?<\/item\s*>/gi) || [];
    const bound = typeof nowMs === "number" && isFinite(nowMs) ? nowMs : null;
    let best = null;
    blocks.forEach((b) => {
      const got = parseItem(b);
      if (got && (bound === null || got.ms <= bound) && (!best || got.ms >= best.ms)) best = got;
    });
    return best ? best.card : null;
  }

  /* ── Dictionary enrichment pickers ─────────────────────────────── */

  /** FreeDictionaryAPI { entries: [...] } → { ipa, example, definition,
      pos }. An unknown word is HTTP 200 with entries: [] — that is a
      miss like any other, never an error. The entry whose
      partOfSpeech matches the feed's POS wins (else the first);
      duplicate pronunciations collapse to the first IPA; examples
      are scanned across ALL senses of the chosen entry for the first
      one of 3–20 words. */
  function pickFreeDict(json, pos) {
    const empty = { ipa: "", example: "", definition: "", pos: "" };
    if (!json || !Array.isArray(json.entries) || !json.entries.length) return empty;
    const want = posName(pos || "");
    const matched = want
      ? (json.entries.find((e) => e && posName(e.partOfSpeech || "") === want) || null)
      : null;
    const entry = matched || json.entries[0];
    const useSenses = !want || !!matched;
    if (!entry || typeof entry !== "object") return empty;

    let ipa = "";
    const seenPron = {};
    const prons = Array.isArray(entry.pronunciations) ? entry.pronunciations : [];
    for (const p of prons) {
      if (!p || !String(p.text || "").trim()) continue;
      const key = String(p.type || "").toLowerCase() + "|" + String(p.text).trim();
      if (seenPron[key]) continue;   // the API repeats the same IPA twice
      seenPron[key] = true;
      if (!ipa && String(p.type || "").toLowerCase() === "ipa") {
        ipa = String(p.text).trim().replace(/^\/+/, "").replace(/\/+$/, "").trim();
      }
    }

    let definition = "", example = "";
    const senses = Array.isArray(entry.senses) ? entry.senses : [];
    for (const s of senses) {
      if (!s) continue;
      if (useSenses && !definition && s.definition) definition = cleanText(s.definition);
      if (useSenses && !example && Array.isArray(s.examples)) {
        for (const ex of s.examples) {
          const c = cleanText(ex);
          const n = wordCount(c);
          if (c && n >= 3 && n <= 20) { example = c; break; }
        }
      }
      if (definition && example) break;
    }
    return { ipa, example, definition, pos: posName(entry.partOfSpeech || "") };
  }

  /** Tatoeba { data: [...] } → { text, license, owner, id } or null.
      Approved sentences only, 4–18 words, mentioning the word (or its
      first token). CC0 first, then shortest. Attribution rides along:
      a learner-facing card must be able to credit the sentence. */
  function pickTatoeba(json, word) {
    if (!json || !Array.isArray(json.data)) return null;
    const w = String(word || "").trim().toLowerCase();
    const first = (w.split(/\s+/).filter(Boolean)[0] || "");
    const cands = [];
    json.data.forEach((row, idx) => {
      if (!row || row.is_unapproved) return;
      const text = cleanText(row.text);
      if (!text) return;
      const n = wordCount(text);
      if (n < 4 || n > 18) return;
      const low = text.toLowerCase();
      const hit = (w && low.indexOf(w) >= 0) || (first && low.indexOf(first) >= 0);
      if (!hit) return;
      const lic = cleanText(row.license);
      const owner = cleanText(row.owner);
      if (!lic || !owner) return;
      cands.push({
        idx, n,
        cc0: lic.toLowerCase().indexOf("cc0") === 0,
        out: {
          text,
          license: lic,
          owner,
          id: row.id == null ? "" : row.id,
        },
      });
    });
    if (!cands.length) return null;
    cands.sort((a, b) => (a.cc0 === b.cc0 ? (a.n - b.n || a.idx - b.idx) : a.cc0 ? -1 : 1));
    return cands[0].out;
  }

  /* ── Store state ───────────────────────────────────────────────── */

  function storeOf() {
    try { return (typeof VS !== "undefined" && VS.store) || null; } catch (e) { return null; }
  }

  /* The store's public state (a getter on VS.store, mirroring
     settings()/flush(), loaded before this file in build order). */
  function stateOf() {
    const s = storeOf();
    return s && s.state && typeof s.state === "object" ? s.state : null;
  }

  /* Persist through the store's public flush() — the promise that the
     database now looks like the state. In memory mode flush simply
     resolves: a card that cannot be stored still shows for this visit. */
  function persist() {
    const s = storeOf();
    if (!s || typeof s.flush !== "function") return;
    try { s.flush(); } catch (e) { /* memory mode / blocked database: showing beats storing */ }
  }

  /** Settings → Word of the day. On unless turned off; a missing store
      (early boot, tests) counts as on. */
  function enabled() {
    const s = storeOf();
    if (!s || typeof s.settings !== "function") return true;
    try {
      const set = s.settings();
      return !set || set.wotdOnline !== false;
    } catch (e) { return true; }
  }

  /** Today's cached card, or null: the stored card must carry a word
      and a definition and be dated today (UTC). A card cached under
      yesterday's date — including a lagging feed item accepted under
      its own date — is stale by this test and refetched. */
  function validCard(c) {
    if (!c || typeof c !== "object" || Array.isArray(c)) return false;
    const s = storeOf();
    if (s && typeof s._validWotdCard === "function") return s._validWotdCard(c);
    return !!c && typeof c === "object" && !Array.isArray(c) &&
      typeof c.word === "string" && !!c.word &&
      typeof c.definition === "string" && !!c.definition &&
      typeof c.link === "string" && !!c.link &&
      typeof c.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(c.date);
  }

  function freshToday(now) {
    const st = stateOf();
    if (!st) return null;
    const c = st.wotd;
    if (!c || !validCard(c)) return null;
    return c.date === utcKey(now === undefined ? new Date() : now) ? c : null;
  }

  /** The card to show now, cached or null: today's fresh card, or the
      newest cached one dated today or earlier (a lagging feed's item
      cached under its own date still shows instead of a loading loop).
      A future-dated card is never shown. */
  function cachedToday(now) {
    const st = stateOf();
    if (!st) return null;
    const c = st.wotd;
    if (!c || !validCard(c)) return null;
    return c.date <= utcKey(now === undefined ? new Date() : now) ? c : null;
  }

  /** Keep the card in the store state and persist it. Returns the
      card either way; with no store it is simply kept in hand. */
  function save(card) {
    const st = stateOf();
    if (st && card) st.wotd = card;
    persist();
    return card;
  }

  /* ── Loading ───────────────────────────────────────────────────── */

  /* One timed fetch. The AbortController is best-effort: a fetch that
     ignores the signal (a slow server past the abort, a test double)
     still resolves or rejects on its own and the timer is cleared. */
  async function withTimeout(fetchImpl, url, ms) {
    let ctrl = null, timer = null;
    const opts = {};
    if (typeof AbortController !== "undefined") {
      ctrl = new AbortController();
      opts.signal = ctrl.signal;
    }
    /* The global fetch must run with its window as this-value (illegal
       invocation otherwise); test doubles ignore it. The race is the
       guarantee: an abort a fetch ignores still settles at the deadline. */
    const owner = typeof window !== "undefined" ? window : null;
    const attempt = Promise.resolve().then(() => fetchImpl.call(owner, url, opts));
    const deadline = new Promise((_, reject) => {
      timer = setTimeout(() => {
        if (ctrl) { try { ctrl.abort(); } catch (e) { /* already settled */ } }
        reject(new Error("timeout"));
      }, ms);
    });
    try {
      return await Promise.race([attempt, deadline]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function fetchJson(fetchImpl, url, ms) {
    const res = await withTimeout(fetchImpl, url, ms);
    if (!res || res.ok === false) throw new Error("HTTP " + (res ? res.status : "no response"));
    return res.json();
  }

  /**
   * Today's card → { date, word, pos, definition, ipa, example,
   * exampleSource, exampleId, exampleOwner, exampleLicense, link },
   * or null. Never throws: disabled hides the card outright, a cached
   * card is returned without network, and any feed failure is null
   * (nothing saved) while enrichment failures only leave fields "".
   * opts: { now, fetchImpl } — both optional; fetchImpl defaults to
   * the global fetch. The parsed feed item is taken as published
   * (a lagging newest item is cached under its own date).
   */
  async function load(opts) {
    try {
      const o = opts || {};
      const now = o.now === undefined ? new Date() : o.now;
      if (!enabled()) return null;
      const hit = freshToday(now);
      if (hit) return hit;
      const fetchImpl = typeof o.fetchImpl === "function" ? o.fetchImpl
        : (typeof fetch === "function" ? fetch : null);
      if (!fetchImpl) return cachedToday(now);

      let xml;
      try {
        const res = await withTimeout(fetchImpl, FEED_URL, 8000);
        if (!res || res.ok === false) return cachedToday(now);
        xml = await res.text();
      } catch (e) { return cachedToday(now); }
      const nowMs = now instanceof Date ? now.getTime() : (typeof now === "number" ? now : Date.parse(now));
      const parsed = parseFeed(xml, nowMs);
      if (!parsed) return cachedToday(now);

      let free = { ipa: "", example: "", definition: "", pos: "" };
      try {
        free = pickFreeDict(await fetchJson(fetchImpl, FREE_BASE + encodeURIComponent(parsed.word), 6000), parsed.pos);
      } catch (e) { /* best-effort enrichment */ }

      let example = free.example || "";
      let exampleSource = example ? "dictionary" : "";
      let tatoeba = null;
      if (!example) {
        try {
          tatoeba = pickTatoeba(await fetchJson(fetchImpl, TATOEBA_BASE + encodeURIComponent(parsed.word), 8000), parsed.word);
          if (tatoeba && tatoeba.text) {
            example = tatoeba.text;
            exampleSource = "tatoeba";
          } else {
            tatoeba = null;
          }
        } catch (e) { /* best-effort enrichment */ }
      }

      const card = {
        date: parsed.date,
        word: parsed.word,
        pos: parsed.pos || free.pos || "",
        definition: parsed.definition || free.definition || "",
        ipa: free.ipa || "",
        example: example || "",
        exampleSource,
        exampleId: tatoeba ? String(tatoeba.id) : "",
        exampleOwner: tatoeba ? tatoeba.owner : "",
        exampleLicense: tatoeba ? tatoeba.license : "",
        link: parsed.link || "",
      };
      save(card);
      return card;
    } catch (e) {
      return null;
    }
  }

  VS.wotd = {
    FEED_URL,
    utcKey,
    cleanText,
    posName,
    parseFeed,
    pickFreeDict,
    pickTatoeba,
    enabled,
    cachedToday,
    save,
    load,
  };
})();
