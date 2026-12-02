# CademyX: Search Visibility, Indexing and AI Search Report

**Date:** 3 December 2026 · **Site:** https://cademyx.com · **Stack:** Next.js 16.4.6 (App Router, Cache Components, Partial Prefetching) on Vercel
**Companion files:** `CADEMYX_INDEXING_STATUS.csv` (one row per URL) and `CADEMYX_AI_SEARCH_READINESS.md` (AI crawlers, llms.txt, content readability).

## Final summary

| Status | Items |
|---|---|
| **Implemented and verified (local production build)** | <ul><li>`robots.txt` with explicit search-crawler and AI-training-crawler groups.</li><li>New `/llms.txt`.</li><li>IndexNow key file and submission script (dry run plus refusal-before-deploy tested).</li><li>Optional Bing `msvalidate.01` support.</li><li>`AboutPage` and `ContactPage` schema.</li><li>All 136 pages: HTTP 200 and identical HTML for Googlebot, Bingbot, OAI-SearchBot, PerplexityBot and GPTBot.</li><li>`tsc`, `eslint` and `next build` all pass.</li></ul> |
| **Submitted** | **Nothing.** I made no Google Search Console, Bing Webmaster or IndexNow submission. The IndexNow script refuses to run until the key file is live, which it was not (HTTP 404 on production, because this change is not deployed). |
| **Indexed and confirmed** | **Nothing confirmed.** Index status can only be confirmed in Google Search Console and Bing Webmaster Tools (URL Inspection). I have no access to either. |
| **Pending owner verification** | <ul><li>Google Search Console: the meta tag is live. The owner still has to press **Verify** and submit the sitemap.</li><li>Bing Webmaster Tools: import from GSC, or set `BING_SITE_VERIFICATION`.</li><li>The AI-training crawler policy decision.</li></ul> |
| **Pending search engine processing** | Crawling and indexing of all 134 sitemap URLs after the owner submits the sitemap. The IndexNow pings after deploy. |
| **Manual actions (owner)** | <ol><li>Deploy.</li><li>Fix the `www.cademyx.com` TLS / redirect.</li><li>Verify in GSC and submit the sitemap.</li><li>Add the site to Bing Webmaster.</li><li>Run `npm run indexnow` after deploy.</li><li>Decide on the placeholder testimonials.</li><li>Resolve the business-hours conflict.</li><li>Fix the program/category data mismatches.</li><li>Supply the content listed in Phase 8.</li></ol> |

No Git commands were run. No API keys or secrets were added. The Google verification token was already in `layout.tsx` at your request, and it is public by design because it renders in every page's HTML. The IndexNow key is also public by design: the protocol requires it to be hosted at the site root.

---

## Phase 1: URL inventory

Source: the live and local `sitemap.xml`, plus the routes in `src/app`, the redirects in `next.config.ts` and the 404 handling in `src/proxy.ts`. Full detail is in the CSV.

| Classification | Count | URLs |
|---|---|---|
| **Indexable** | 134 | <ul><li>Core pages (9): `/`, `/programs`, `/about`, `/contact`, `/schedule-a-consultation`, `/blog`, `/privacy-policy`, `/terms-and-conditions`, `/cookie-policy`</li><li>15 program categories</li><li>109 program pages (including 3 doctorate and 4 certification pages)</li><li>1 blog post</li></ul> |
| **Intentionally noindex** | 2 | `/thank-you` and `/cookie-preferences`: `noindex, nofollow` and not in the sitemap. Correct, since they are utility pages. |
| **Redirect (308)** | 8 rules | <ul><li>http → https</li><li>trailing slash → no slash</li><li>4 legacy degree-category URLs → `/programs`</li><li>15 `/programs/{category}` aliases → `/program-categories/{category}`</li><li>`http://www` → `https://www`</li></ul> |
| **Broken** | 1 | `https://www.cademyx.com`: the TLS certificate doesn't cover `www` (curl error 60). Anyone typing `www.` sees a browser security error. |
| **Correct 404** | all unknown URLs | Unknown program, blog or category slugs and random paths return a real **HTTP 404** with `noindex`, both live and locally. They are not soft 404s. |
| **Duplicate** | 0 | Every indexable page has a self-referencing canonical, and titles, descriptions and canonicals are unique (134/134). |

