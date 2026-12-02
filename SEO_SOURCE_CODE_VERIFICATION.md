# CademyX — SEO Metadata in Initial HTML ("View Page Source") Verification

**Date:** 3 December 2026 · **Scope:** all 136 public URLs (134 indexable URLs from the sitemap, plus `/thank-you` and `/cookie-preferences`, which are noindex)

## Result

**Every page already returns its page-specific SEO metadata inside `<head>` of the raw HTML response, both locally and on https://cademyx.com.** This was checked with `curl`/`fetch` on the original server response, not in DevTools. The tags checked were `<title>`, `meta description`, `meta robots`, `canonical`, `og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `twitter:card`, `twitter:title`, `twitter:description` and `twitter:image`. Each one appears **exactly once**, and none of them appears in `<body>` (no streamed metadata).

I found no rendering defect, so **no source files were changed** for this task.

## 1. Root-cause investigation

| Item | Finding |
|---|---|
| Next.js version | 16.4.6 (`cacheComponents: true`, `partialPrefetching: true`) |
| Router | App Router only (`src/app`); no `pages/` directory |
| Metadata implementation | Official Metadata API. There is `export const metadata` on the static pages, `generateMetadata()` on `programs/[slug]`, `program-categories/[categorySlug]` and `blog/[slug]`, and a root `metadata` in `src/app/layout.tsx`. Values are built in `src/lib/metadata.ts` (`constructMetadata`, `getProgramSeo`, `getCategorySeo`). |
| Metadata in client components | None. No file that exports `metadata`/`generateMetadata` has `'use client'`. |
| Browser-only methods | None. There is no `document.title`, `next/head`, `<Head>` or DOM manipulation of `<meta>` anywhere in `src`. The only `<title>`/`<meta>` strings are in the email HTML templates in `src/lib/resend.ts`, which are unrelated to the website. |
| Streaming metadata | Not happening. Every route is prerendered (`X-Nextjs-Prerender: 1`, `X-Vercel-Cache: HIT`), so metadata is resolved at build time and written into the static `<head>`. Checked with both a Chrome and a Googlebot user agent. |
| Layout overriding pages | No. Every page sets its own `title` (as `absolute`), description, canonical, OG and Twitter values. The layout values are only fallbacks, and no page uses them. All 134 indexable titles and descriptions are unique. |
| Local vs live | **Identical.** I compared all 13 tags on all 136 URLs between the local production build and https://cademyx.com and found 0 differences. The live deployment already contains the current code, including yesterday's dash fixes. |

### Why the tags may look missing in Ctrl + U
These are the only causes I could reproduce or that are consistent with the evidence:

1. **`https://www.cademyx.com` has an invalid TLS certificate** (`SEC_E_WRONG_PRINCIPAL`). If a page is opened via `www.`, the browser shows a security error instead of the site, so there is no page source to inspect. **Fix (Vercel dashboard, not code):** Project → Settings → Domains → add `www.cademyx.com` → "Redirect to `cademyx.com`" (308). Vercel then issues the certificate.
2. **Next.js minifies `<head>` onto a single very long line.** The tags start at roughly character 2,400–3,800 of line 1, after the stylesheet and script preload tags. In Chrome's view-source, tick **"Line wrap"** at the top of the page, or press Ctrl + F and search for `og:title`.
3. **Cached or earlier deployment.** If the source was checked before the latest deployment, or a browser or CDN served an older copy, try a hard refresh or an incognito window. The live responses tested today are correct.

## 2. How it was verified

- **Local production build:** `next build` + `next start -p 3100`, with all sitemap URLs requested over HTTP.
- **Live production domain:** the same URL list requested from `https://cademyx.com`.
- Each run was done twice, once with a desktop Chrome user agent and once with a Googlebot user agent: 4 × 136 = 544 responses.
- For each response, the raw HTML was split at `</head>`. Every tag had to be present in the head, occur only once, and not occur in the body.
- Extra live variants were also checked:
  - `/programs/bba?utm_source=x` → canonical is the clean URL.
  - `/about/` → 308 to `/about`.
  - `http://cademyx.com/contact` → 308 to HTTPS.
  - `/blog/navigating-academic-pathways?ref=1` and `/programs?category=law` → correct page-specific tags.
  - `https://www.cademyx.com/about` → **fails with a TLS error** (see above).

