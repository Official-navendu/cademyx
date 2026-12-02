# CademyX: Monogram Asset Audit

**Date:** 3 December 2026
**Approved monogram:** `public/assets/brand/cademyx-monogram.png`, served at `/assets/brand/cademyx-monogram.png` (2048×2048 PNG). In this report, "the new shield" means this design: a blue shield with a gold border, three stars and a mortarboard.

## Summary

The website's branding and sharing were **already on the new shield**. The only old monogram asset still served was **`public/favicon.ico`**. On your instruction (3 Dec) it has been **replaced with an `.ico` generated from `cademyx-monogram.png`** (see section 4). One unused constant was repointed to the approved path. The main logo, the declared favicon (`/assets/favicon.png`), metadata values and page content are unchanged.

## 1. How the audit was done

I didn't go by file names. I compared actual image files, by byte hash and by looking at them, and I searched the code for every reference:

- Every image path in `src/` (components, layout, metadata builders, structured data, constants), the email templates in `src/lib/resend.ts`, and everything in `public/` and `public/assets/brand/`.
- The rendered `<head>` of all 134 sitemap pages on a local production build: `og:image`, `twitter:image`, `icon`, `shortcut icon` and `apple-touch-icon`.
- The share buttons (`src/components/sections/blog/SocialShare.tsx`, which shares to Facebook, X, LinkedIn and copies the link) and the WhatsApp widget (`FloatingHelpWidget` and `WhatsAppPreChatForm`).
- Git history, for monogram or logo files that were removed earlier.

## 2. All brand-image assets found

| File | Size | What it shows | Status |
|---|---|---|---|
| `public/assets/brand/cademyx-monogram.png` | 2048×2048 | **New shield monogram** (approved) | Approved asset |
| `public/assets/favicon.png` | 2048×2048 | **Byte-identical to the approved monogram** (same MD5 `8d551125…`) | Already the new monogram. Not modified. |
| `public/assets/og.png` | 1672×941 | New shield + "cademyx" wordmark + "Your Global Education Partner" | Current branding, not an old monogram. Not modified. |
| `public/assets/logo.png` | 979×269 | New shield + wordmark (header and mobile menu logo) | Main logo. Not modified. |
| `public/assets/logo-white.png` | 3000×892 | White version of the main logo (footer) | Main logo. Not modified. |
| `public/assets/brand/cademyx-logo.png` | 3000×892 | Full logo | Not referenced anywhere. Not modified. |
| **`public/favicon.ico`** | was 64×64, 7,404 B | **Old monogram**: a gold mortarboard with a "C" swoosh, not the shield | **Replaced** with the new shield (16/32/48/64 px, 10,542 B). See section 4. |
| `public/assets/images/programs/{stem-research-fellowship, global-admissions-mastery, academic-honors-accelerator, leadership-humanities-colloquium, higher-education-advisory}.png` | 800×600 | Generic dark-blue placeholder cards with a gold mortarboard icon; no CademyX "C" or shield | Not a monogram. Used as page-specific `og:image` on some program pages. Not modified (see 5). |

**Removed in earlier commits, with no remaining references in `src/` or `public/`:** `public/assets/brand/cademyx-monogram.svg`, `cademyx-logo.svg`, `cademyx-logo-white.svg`, `cademyx-logo-white.png` and `src/app/favicon.ico`.

## 3. Changes made

| File | Change |
|---|---|
| `public/favicon.ico` | Old gold-mortarboard "C" mark replaced with a multi-size ICO (16, 32, 48 and 64 px; PNG-in-ICO, transparent background) generated from `public/assets/brand/cademyx-monogram.png` with `sharp`. Served at `/favicon.ico`. |
| `src/lib/constants.ts` | `BRAND.assets.monogram`: `'/assets/favicon.png'` → `'/assets/brand/cademyx-monogram.png'`. Both files contain identical bytes, so nothing visible changes. The constant now names the approved file directly. Nothing currently reads `BRAND.assets.monogram`. |

No other file was changed. Nothing needed replacing in the sharing metadata:

- **`og:image` / `twitter:image`.** The common fallback is `https://cademyx.com/assets/og.png`, which already carries the new shield. It is used on `/`, `/privacy-policy`, `/terms-and-conditions` and `/cookie-policy`. The other 130 pages use intentional page-specific hero or program images. No page uses an old monogram as its sharing image. `og:image` equals `twitter:image` on all 134 pages.
- **Share buttons (Facebook, X, LinkedIn, copy link) and WhatsApp.** These pass only the page URL. The preview image each platform shows comes from that page's `og:image` above. No share card is generated in code, and no image is hard-coded.
- **Structured data.** `Organization.logo` = `https://cademyx.com/assets/logo.png` (main logo, new shield). This was kept as instructed, since it is the logo, not a monogram reference.
- **Email templates** (`src/lib/resend.ts`). These contain no image references, so there was nothing to replace.

## 4. `public/favicon.ico`: replaced

- **Before:** the old gold-mortarboard "C" mark (64×64, 7,404 B, MD5 `5cce39fc…`). No page referenced it in HTML, but it was served at `https://cademyx.com/favicon.ico`. Browsers request that address automatically (bookmarks, history, some tab views), as do some crawlers and feed readers.
- **After:** a multi-size `.ico` (16, 32, 48 and 64 px) built from the approved monogram (10,542 B, MD5 `7fa4d8b3…`). The local production server serves it as `/favicon.ico` → **HTTP 200**, `image/x-icon`, byte-identical to the file. I visually confirmed the 64 px image as the blue/gold shield.
- **Unchanged:** the favicon that pages declare in HTML (`icon`, `shortcut icon` and `apple-touch-icon` → `/assets/favicon.png`) and the icon configuration in `layout.tsx`.
- **Live:** `https://cademyx.com/favicon.ico` will serve the new icon after the next deployment. Browsers cache favicons heavily, so a hard refresh or cache clear may be needed to see it.

**No old monogram references remain.**

## 5. Notes, not monogram issues

The five 800×600 placeholder images in section 2 are generic mortarboard cards with placeholder text such as "STEM Research Track" and "Certified Academic Standard". They are the `og:image` on 42 program pages. They aren't an old monogram, so I didn't change them. You may still want dedicated program images, or to switch those pages to `og.png`.

## 6. Verification (executed)

| Check | Result |
|---|---|
| Project search for old monogram references after the change | None remain. `favicon.ico` was replaced, and `BRAND.assets.monogram` → approved path. |
| `/favicon.ico` (local production build) | **HTTP 200**, `image/x-icon`, 10,542 B, matches the new file |
| `/assets/brand/cademyx-monogram.png` | **HTTP 200**, `image/png`, 246,276 B: local build ✅, live `https://cademyx.com` ✅ |
| `og:image` / `twitter:image` on all 134 sitemap pages (local production build, raw `<head>`) | No old monogram. Fallback is `og.png` (new shield); the rest are page-specific images. |
| Icon links on all 134 pages | `icon`, `shortcut icon` and `apple-touch-icon` all = `/assets/favicon.png` (new monogram). No page links `favicon.ico`. |
| TypeScript / ESLint / production build | ✅ `tsc` exit 0 · `eslint` exit 0 · `next build` exit 0 (145 pages) |
| **Main logo and declared favicon unchanged** | ✅ `logo.png`, `logo-white.png` and `assets/favicon.png` are byte-identical to before. Header, footer and mobile-menu logo code is untouched. Icon declarations in `layout.tsx` are untouched. Only the legacy `/favicon.ico` changed, on instruction. |

No Git operations were performed.