## Phase 2: Google Search Essentials checks

| Check | Result |
|---|---|
| Crawlable (robots, status codes) | ✅ All 134 return 200. `/api/` is the only disallowed path. No `X-Robots-Tag` headers. |
| Indexable signals | ✅ `index, follow` meta on all 134. Self canonical on all 134. Sitemap lists exactly these 134 URLs. |
| Content in HTML (not JS-only) | ✅ Titles, metadata, H1 and body text are present in the raw HTML on every page. ⚠️ On program, category and `/programs` pages, the main content is streamed into the *same* HTML response *after the footer* (React Suspense) and moved into place by an inline script. Google and Bing render JavaScript, so they see it in place. See Phase 9 for the trade-off. |
| One H1 per page | ✅ 135/136 (only `/thank-you` has none, and it is noindex). |
| Structured data valid JSON | ✅ 0 parse errors on all 136 pages. |
| Mobile viewport, HTTPS, HSTS | ✅ `width=device-width`; https with 308 from http; `Strict-Transport-Security: max-age=63072000`. |
| No spam patterns | ✅ No hidden keyword text, cloaking (all bots get the same HTML) or doorway pages. FAQPage markup was removed earlier because it was not eligible. |
| Accurate business claims | ⚠️ Placeholder testimonials are visible on the homepage (see Manual actions). No Review or AggregateRating schema is emitted. |

## Phase 3: Google Search Console readiness

- **Verification:** `<meta name="google-site-verification" content="kiaRvq1f…">` is live in the `<head>` of every page (confirmed on production). It can be overridden with the `GOOGLE_SITE_VERIFICATION` env var.
- **Not done by me:** pressing Verify, submitting the sitemap, and URL inspection. These need your Google account. **I did not submit anything to Google**, and nothing here claims Google has indexed any page.
- **Not used:** the Google Indexing API. It is only for `JobPosting` and `BroadcastEvent` pages, and none exist on this site.

**Owner steps:**
1. In Search Console, add a **URL-prefix** property for `https://cademyx.com/` and press **Verify**. The tag is already live. Alternatively, use a **Domain** property with DNS TXT verification, which also covers `www`.
2. Go to **Sitemaps** and submit `https://cademyx.com/sitemap.xml`.
3. Use **URL Inspection → Request indexing** for `/`, `/about`, `/programs`, `/contact` and `/schedule-a-consultation`. There is a daily quota, so don't request every page.
4. After 3–7 days, check **Pages** (Indexing report). "Discovered – currently not indexed" is normal for a new site.

## Phase 4: Bing Webmaster Tools and IndexNow

**Bing verification:** `layout.tsx` now renders `<meta name="msvalidate.01">` **only if** `BING_SITE_VERIFICATION` is set. No token was invented. The easiest route is to sign in to Bing Webmaster Tools, choose **Import from Google Search Console**, and skip the tag entirely. Otherwise, copy Bing's token into the Vercel env var `BING_SITE_VERIFICATION` and redeploy. Once verified, submit `https://cademyx.com/sitemap.xml` in Bing as well.

**IndexNow (implemented):**

