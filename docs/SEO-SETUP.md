# Search Console, Bing and IndexNow — setup runbook

**Status:** deployed on 2026-11-28; verified 2026-12-10 in GSC under domain property `sc-domain:nagdista.com` (covers `volish.nagdista.com`); Bing property `nagdista.com` verified 2026-12-10; `volish.nagdista.com/sitemap.xml` status **Success** (verified live 2026-12-14: 14 URLs discovered, last crawl 2026-12-12; all 14 URLs also submitted via Bing URL Submission 2026-12-14).
**Canonical domain:** https://volish.nagdista.com/
**Sitemap:** https://volish.nagdista.com/sitemap.xml
**IndexNow key:** `76c5101da7d1c6ad4a579e18a35016d9`
**Key file:** https://volish.nagdista.com/76c5101da7d1c6ad4a579e18a35016d9.txt

Everything below is free. None of it adds a script to the app, so the
"no account, no tracking" promise stays intact.

## How this file is organized

| File | Sections |
| --- | --- |
| [seo-setup/google-search-console.md](seo-setup/google-search-console.md) | 0. Before you start, 1. Google Search Console |
| [seo-setup/bing-and-troubleshooting.md](seo-setup/bing-and-troubleshooting.md) | 2. Bing Webmaster Tools (with IndexNow), 3. First-month schedule, 4. If a page is not indexed |
| [seo-setup/monthly-review.md](seo-setup/monthly-review.md) | 5. Monthly review (with the AI visibility log and the Waiting On drafts) |

## 6. Guardrails

- **No analytics script.** GSC and Bing give query data without touching the
  learner. If you ever add analytics, it must be opt-in, self-hosted, and
  disclosed; otherwise the privacy promise is false.
- **No paid links, link exchanges, or mass guest posts.**
- **No fake reviews, ratings, user counts, or testimonials.**
- **No keyword stuffing.** The pages are written for people first.
- **Do not change the app UI as part of SEO work.** The English interface is a
  deliberate learning feature.
- **Keep the date honest.** `dateModified` and the visible date must match a
  real content change.

---

## 7. Change log

