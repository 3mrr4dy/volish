# SEO strategy: technical checklist and AI visibility

Part of the SEO, GEO and launch strategy; the index is [SEO-STRATEGY.md](../SEO-STRATEGY.md).

## 6. Technical checklist

- [x] `robots.txt` with sitemap, AI crawlers allowed
- [x] `sitemap.xml` with `hreflang` alternates for every pair
- [x] canonical on every page (app, about, hubs, guides)
- [x] reciprocal `hreflang` (`ar`, `en`, `x-default`)
- [x] unique title + meta description per page
- [x] one `<h1>` per page, logical heading order
- [x] JSON-LD: `WebSite`, `SoftwareApplication`, `WebPage`, `Article`,
      `BreadcrumbList`, `FAQPage` (semantic only — Google retired FAQ rich
      results in 2026), `ItemList` on comparison pages
- [x] Open Graph + Twitter cards with the existing 1200×630 image
- [x] `llms.txt`, `llms-full.txt`, `facts.md`, `pricing.md`
- [x] descriptive internal links between hub, guides and app
- [x] `about.html` canonical + schema + links to the Arabic hub
- [x] `tools/seo_check.py` — fails the build on missing/duplicate metadata,
      broken internal links, bad JSON-LD, missing hreflang, bidi controls
- [x] IndexNow key + `tools/indexnow.py` for instant Bing/Yandex submission
- [x] ~~Search Console + Bing Webmaster verification (after deploy)~~ —
  verified 2026-12-10: GSC domain property `sc-domain:nagdista.com`
  covers `volish.nagdista.com`; Bing property `nagdista.com` confirmed
  the same day.
- [x] ~~Sitemap submission (after deploy)~~ — `volish.nagdista.com/sitemap.xml`
  submitted to GSC 2026-12-10 (Success, 14 pages) and to Bing Webmaster
  2026-12-10 (Processing); homepage also submitted to Brave Search and
  IndexNow-ready (run `--submit` only after deploy).

No analytics script. The app promises no tracking; GSC and Bing provide
query-level data without touching the learner.

---

## 7. GEO / AI visibility

AI engines cite sources that are crawlable, specific, structured and
corroborated. The plan:

1. **Be readable.** Static HTML, no JS required for content, clean headings,
   direct answers, tables.
2. **Be specific.** Named numbers, dates, limits, prices ("free"), platforms.
3. **Be corroborated.** GitHub repo, `nagdista.com`,
   AlternativeTo, Product Hunt, Hacker News, Arabic communities. AI models
   trust facts that appear in more than one place.
4. **Be machine-readable.** `llms.txt` for a curated map, `facts.md` for a
   citable fact sheet, `pricing.md` for the free/open-source answer.
5. **Track prompts manually.** Five Arabic and five English prompts, three
   runs each, monthly. Recorded in `marketing/ai-visibility-baseline.md`.

Baseline on 2026-11-28:
- Google AI Overview (AR: أفضل تطبيق لحفظ الكلمات الإنجليزية) → Memrise,
  2Shine, British Council, Quora. VocabStudy absent.
- ChatGPT (EN: best vocabulary app for Arabic speakers) → Anki, Memrise,
  Quizlet, Drops, Duolingo; notes most apps are not built for Arabic speakers.
  VocabStudy absent.