Example (`curl -sL https://cademyx.com/programs/bba`, inside `<head>`):
```html
<title>BBA Admission Guidance &amp; Eligibility | CademyX</title>
<meta name="description" content="Bachelor of Business Administration building fundamental corporate leadership. Get BBA eligibility, university selection and admission guidance from CademyX."/>
<link rel="canonical" href="https://cademyx.com/programs/bba"/>
<meta property="og:title" content="BBA Admission Guidance &amp; Eligibility | CademyX"/>
<meta property="og:type" content="website"/>
<meta property="og:url" content="https://cademyx.com/programs/bba"/>
<meta name="twitter:card" content="summary_large_image"/>
```

## 3. Summary

| Check | Local production build | Live https://cademyx.com |
|---|---|---|
| URLs tested | 136 | 136 |
| HTTP 200 | 136 | 136 |
| `<title>` in initial HTML `<head>` | 136 / 136 | 136 / 136 |
| Meta description in `<head>` | 136 / 136 | 136 / 136 |
| Canonical in `<head>` | 136 / 136 | 136 / 136 |
| All 5 OG tags in `<head>` | 136 / 136 | 136 / 136 |
| All 4 Twitter tags in `<head>` | 136 / 136 | 136 / 136 |
| Meta robots | 136 / 136 (`index, follow`; `noindex, nofollow` on the 2 utility pages) | same |
| Duplicate title, description, canonical, OG or Twitter tags | 0 | 0 |
| Metadata tags streamed into `<body>` | 0 | 0 |
| Same result with the Googlebot user agent | ✅ | ✅ |

## 4. Remaining failures

| Failure | Where | Root cause | Action |
|---|---|---|---|
| `https://www.cademyx.com/*` doesn't load (TLS error), so no source is visible | Live only | The `www` subdomain isn't configured with a certificate in Vercel | Add `www.cademyx.com` as a redirect domain in Vercel |

No code-level failures remain.

## 5. Per-URL results

Each cell reads: HTTP status / title / description / canonical / all OG tags / all Twitter tags / duplicates.