| Part | Detail |
|---|---|
| Key | 32-hex key generated locally and hosted at `public/b134aa3bb6b41337fd761861b90fcc61.txt`, served at `https://cademyx.com/b134aa3bb6b41337fd761861b90fcc61.txt` (local: HTTP 200, `text/plain`, body = key). The key is public by protocol design. It only proves you own the host, so it is not a secret. |
| Config | The script finds the key from `INDEXNOW_KEY` or from the key file in `public/`. The site comes from `--site` or `NEXT_PUBLIC_SITE_URL`, defaulting to `https://cademyx.com`. |
| Script | `scripts/indexnow.mjs`, run with `npm run indexnow`. Options: `--dry-run` and `--all`. |
| Publish / update | Reads the live sitemap. Hashes each page's title, meta description and visible body text (SHA-256). Submits only URLs that are **new or changed** since the last *accepted* submission. Unchanged URLs are never resent. Hashes were confirmed stable across repeat requests. |
| Remove | URLs that were submitted before, dropped from the sitemap and now return 404/410 are submitted once as removals, then forgotten. |
| Safety | Before posting, it checks the key file is live and the sitemap only contains the site's own host. Batches are ≤10,000 URLs, sent to `https://api.indexnow.org/indexnow`. State is updated only on HTTP 200/202. |
| Logging | Every key check, request, response status and body goes to `.indexnow/log.jsonl`. State is kept in `.indexnow/state.json`. Both are git-ignored, local-only files. |
| Tested | <ul><li>`--dry-run` against production: key check warned (404, not deployed). 134 URLs would be submitted on first run, 0 removed.</li><li>A real run against production: correctly **refused** with "Key file check failed … Deploy first", exit code 1, and nothing sent.</li></ul> |

**Owner steps:** deploy, then run `npm run indexnow` once from the project folder. An HTTP 200 or 202 response means IndexNow *received* the URLs. It does **not** mean they are indexed. After each later deployment that changes content, run it again, and it will only send the pages that changed. IndexNow reaches Bing, Yandex, Seznam, Naver and others. **Google does not use IndexNow**; Google relies on the sitemap and its own crawling.

## Phase 5: AI search

Full detail is in `CADEMYX_AI_SEARCH_READINESS.md`. In short:

- **Search crawlers are explicitly allowed:** Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot, Claude-User, Applebot and DuckDuckBot.
- **AI training crawlers** (GPTBot, Google-Extended, CCBot, ClaudeBot, anthropic-ai, Applebot-Extended, meta-externalagent, Bytespider, Amazonbot) are listed as a **separate group under your control**.
  - The default is **allowed**, which matches the previous robots.txt, so nothing changes for them.
  - Setting `AI_TRAINING_CRAWLERS=disallow` in Vercel and redeploying blocks only this group. Search and AI-answer visibility is unaffected.
- **`/llms.txt` was created** from the same data the pages use, with 34 links (core pages, 15 categories, doctorate and certification pages, the guide, contact and legal pages). It states only what the site already publishes. It includes the Terms' statement that CademyX is not a degree-awarding institution and does not guarantee admission.
- llms.txt is an emerging convention. No search engine has committed to using it, and it does not guarantee citations in AI answers.

## Phase 6: Structured data

| Schema | Where | Status |
|---|---|---|
| `Organization` (`@id …/#organization`) | Every page | Name, URL, logo, description, email, phone, postal address, contact point and `sameAs` (Facebook, Instagram, LinkedIn, X). Uses only published facts. |
| `WebSite` | Home | Linked to Organization. |
| `AboutPage` | `/about` | **New.** `isPartOf` WebSite, `about` Organization. |
| `ContactPage` | `/contact` | **New.** Same links. |
| `BreadcrumbList` | 130 pages | Matches the visible navigation path. |
| `Service` | 109 program pages | Models "{program} Admission / Certification Guidance" *provided by* CademyX. CademyX doesn't award the degree, so the program isn't modelled as a `Course`. |
| `BlogPosting` | Blog post | Headline, dates, author and publisher. |
| `EducationalOrganization` | **Not used** | **Not justified.** That type is for institutions that teach or award credentials, and the Terms state CademyX does not itself operate as a university or degree-awarding institution. `Organization` is the accurate type. |
| Ratings / reviews / `FAQPage` | **None** | No ratings exist to mark up. The testimonials are placeholders. FAQ rich results aren't available to this kind of site. |