| Date | Change | By |
|---|---|---|
| 2026-11-28 | Runbook created; technical SEO and 8 pages built; IndexNow key added | Nagdista |
| 2026-11-28 | Deployed commit `0187daa` to GitHub Pages; all 10 URLs verified `200` | Nagdista |
| 2026-11-28 | IndexNow submission accepted: `api.indexnow.org` returned `202`, Bing returned `200` | Nagdista |
| 2026-12-01 | Deployed commit `25f9793`; 14 URLs verified `200`; two offline-app guides added; IndexNow accepted (`api.indexnow.org` 200, Bing 200) | Nagdista |
| 2026-12-01 | GitHub Pages was interrupted when the repository was made private; repository returned to public, Pages re-enabled and the custom domain re-saved. Site restored and verified `200` | Nagdista |
| 2026-12-09 | Rebrand: display name VocabStudy → VOLISH; domain unchanged; slug `vocabstudy-vs-anki` → `volish-vs-anki` with redirect stubs at the old paths | Nagdista |
| 2026-12-10 | D-016 domain migration `vocabstudy.nagdista.com` → `volish.nagdista.com`; sitemap `https://volish.nagdista.com/sitemap.xml` submitted in GSC 2026-12-10, status Success, 14 pages discovered; homepage Request Indexing submitted 2026-12-10 | Nagdista |
| 2026-12-11 | Daily automation: per-page `modified` dates pinned in schema, sitemap `lastmod` and guide footers (hubs 2026-12-10, offline pair 2026-12-01, rest 2026-11-30; no mtime drift); canonical "workspace" entity wording unified (schema, noscript, llms-full, manifest, GitHub description); TikTok `sameAs` added to SoftwareApplication; `vocabstudy-vs-anki.html` stubs emitted; offline-guide EN title shortened; old-host per-path redirect stubs shipped from `vocabstudy-redirect` repo. Brand site still absent from search snapshots — indexing pending, monitored daily | OpenCode daily automation |
| 2026-12-12 | Daily automation: Google `site:` indexing confirmed in browser SERP (homepage, about, guides indexed); brand query not yet ranking ("POLISH English app" suggestion remains); Bing brand query absent and `site:` check challenge-blocked; websearch tool shows the memorize guide at #1 for "VOLISH English app". **No code changes shipped** — monitoring only; no IndexNow (no live content change) | OpenCode daily automation |
| 2026-12-12 | Manual same-day run (founder-requested): generic-intent evidence pass — brand query ranks volish.nagdista.com #1-4 (websearch), generic "best app to learn English for Arabic speakers" absent (complete-course competitors win); conditional recommendation (who VOLISH fits / does not fit, EN+AR) added to website/llms.txt and to the best-vocabulary-apps answer boxes (EN+AR), visible dates and `modified` bumped to 2026-12-12 to match the real edit; homepage title change deferred (protects brand #1). Build + seo_check green before deploy | OpenCode daily automation (manual run) |
| 2026-12-12 | Founder corrections (manual run 2, second commit): about.html content revised from vocabulary-only framing to full learning workspace (Articles reading room + VoTube channels in hero/steps/features/privacy/FAQ/final CTA, FAQ schema mirrored, visible date + sitemap bumped), public byline corrected to Mahmoud Elnagdy (@nagdista) across homepage/about/guide templates and guide bylines (historical changelog rows untouched); hubs/features guide body revisions queued as next paired batches. Build + seo_check green before deploy | OpenCode daily automation (manual run) |
| 2026-12-13 | Daily automation run: brand websearch #1-4 (stale index snippets still show old title/byline), Arabic brand query present only #10, generic best-app query absent top-10 (n=1 websearch each); Brave paired-offline → GSC/SERP browser checks blocked, logged Waiting On, run continued. Features guides EN+AR revised to workspace framing: new Articles + VoTube sections, layers/capture rows, limits + two-place Arabic-meaning wording, PAGES title/desc + dates synced to 2026-12-13; offline/404 bylines corrected; marketing drafts A-C + probe log recorded in §5 Waiting On (not submitted). Local check.py gate blocked by founder WIP deleting tools/tests (excluded from commit); seo_check green | OpenCode daily automation |
| 2026-12-14 | Daily automation run: GSC via Brave (logged in) — sitemap read Dec 14, 14 discovered, Success; indexed only 6 URLs (/, about, EN memorize/features/offline, llms.txt) and 0 Arabic pages; performance 0 clicks / 16 impressions / avg position 3.6, sole query "volish" (5 impressions); URL Inspection → Request indexing submitted for /ar/ (unknown to Google) and /en/ (discovered-not-indexed), both accepted to priority crawl queue. Brave SERP "ڤوليش تطبيق": VOLISH absent first screen (phonetic neighbours). Hubs EN+AR revised to workspace framing (Articles/VoTube in dek/short-answer/#more/limits/FAQ, two-place Arabic meaning, PAGES title/desc/dates synced 2026-12-14); features.md optional-services + starter-words lines aligned; CONTENT.md maker credit aligned to Mahmoud Elnagdy (@nagdista). Marketing drafts A-C still Waiting On founder approval; AI-assistant probes still blocked (no direct surface) | OpenCode daily automation |
| 2026-12-12 | Founder corrections applied same day (second manual-run commit): Arabic brand spelling فوليش → ڤوليش across site/app schema/build (check.py needle synced); name origin Vo(cabulary)+Eng(lish) documented; workspace scope corrected beyond flashcards — Articles (reading room, tap-to-lookup) and VoTube (follow your own YouTube channels) added to llms.txt, facts.md, features.md; Arabic-meaning display wording aligned to its two sanctioned places; homepage title/meta/schema aligned to free app to learn English for Arabic speakers (VOLISH first). Build + seo_check green before deploy | OpenCode daily automation (manual run) |
| 2026-12-14 | Founder-requested visibility audit + fix batch (commit `40d3696`, deployed + live-verified, IndexNow `api.indexnow.org` 200 / Bing 200): live SERP audit (Google EG `hl=en`, n=1/query) — bare `VOLISH`, `ڤوليش`/`فوليش` and generic EN+AR queries absent p.1, `VOLISH English app` #6, `site:` only 4 pages, AI Overview misreads VOLISH (Wolfish/vape); Brave `site:` not in index (GitHub repo outranks site). GSC inspection of all 14 URLs: 6 indexed, 8 not (all `/ar/` + `/en/best-vocabulary-apps/` + `/en/volish-vs-anki/`) → Request indexing submitted for all 8, accepted to priority crawl queue. Bing sitemap re-verified Success (header above corrected) + all 14 URLs submitted (quota 86 left); Brave submit-url Success for `/`, `/about.html`, `/en/`, `/ar/`. Shipped: static crawlable homepage summary in `<main>` outside `<noscript>` (JS replaces it via existing render wipe), honest per-page `datePublished ≤ dateModified` (2026-11-28/11-30, git-derived), `llms.txt` two-place Arabic rule + R4 gate coverage, `seo_check` gates (noindex-on-indexable, date order, homepage links, FAQ schema↔visible incl. about.html) with negative-tested failures. Screenshots.py timed out (no output) — no-JS-only surface, not claimed as checked. Off-site drafts A–C unchanged, still Waiting On founder | OpenCode manual audit run (founder-requested) |

Add a row whenever verification, sitemap submission, or a significant content
change happens.