| # | URL | Robots | Local: status / title / desc / canonical / OG / Twitter / duplicates | Live: status / title / desc / canonical / OG / Twitter / duplicates |
|---|---|---|---|---|
| 1 | / | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 2 | /programs | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 3 | /about | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 4 | /contact | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 5 | /schedule-a-consultation | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 6 | /blog | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 7 | /privacy-policy | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 8 | /terms-and-conditions | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 9 | /cookie-policy | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 10 | /program-categories/management-business | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 11 | /program-categories/computer-science-it | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 12 | /program-categories/artificial-intelligence | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 13 | /program-categories/data-science-analytics | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 14 | /program-categories/commerce-finance | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 15 | /program-categories/business-analytics | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 16 | /program-categories/economics | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 17 | /program-categories/psychology | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 18 | /program-categories/digital-marketing | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 19 | /program-categories/cybersecurity | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 20 | /program-categories/engineering-technology | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 21 | /program-categories/law | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 22 | /program-categories/media-communication | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 23 | /program-categories/design-creative-technology | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 24 | /program-categories/hospitality-tourism | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 25 | /programs/bba | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 26 | /programs/bms | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 27 | /programs/bbm | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 28 | /programs/integrated-bba-mba | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 29 | /programs/b-com | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 30 | /programs/b-com-hons | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 31 | /programs/b-com-accounting-finance | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 32 | /programs/b-com-banking-insurance | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 33 | /programs/bca | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 34 | /programs/b-sc-computer-science | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 35 | /programs/b-sc-it | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 36 | /programs/b-sc-data-science | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 37 | /programs/b-sc-ai-ml | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 38 | /programs/b-tech | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 39 | /programs/be | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 40 | /programs/b-tech-cse | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 41 | /programs/b-tech-ai-ml | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 42 | /programs/b-tech-data-science | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 43 | /programs/b-sc-mathematics | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 44 | /programs/b-sc-physics | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 45 | /programs/b-sc-chemistry | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 46 | /programs/b-sc-biotechnology | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 47 | /programs/b-sc-microbiology | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 48 | /programs/ba | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 49 | /programs/ba-english | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 50 | /programs/ba-psychology | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 51 | /programs/ba-economics | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 52 | /programs/ba-political-science | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 53 | /programs/ba-sociology | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 54 | /programs/mbbs | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 55 | /programs/bds | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 56 | /programs/b-sc-nursing | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 57 | /programs/b-pharm | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 58 | /programs/bpt | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 59 | /programs/bmlt | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 60 | /programs/bachelor-of-optometry | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 61 | /programs/ba-llb | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 62 | /programs/bba-llb | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 63 | /programs/b-com-llb | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 64 | /programs/integrated-law-programs | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 65 | /programs/b-el-ed | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 66 | /programs/d-el-ed | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 67 | /programs/b-ed | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 68 | /programs/bjmc | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 69 | /programs/ba-journalism-mass-communication | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 70 | /programs/b-des | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 71 | /programs/bfa | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 72 | /programs/b-sc-animation | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 73 | /programs/bhm | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 74 | /programs/b-sc-hospitality-hotel-administration | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 75 | /programs/bachelor-of-tourism-management | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 76 | /programs/b-arch | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 77 | /programs/b-plan | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 78 | /programs/bachelor-of-interior-design | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 79 | /programs/b-sc-agriculture | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 80 | /programs/b-sc-horticulture | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 81 | /programs/b-sc-forestry | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 82 | /programs/b-f-sc-fisheries-science | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 83 | /programs/bba-aviation-management | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 84 | /programs/b-sc-aviation | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 85 | /programs/commercial-pilot-training-programs | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 86 | /programs/bachelor-of-physical-education | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 87 | /programs/b-sc-sports-science | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 88 | /programs/b-p-ed | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 89 | /programs/mba | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 90 | /programs/pgdm | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 91 | /programs/executive-mba | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 92 | /programs/m-com | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 93 | /programs/m-sc-finance | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 94 | /programs/masters-in-economics | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 95 | /programs/mca | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 96 | /programs/m-sc-computer-science | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 97 | /programs/m-sc-data-science | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 98 | /programs/m-sc-ai | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 99 | /programs/m-tech | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 100 | /programs/me | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 101 | /programs/m-sc-mathematics | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 102 | /programs/m-sc-physics | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 103 | /programs/m-sc-chemistry | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 104 | /programs/m-sc-biotechnology | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 105 | /programs/ma-english | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 106 | /programs/ma-psychology | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 107 | /programs/ma-economics | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 108 | /programs/ma-political-science | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 109 | /programs/llm | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 110 | /programs/m-ed | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 111 | /programs/ma-education | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 112 | /programs/ma-journalism | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 113 | /programs/masters-in-design | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 114 | /programs/masters-in-hotel-management | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 115 | /programs/masters-in-tourism-management | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 116 | /programs/honorary-doctorate | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 117 | /programs/phd-admission-program | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 118 | /programs/dba-program | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 119 | /programs/full-stack-development | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 120 | /programs/cloud-computing-devops | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 121 | /programs/cyber-security-certification | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 122 | /programs/data-science-certification | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 123 | /programs/m-sc-ai-ml | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 124 | /programs/bba-business-analytics | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 125 | /programs/mba-business-analytics | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 126 | /programs/bba-digital-marketing | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 127 | /programs/mba-digital-marketing | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 128 | /programs/b-sc-cybersecurity | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 129 | /programs/m-sc-cybersecurity | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 130 | /programs/m-tech-cse | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 131 | /programs/m-des | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 132 | /programs/master-of-tourism-management | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 133 | /programs/ba-journalism | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 134 | /blog/navigating-academic-pathways | index, follow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 135 | /thank-you | noindex, nofollow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
| 136 | /cookie-preferences | noindex, nofollow | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None | 200 / ✅ / ✅ / ✅ / ✅ / ✅ / None |