## Phase 7: Branded search

- **Consistent name:** "CademyX" in titles, `og:site_name`, Organization `name`, the logo alt text, llms.txt and the footer.
- **Contact details are identical in code, schema and llms.txt:** `info@cademyx.com`, `+91 7294109444`, and the Noida Sector 59 address from `CONTACT_INFO`.
  - `cademyxedu@gmail.com` also appears in the source, but only as the default recipient of form-submission notifications (`src/lib/resend.ts`). It is never shown publicly.
- **Homepage:** the title is "CademyX: Academic Guidance & Program Advisory". The meta description and Organization + WebSite schema name the brand. The H1 ("Shape Your Academic Future With Clarity and Confidence.") does not include "CademyX". That's acceptable, because the title, logo and schema carry the brand, so I didn't change it (visual design is preserved).
- **About page:** the title "About CademyX: Academic Mission & Advisory Values" plus the new `AboutPage` schema tie the page to the Organization entity. Brand-story copy is unchanged.
- **`sameAs` profiles:** Facebook, Instagram, LinkedIn and X are linked from schema and the footer. To strengthen the brand entity, keep those profiles' names, logo and website link identical to the site.
- ⚠️ **Inconsistency for you to resolve:** business hours are "Monday to Saturday, 9:00 AM to 8:00 PM" in the footer (`CONTACT_INFO.businessHours`) but "10:00 AM to 7:00 PM" in the Privacy Policy and Terms. I didn't change the legal pages, and I left hours out of llms.txt and the schema until this is settled.
- **Google Business Profile:** if you serve visitors at the Noida office, a verified profile with the same name, address and phone is the strongest single branded-search signal. This is an owner action; I can't create it.

## Phase 8: Content and internal linking

- **Internal linking:** every page has at least 32 unique internal links (header, footer, breadcrumbs, related programs). All 15 categories are linked from navigation. Program pages link to their category and related programs. **0 orphan pages:** every one of the 134 sitemap URLs is linked from at least one other page (checked by crawling all of them on the local build).
- **Not changed:** legal pages and PDF-derived content.

