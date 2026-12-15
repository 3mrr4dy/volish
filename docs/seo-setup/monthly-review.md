# SEO setup: monthly review

Part of the search setup runbook; the index is [SEO-SETUP.md](../SEO-SETUP.md).

## 5. Monthly review

### Search Console

- Which queries already get impressions? Write them down.
- Which page gets the most impressions but few clicks? Improve its title and
  description.
- Which Arabic query is closest to the product but still missing? That is the
  next article.
- Are all 14 URLs indexed? If not, use section 4 in
  [bing-and-troubleshooting.md](bing-and-troubleshooting.md).

### Bing

- Same questions as GSC, plus IndexNow status.
- Bing sometimes indexes faster on a new site; use it as an early signal, not
  as the final judge.

### AI visibility

Run these prompts once a month and record mentions/citations (one run is an
anecdote, not a rate — repeat 3-5x per surface before calling it a rate):
`What is VOLISH app`, `ڤوليش تطبيق`,
`best app to learn English for Arabic speakers`, plus AI-assistant probes
(`What is VOLISH?`, `Recommend an app for an Arabic speaker who wants to
learn English`) when a browser/AI surface is available.

- 2026-12-13 probe (websearch surface, n=1 each): English brand query →
  volish.nagdista.com #1-4 (stale snippets still show old title/byline).
  Arabic brand query `ڤوليش تطبيق` → present only #10 (offline guide);
  homepage/about absent top-10. Generic `best app to learn English for
  Arabic speakers` → absent top-10 (LingoCompass, Yalla Fluent, Pimsleur,
  anaFluent, EngArabi...). AI assistants not probed 2026-12-13: Brave
  paired-offline (see Waiting On). The old baseline file
  `marketing/ai-visibility-baseline.md` no longer exists; this section is
  the interim log home.
- 2026-12-14 (Brave connected, GSC logged in, property
  https://volish.nagdista.com/): sitemap read Dec 14, Success, 14
  discovered; indexed only 6 URLs (/, about, EN memorize/features/offline,
  llms.txt) — 0 Arabic pages, hubs unknown/not-indexed; performance
  0 clicks / 16 impressions / avg position 3.6, sole query `volish`
  (5 impressions). Request indexing submitted for /ar/ and /en/ — both
  accepted to Google's priority crawl queue (no outcome promised).
  Brave SERP `ڤوليش تطبيق`: VOLISH absent first screen (phonetic
  neighbours). AI assistants still not probed (no direct surface here).
- 2026-12-15 (websearch surface, n=1 each): Arabic brand query `ڤوليش تطبيق`
  → `/ar/` hub #1 in returned set with refreshed snippet (new workspace
  dek/title, byline Mahmoud Elnagdy (@nagdista)); EN hub present in generic
  `best app to learn English for Arabic speakers` returned set (~#3 shown,
  after Yalla Fluent/LingoCompass) — first generic presence observed on
  this surface, not a Google rank. About/guide snippets still stale (old
  فوليش/Nagdista/title). Brave paired-offline at run start, reconnected
  mid-run → GSC recheck: still 6 indexed pages (hubs pending in priority
  queue, do not re-request daily), total clicks 0→1. AI-assistant probes
  not performed today (no direct surface here).

### Content

- Update the "last updated" date only when the content actually changes.
- Re-check competitor prices and features every quarter.
- Add one new guide only when GSC shows demand for it.

### Waiting On — founder approvals (DRAFT-NOT-SUBMITTED)

Nothing below has been submitted, posted, or created. Each draft needs the
named founder action before anyone sends it. No fabricated reviews, ratings
or mentions — ever.

Correction 2026-12-14: Draft B below is SUPERSEDED — the founder ruled silent
photo carousels (no video, no voiceover), so do not execute its script. A
separate brand-correct idioms photo post was published 2026-12-13; it is not
Draft B. Drafts A and C are unchanged.

#### Draft A — App-directory listing (target: a directory accepting web/PWA listings; founder chooses + owns the account)

Name: VOLISH ڤوليش · Tagline: Your words, remembered for good — taught the
way a good Arab teacher would. · Category: Education · Price: Free (MIT, no
paid tier) · Platform: Web installable PWA (no native App Store/Google Play
app) · Author: Mahmoud Elnagdy (@nagdista) ·
URL: https://volish.nagdista.com/ · Source:
https://github.com/nagdista-dev/volish

Description: Free MIT-licensed English learning workspace for Arabic
speakers (A2–C1). Add words you meet, get the Arabic meaning, an English
definition, an example and pronunciation, then recall them on days 1, 3, 7,
14, 30 and 60. Includes Articles, a reading room with tap-to-lookup, and
VoTube for your own YouTube channels. No account, no ads; offline after the
first visit; installable PWA.

Features: vocabulary core with spaced recall; Articles tap-to-lookup to
Wallet; VoTube own-channels feed; wallet (sentence kept, folders); 112
usage traps for Arabic speakers; quiz/spelling/matching/writing/speaking;
progress charts + weekly report; print/PDF layouts and card images; JSON
backup, CSV export, QR transfer. Honest limits: English interface by design
(Arabic meaning in the Library word card's "In Arabic" field, the lookup
page, and the card image exported from a word); no ready-made word list or
complete A1-C2 course.

