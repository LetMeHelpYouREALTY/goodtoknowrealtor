# Google Search Console setup (Good To Know REALTOR®)

Use this checklist to add and maintain the site in Google Search Console.

## 1. Add the property

1. Go to [Google Search Console](https://search.google.com/search-console).
2. **Add property**: Choose **URL prefix** and enter `https://www.goodtoknowrealtor.com` (must match the canonical `SEO_CONFIG.siteUrl` in `src/lib/seo.ts`).
3. Complete verification (step 2).

## 2. Verify ownership

The site supports two methods. Use the one GSC offers.

### Option A: HTML meta tag (recommended)

1. In GSC, when asked to verify, select **HTML tag**.
2. Copy the `content` value from the tag, e.g. `abc123xyz`.
3. In **Vercel** (or your host): Project → Settings → Environment Variables.
4. Add:
   - **Name:** `GOOGLE_SITE_VERIFICATION`
   - **Value:** the code you copied (e.g. `abc123xyz`)
   - **Environment:** Production (and Preview if you want staging verified).
5. Redeploy so the root layout picks up the variable. The layout already outputs:
   ```html
   <meta name="google-site-verification" content="..." />
   ```
6. In GSC, click **Verify**.

### Option B: HTML file upload

1. In GSC, select **HTML file upload** and note the filename (e.g. `google123abc.html`).
2. Place the downloaded file in the project’s `public/` folder so it is served at `https://www.goodtoknowrealtor.com/google123abc.html`.
3. Deploy, then in GSC enter that URL and click **Verify**.

## 3. Submit the sitemap(s)

1. In GSC: **Sitemaps** (left menu).
2. Submit these URLs (one at a time):

| Sitemap | Purpose |
|---------|---------|
| `sitemap.xml` | Full combined index (keep this — already referenced historically) |
| `sitemaps/static.xml` | Core marketing / service / legal pages |
| `sitemaps/areas.xml` | Primary corridors + 117 expert neighborhoods |
| `sitemaps/blog.xml` | Blog index, categories, and posts |

Full URLs use the canonical host, e.g. `https://www.goodtoknowrealtor.com/sitemap.xml`.

- Combined root: `src/app/sitemap.ts` via `src/lib/sitemap-builders.ts`.
- Segments: `src/app/sitemaps/*/route.ts`.
- `robots.txt` lists all four (`src/app/robots.ts`).

**GSC tip:** Segmented sitemaps make **Coverage by page type** diagnosable (areas vs blog vs static).

## 4. Request indexing for key URLs (optional)

After verification:

1. Use **URL Inspection** (top search bar).
2. Enter the URL (e.g. `https://www.goodtoknowrealtor.com/`).
3. Click **Request indexing** for homepage, `/contact`, `/listings`, and a few key area pages if you want them crawled soon.

## 5. Ongoing checks

- **Performance:** Monitor queries, clicks, impressions, and average position.
- **Coverage / Pages:** Fix any reported errors (404s, redirects, etc.).
- **Core Web Vitals:** Use the report under **Experience**; the site uses Vercel Speed Insights and Web Vitals.
- **Mobile usability:** Confirm no mobile errors.
- **Structured data:** Use **Enhancements** to confirm FAQ, Review, and other schema; fix any errors (schema is in `src/lib/seo.ts` and page-level JSON-LD).

### “Crawled – currently not indexed”

Google crawled the URL but chose not to index it. Common causes on this site and fixes:

| URL pattern | Action |
|-------------|--------|
| `/listings?q=…` or `/listings?neighborhood=…` | **Expected noindex** — filtered MLS views; canonical is `/listings`. Removed broken SearchAction schema that caused `/listings?q={search_term_string}` crawls. |
| `/&` | **301 redirect** to `/` |
| `/market-insights/full` | **noindex** — iframe embed; canonical points to `/market-insights` |
| Blog posts / guides / categories | **Improve** — Article schema, canonical tags, local Las Vegas editorial intro; request indexing in URL Inspection after deploy |
| `/interactive-features` | **Improve** — server-rendered intro copy and internal links added |

After deploying fixes: use **URL Inspection → Request indexing** on priority URLs (homepage, `/listings`, `/buyer-guide`, `/seller-guide`, top blog posts).

### “Page with redirect” (HTTP / non-www variants)

These URLs are **expected** and **correct** — they should not be indexed:

| URL | Resolves to |
|-----|-------------|
| `http://www.goodtoknowrealtor.com/` | `https://www.goodtoknowrealtor.com/` (301) |
| `http://goodtoknowrealtor.com/` | `https://www.goodtoknowrealtor.com/` (301) |
| `https://goodtoknowrealtor.com/` | `https://www.goodtoknowrealtor.com/` (301) |

**What to do in GSC:**

1. Use **only one property**: `https://www.goodtoknowrealtor.com` (URL prefix).
2. Do **not** add separate properties for bare domain or HTTP unless you need redirect monitoring.
3. After deploy, open each URL in [httpstatus.io](https://httpstatus.io) and confirm **301** → `https://www.goodtoknowrealtor.com/`.
4. In GSC → **Page indexing → Page with redirect** → click **Validate fix**.
5. Ensure Google Business Profile website field is `https://www.goodtoknowrealtor.com` (with `www`).

Redirects are enforced in middleware, `next.config.js`, and `vercel.json`.

### “Duplicate without user-selected canonical”

Google crawled the URL but treats it as a duplicate of another page and did not accept a clear canonical signal.

| URL | Cause | Fix |
|-----|--------|-----|
| `/reports` | Thin duplicate of `/market-insights`; no canonical tag | **301 redirect** to `/market-insights`; removed from sitemap; internal links updated |
| `/areas/north-las-vegas` | Manual metadata missing full `generatePageMetadata()` signals; not in sitemap | **`generatePrimaryAreaMetadata()`** + WebPage/breadcrumb JSON-LD; added to sitemap via `PRIMARY_AREA_SLUGS` |

After deploy:

1. Confirm `/reports` returns **301** → `/market-insights`.
2. View source on `/areas/north-las-vegas` and confirm `<link rel="canonical" href="https://www.goodtoknowrealtor.com/areas/north-las-vegas" />`.
3. In GSC → **Page indexing → Duplicate without user-selected canonical** → **Validate fix**.
4. Optionally request indexing for `/areas/north-las-vegas` in URL Inspection.

## 6. NAP and local SEO

- Keep NAP consistent with the [NAP/GBP audit](NAP-GBP-AUDIT.md).
- In GSC, if you use a **Business Profile** (GBP), link it to the same property where applicable.

## Environment variable summary

| Variable | Purpose |
|----------|---------|
| `GOOGLE_SITE_VERIFICATION` | Meta tag and HTML-file verification code for Search Console |

### After setting the variable

1. Redeploy production on Vercel.
2. Confirm the meta tag on the homepage (View Source → search for `google-site-verification`).
3. For HTML file verification, the site serves `https://www.goodtoknowrealtor.com/google{code}.html` automatically when the env var matches the filename.

Canonical site URL is set in code: `src/lib/seo.ts` → `SEO_CONFIG.siteUrl` (`https://www.goodtoknowrealtor.com`). Keep this in sync with the property URL you add in GSC.

## Optimization checklist 2026

Quick launch-and-monitor pass after deploys or major SEO updates:

1. **Verify property** — URL prefix `https://www.goodtoknowrealtor.com`. **Blocker (audited Dec 2026):** `GOOGLE_SITE_VERIFICATION` was **not** present in Vercel project env — add it from GSC HTML-tag verification, redeploy, then click Verify.
2. **Submit sitemaps** — `sitemap.xml` plus `sitemaps/static.xml`, `sitemaps/areas.xml`, `sitemaps/blog.xml`.
3. **Request indexing** (URL Inspection) for priority paths:
   - `/`
   - `/listings`
   - `/buying`
   - `/selling`
   - `/areas/summerlin`
   - `/areas/henderson`
   - `/areas/green-valley`
   - `/contact`
4. **Monitor Coverage** — Review **Pages** / indexing reports weekly; filter by sitemap segment when diagnosing areas vs blog.
5. **GBP phone** — Confirm Google Business Profile lists **702-500-1955** (this site’s CTA). If GBP uses 702-222-1964 as primary, add 500-1955 as an additional number so NAP stays consistent.
6. **Env check** — Ensure `GOOGLE_SITE_VERIFICATION` remains set after redeploys; re-verify in GSC if the value changes.