**Content gaps that need your input (nothing was fabricated to fill them):**
1. **One blog post.** Guides answering real student questions build topical authority and give AI answers something to cite. Possible topics: choosing between an MBA and a PGDM, PhD admission steps, verifying a university's recognition. This needs your expertise.
2. **Thin or templated program descriptions** on many of the 109 program pages, where the text is near-identical across programs. Unique details (who the program suits, typical eligibility, what CademyX's guidance covers) would help.
3. **Program/category mismatches in `src/data/programs.ts`**, for example MBBS filed under Management & Business and BA under Computer Science & IT. These send confusing topical signals. Correct them once you confirm the right categories.
4. **Placeholder testimonials on the homepage** (`verified: false`, "Sample Cohort"). Real reviews from consenting clients should replace them. Otherwise, remove the section or label it clearly. Do not add review schema for them.
5. **Who's behind CademyX:** advisor names and credentials, and when the business was founded. These are trust signals for both Google (E-E-A-T) and AI answers, but only you can supply accurate facts.
6. **Placeholder social images:** 42 program pages use five 800×600 placeholder images as their `og:image`. `og.png` is 1.5 MB, and compressing it to under 300 KB would speed up social previews.

## Phase 9: Core Web Vitals, rendering, JS errors and redirects

| Check | Result |
|---|---|
| Server response (local production, 136 pages × 5 bots) | Median 84 ms, max 336 ms |
| Server response (live, Googlebot UA, from this machine) | Median 539 ms, max 1,162 ms. All `X-Vercel-Cache: HIT` (static prerender). |
| Rendering | 145 pages prerendered at build: `○` static, `◐` partial prerender for program and category pages. `/llms.txt`, `/robots.txt` and `/sitemap.xml` are static. |
| Bot parity | Identical title, canonical, robots and content for Googlebot, Bingbot, OAI-SearchBot, PerplexityBot and GPTBot on all 136 pages, so there's no cloaking. |
| Redirects | Single-hop 308s, with no chains or loops (the exception is `www`, see Broken). |
| Field Core Web Vitals (LCP / INP / CLS) | **Not measured.** Lighthouse and CrUX weren't run here. Check them in Search Console's **Core Web Vitals** report once you have traffic, or at PageSpeed Insights. |
| JS errors | No build or type errors. Browser console errors weren't audited in this pass. |

**Rendering trade-off (left as is, documented):** program, category and `/programs` pages read the route `params` inside `<Suspense>`. The Next.js 16 docs recommend exactly this pattern for Partial Prefetching, so their content is placed after the footer in the HTML and moved into `<main>` by an inline script.

- **The text is in the raw HTML** (for example, `/programs/mba` has the H1 and the full description). Google and Bing render JavaScript and see it in place.
- AI crawlers that don't run JavaScript still receive the text, but inside a `hidden` container near the end of the document.
- **Fixing it** means restructuring the three dynamic routes (awaiting `params` outside Suspense), which affects prefetching and the 404 handling built earlier. I recommend a separate, tested change rather than bundling it with SEO configuration.

## Phase 10: Files changed in this task

| File | Change |
|---|---|
| `src/app/robots.ts` | Explicit search-crawler group. Separate AI-training group with the `AI_TRAINING_CRAWLERS` switch (default: allowed). `/api/` still disallowed. Sitemap and host lines kept. |
| `src/app/llms.txt/route.ts` | **New.** Static `/llms.txt` generated from site data. |
| `public/b134aa3bb6b41337fd761861b90fcc61.txt` | **New.** IndexNow key file. |
| `scripts/indexnow.mjs` | **New.** Change-aware IndexNow submitter. |
| `package.json` | Added the `"indexnow"` script. |
| `.gitignore` | Ignores `/.indexnow/` (local state and logs). |
| `src/app/layout.tsx` | Optional Bing `msvalidate.01` from `BING_SITE_VERIFICATION`. The Google tag is unchanged. |
| `src/lib/schema.ts` | Added `buildWebPageJsonLd()`. |
| `src/app/about/page.tsx`, `src/app/contact/page.tsx` | Added `AboutPage` / `ContactPage` JSON-LD. Title and description were moved into constants with the same values. |

**Unchanged:** the visual theme, the logo and favicon, legal and PDF content, forms, Resend, Calendly, navigation and the sitemap.

## Verification log

- `npx tsc --noEmit`: exit 0. `npx eslint src scripts`: exit 0. `next build`: exit 0, 146 static pages generated.
- **Local production build** (`next start`, port 3100), 136 URLs × 5 user agents (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, GPTBot) = **680 responses**:
  - All 200, each with a title, a canonical and the Google verification tag.
  - Identical across bots. 0 JSON-LD parse errors.
  - Schema counts: Organization 136, BreadcrumbList 130, Service 109, WebSite 1, AboutPage 1, ContactPage 1, BlogPosting 1.
- **Files (local):**
  - `/robots.txt`: 200
  - `/sitemap.xml`: 200, 134 URLs
  - `/llms.txt`: 200 `text/plain`, and all 34 links resolve to crawled 200 pages
  - key file: 200, body = key
  - `/favicon.ico`: 200
- **Live production**, the same 680 requests: all 200. Titles, canonicals and robots are identical to the local build. `/llms.txt` and the key file return 404 **because this change is not yet deployed**, as expected.
- **404 handling** (live and local): `/programs/does-not-exist`, `/blog/nope`, `/program-categories/nope` and `/random-page-xyz` all return HTTP 404 with noindex.