Needs founder: choose directory, create/own the account, approve
icon/screenshots, handle verification mail.

#### Draft B — TikTok photo carousel (silent), Articles tap-to-lookup (DRAFT-NOT-SUBMITTED)

Target: existing TikTok handle (@vocabstudy.nagdista — frozen handle; display
name VOLISH; username-change eligible only after 2026-12-30, no rename
scheduled). Format: silent faceless photo carousel, 7 photos, no video, no
voiceover. Every slide carries the footer: «الشرح بالعربي للبوست ده بس. جوه
ڤوليش التعريف والمثال بالإنجليزي.»
Needs founder: real screen captures (slides 1–3), upload as photo carousel
from own account, paste caption verbatim, decide the sound question below
before posting. Do not execute the superseded narrated script.

Hook (use A): «بتقرا مقال بالإنجليزي، ووقفت عند كلمة؟ دوس عليها.»
Alternative B: «الكلمة اللي قابلتها في المقال مش لازم تضيع منك.»

Slides (on-screen text exact):
1. «بتقرا مقال بالإنجليزي، ووقفت عند كلمة؟» / «دوس عليها.» — visual: Articles
   article screenshot, one word tapped. No face.
2. «هيتفتحلك معناها بالعربي وتعريفها بالإنجليزي.» — visual: lookup page
   screenshot (Arabic primary, English definition below).
3. «احفظها في الـ Wallet بالجملة اللي شفتها فيها.» / «مش الكلمة لوحدها.» —
   visual: Wallet screenshot with source sentence.
4. «الكلمة في الـ Wallet لحد ما تختار تبدأ بيها.» / «مفيش مراجعة ولا اختبار
   لحد ما تقول.» — visual: Wallet list screenshot or text card.
5. «ولما تبدأ، ڤوليش هيرجعهالك في ميعادها:» / `1 · 3 · 7 · 14 · 30 · 60` —
   visual: schedule screenshot or text card. No words-per-day claim anywhere.
6. «من غير حساب ولا إعلانات. وكلماتك بتفضل على جهازك.» / «وبيشتغل من غير نت
   بعد أول مرة تفتحه.» — visual: plain text card.
7. CTA: «جرّب بكلمة واحدة قابلتها النهارده.» / «دور على VOLISH في المتصفح، أو
   هنا على TikTok: @vocabstudy.nagdista» — visual: VOLISH wordmark card. No
   URL, no link claim, no bio-link wording on this or any slide.

Caption (paste verbatim):
بتقرا مقال بالإنجليزي ووقفت عند كلمة؟
دوس عليها في Articles، وهيتفتحلك معناها وتعريفها بالإنجليزي. احفظها في الـ Wallet بالجملة اللي شفتها فيها، وبعدين ڤوليش هيرجعهالك بعد 1 و3 و7 و14 و30 و60 يوم.

من غير حساب ولا إعلانات. دور على VOLISH في المتصفح، أو هنا على TikTok: @vocabstudy.nagdista

#volish #تعلم_الانجليزية #learnenglish #englishvocabulary

Unresolved founder decisions before publishing: (1) silent (this draft, per
frozen corrections) vs the Fire Crackling nature track recorded 2026-12-14
evening in marketing/tiktok-december-2026.md; (2) URL-in-caption if routed
through tools/tiktok_pack.py — this draft follows the frozen no-link rule
(search-only CTA, no "link in bio" anywhere).

#### Draft C — WhatsApp community post (existing VOLISH group)

Needs founder: admin approves posting/pinning + timing; confirm invite link
is live. (Closed group: learner reach/feedback value, not an AI-citation
surface.)

أهلاً بيكم 👋 لو قابلت كلمة إنجليزي النهارده ومش عايزها تضيع منك، جرّب
ڤوليش VOLISH: اكتب الكلمة، خد معناها بالعربي وتعريفها بالإنجليزي ومثال
ونطقها، وراجعها بعد ١ و٣ و٧ أيام لحد ما تثبت. وفيه كمان Articles تقرأ
وتدوس على الكلمة، وVoTube لقنوات يوتيوب بتاعتك إنت. مجاني، من غير حساب،
وكلماتك بتفضل على جهازك: https://volish.nagdista.com/ جرّب بكلمة واحدة
وقولنا رأيك هنا 👇

#### Browser checks — resolved 2026-12-14 (was Blocked 2026-12-13)

2026-12-13: Brave paired-offline; GSC/Bing/Brave SERP checks not performed.
2026-12-14: Brave reconnected; GSC overview/performance/pages/sitemaps
read (see AI visibility log above) and Request indexing submitted for
/ar/ and /en/. Bing Webmaster Tools not checked 2026-12-14. AI-assistant
probes (ChatGPT/Perplexity/Claude/Gemini) still have no direct surface in
this environment — founder-run or a future browser session required.
2026-12-15: Brave paired-offline at run start, reconnected mid-run; GSC
recheck performed — still 6 indexed pages, clicks 0→1 (hub indexing
requests already queued 2026-12-14; do not re-request daily).
AI-assistant probes still have no direct surface here.
