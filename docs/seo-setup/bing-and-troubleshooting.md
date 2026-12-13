# SEO setup: Bing, first month and indexing problems

Part of the search setup runbook; the index is [SEO-SETUP.md](../SEO-SETUP.md).

## 2. Bing Webmaster Tools

Go to <https://www.bing.com/webmasters/>.

### Fastest path: import from Google

1. Sign in.
2. Choose **Import from Google Search Console**.
3. Authorize and import `volish.nagdista.com`.
4. Confirm the sitemap is imported; if not, submit
   `https://volish.nagdista.com/sitemap.xml` manually.

### Alternative: add the site directly

1. Add `https://volish.nagdista.com/`.
2. Verify with DNS, or with an XML file:
   - Download `BingSiteAuth.xml`.
   - Put it in the repo root.
   - Add it to `SITE_FILES` in `tools/build.py`.
   - Rebuild, deploy, and verify.
3. Submit the sitemap in **Sitemaps**.

### IndexNow

Bing uses IndexNow for near-instant discovery. The key file is already in the
repo and deployed with the site. After every content change and deploy, run:

```bash
python3 tools/indexnow.py            # dry run: shows the 14 URLs
python3 tools/indexnow.py --submit   # sends them to IndexNow
```

The script reads `sitemap.xml`, checks the key file, and posts to
`api.indexnow.org` and `bing.com/indexnow`. Check **IndexNow** in Bing
Webmaster Tools for the submission status.

Do not run `--submit` before the new URLs are live; IndexNow will fetch them
and may see a 404.

---

## 3. First-month schedule

| When | Task | Time |
|---|---|---|
| Deploy day | verify 14 URLs, robots, sitemap, key file | 10 min |
| Deploy day | GSC property + sitemap + request indexing | 20 min |
| Deploy day | Bing import + sitemap | 10 min |
| Deploy day | `indexnow.py --submit` | 2 min |
| Day 2 | check GSC/Bing verification and sitemap status | 5 min |
| Day 7 | check **Pages** report; fix any "Excluded" URL that should be indexed | 15 min |
| Day 14 | check first impressions and queries; note them in the log | 15 min |
| Day 30 | first monthly review: GSC, Bing, AI prompts, content gaps | 45 min |

---

## 4. If a page is not indexed

Check in this order:

1. **Is it in the sitemap?** Open `sitemap.xml` and search for the URL.
2. **Does it return 200?** `curl -I` the exact URL.
3. **Is it canonical to itself?** View source, find `<link rel="canonical">`.
4. **Is it blocked?** Check `robots.txt` and the page's `<meta name="robots">`.
5. **Is it linked internally?** The hub and footer should link to it.
6. **Is the content distinct?** The Arabic and English pages are translations,
   not duplicates: `hreflang` and canonical are correct.
7. **Request indexing again** after fixing anything.
8. **Wait.** A new site can take 2–6 weeks for the first page.

Common false alarms:

- "Discovered – currently not indexed" on a new site is normal.
- "Crawled – currently not indexed" usually means Google saw the page but
  judged it not yet worth indexing. Improve the page and earn a mention; do
  not resubmit daily.
- "Duplicate, Google chose a different canonical" means Google preferred
  another URL. Check that internal links use the canonical URL, not a variant.
