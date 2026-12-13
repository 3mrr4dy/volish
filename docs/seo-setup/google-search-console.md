# SEO setup: before you start and Google Search Console

Part of the search setup runbook; the index is [SEO-SETUP.md](../SEO-SETUP.md).

## 0. Before you start

The site must be live on the canonical domain, with HTTPS, and every URL in `sitemap.xml` must return `200` (14 on 2026-12-12). The list below is the original ten; the check loop that follows reads the live sitemap, so it cannot go stale:

- https://volish.nagdista.com/
- https://volish.nagdista.com/about.html
- https://volish.nagdista.com/ar/
- https://volish.nagdista.com/ar/best-vocabulary-apps/
- https://volish.nagdista.com/ar/how-to-memorize-english-words/
- https://volish.nagdista.com/ar/volish-vs-anki/
- https://volish.nagdista.com/en/
- https://volish.nagdista.com/en/best-vocabulary-apps/
- https://volish.nagdista.com/en/how-to-memorize-english-words/
- https://volish.nagdista.com/en/volish-vs-anki/

Quick check from a terminal:

```bash
curl -s https://volish.nagdista.com/sitemap.xml \
  | grep -o '<loc>[^<]*</loc>' | sed 's/<[^>]*>//g' \
  | while read -r url; do
      printf '%s ' "$url"
      curl -s -o /dev/null -w '%{http_code}\n' "$url"
    done
```

Also confirm:

```bash
curl -s https://volish.nagdista.com/robots.txt
curl -s https://volish.nagdista.com/sitemap.xml | head
curl -s https://volish.nagdista.com/76c5101da7d1c6ad4a579e18a35016d9.txt
```

The last one must print exactly:

```text
76c5101da7d1c6ad4a579e18a35016d9
```

---

## 1. Google Search Console

### 1a. Add the property

Go to <https://search.google.com/search-console/> and add a property.

**Recommended: Domain property** for `nagdista.com` if you control its DNS.
It covers `volish.nagdista.com` and every other subdomain, and it survives
a change of host.

- Choose **Domain**.
- Google gives a TXT record such as
  `google-site-verification=...`.
- Add it at your DNS provider for `nagdista.com`.
- Wait for propagation (usually minutes), then click **Verify**.

**Alternative: URL-prefix property** for
`https://volish.nagdista.com/` if you prefer not to touch DNS. Use the
HTML file method:

1. Download the verification file, for example `google1234abcd.html`.
2. Put it in the repo root.
3. Add the file name to `SITE_FILES` in `tools/build.py`.
4. Rebuild and deploy.
5. Open `https://volish.nagdista.com/google1234abcd.html`; it must return
   the token, not the app shell.
6. Click **Verify** in Search Console.

Do not use the "Google Analytics" or "Google Tag Manager" verification
methods. They would add tracking and break the privacy promise.

### 1b. Submit the sitemap

1. In Search Console, open **Sitemaps**.
2. Enter `sitemap.xml`.
3. Submit.
4. Status should become **Success** within a day or two. It can say
   "Discovered URLs: 14".

### 1c. Request indexing for the fourteen URLs

Use **URL Inspection** for each URL in the sitemap, then **Request indexing**. Google
limits requests per day, so do them in two batches if needed. Requesting
indexing is a hint, not a guarantee; the sitemap and internal links do the
real work.

### 1d. What to watch

| Report | What it tells you | First check |
|---|---|---|
| **Pages** | which URLs are indexed, excluded, or errors | all 14 should be "Indexed" within 2–4 weeks |
| **Sitemaps** | whether Google read the sitemap | status "Success", 14 discovered |
| **Performance** | queries, impressions, clicks, average position | first Arabic impressions in 2–4 weeks |
| **Core Web Vitals** | real-user speed and stability | mobile "Good" |
| **Enhancements** | structured-data warnings | no errors; FAQ rich results are retired, so silence is expected |

Do not panic if the first report shows zero. A new domain with no backlinks
takes time. Judge content after 8–12 weeks; fix technical errors immediately.
