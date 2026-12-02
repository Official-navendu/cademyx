# CademyX: AI Search Readiness

**Date:** 3 December 2026 · **Site:** https://cademyx.com
**Scope:** how ChatGPT search, Perplexity, Bing Copilot, Google AI features and similar systems can find, read and cite CademyX, and what you control.

**Limitation:** no robots rule, file or markup can guarantee that an AI system will mention or cite CademyX. Everything below removes technical barriers and makes the published facts easy to read. Visibility then depends on each system's own crawling, ranking and choices.

## 1. Search crawlers vs training crawlers

There are two kinds of AI-related crawlers, and they do different jobs:

| Kind | What it does | Effect of blocking it |
|---|---|---|
| **Search / answer crawlers** | Fetch pages so they can be shown or cited, usually with a link, in search results and AI answers. | The site **disappears from that product's answers and search results**. |
| **Training crawlers** | Collect pages to train future AI models. They don't produce links or traffic directly. | Your content isn't used for that company's model training. **Search and answer visibility is unaffected.** |

### Current policy in `robots.txt` (`src/app/robots.ts`)

**Group 1: search and answer crawlers, always allowed** (`Allow: /`, `Disallow: /api/`)

| User agent | Operator, purpose |
|---|---|
| Googlebot | Google Search, including AI Overviews and AI Mode, which use the normal Search index |
| Bingbot | Bing Search; also the index behind Microsoft Copilot answers |
| OAI-SearchBot | OpenAI, ChatGPT search results |
| ChatGPT-User | OpenAI, pages fetched when a ChatGPT user asks about them |
| PerplexityBot, Perplexity-User | Perplexity answers and user-requested fetches |
| Claude-SearchBot, Claude-User | Anthropic, Claude search and user-requested fetches |
| Applebot | Apple, Siri and Spotlight suggestions |
| DuckDuckBot | DuckDuckGo |

**Group 2: AI training crawlers, owner's choice** (default: allowed, `Disallow: /api/`)

| User agent | Operator, purpose |
|---|---|
| GPTBot | OpenAI, model training. Kept **separate from OAI-SearchBot**, as you asked. |
| Google-Extended | Google, Gemini model training. This is a robots token, not a separate crawler; Googlebot honours it. Blocking it does **not** affect Google Search. |
| CCBot | Common Crawl, a public dataset widely used to train models |
| ClaudeBot, anthropic-ai | Anthropic, model training |
| Applebot-Extended | Apple, AI training. Blocking it does not affect Applebot search. |
| meta-externalagent | Meta, AI training |
| Bytespider | ByteDance, AI training |
| Amazonbot | Amazon |

**Group 3: everyone else** (`*`): allowed, with `/api/` disallowed. This is the same as before.

**The default keeps current behaviour.** Before this change, everything was allowed, and it still is. Nothing becomes newly blocked without your decision.

### How to block training crawlers only

In Vercel, open **Project → Settings → Environment Variables**, add `AI_TRAINING_CRAWLERS` = `disallow` (Production) and redeploy. Group 2 then becomes `Disallow: /`, while groups 1 and 3 are unchanged. Remove the variable to allow training again.

**Trade-off for you to decide:**
- **Allowing training** may help models "know" CademyX by name.
- **Blocking it** keeps your content out of training sets.

Either way, being cited in AI *search* answers depends on group 1, which stays open.

`robots.txt` is a request, not enforcement: reputable crawlers honour it, and bad actors ignore it.

## 2. `/llms.txt`

- **What:** a Markdown index at `https://cademyx.com/llms.txt`, following the llmstxt.org proposal. It gives AI tools a short, clean summary of the site and its most useful pages.
- **How:** generated at build time by `src/app/llms.txt/route.ts` from the same data the pages use: `BRAND`, `CONTACT_INFO`, the categories, doctorate and certification programs, and blog posts. When that data changes, llms.txt updates with the next deployment. There is no second copy to keep in sync.

**Contents (verified facts only):**

- **Name and description:** taken from `BRAND.description`.
- **Positioning statement:** what CademyX is, and that it doesn't itself operate as a university or degree-awarding institution, awards no degrees and guarantees no admission. This wording matches the published Terms and Conditions.
- **Links:**
  - key pages: Home, About, Programs, Schedule a consultation, Contact, Blog
  - all 15 program categories with their one-line descriptions
  - 3 doctorate guidance pages and 4 certification guidance pages
  - the published guide
- **Contact:** email, phone/WhatsApp and address.
- **Optional:** the sitemap, which covers all 109 program pages, and the legal pages.

**Deliberately left out:**
- Business hours, because the footer and the legal pages disagree (see the main report).
- Testimonials, rankings, success rates, accreditation claims and anything else not stated on the site.

**Verified (local production build):** HTTP 200, `text/plain; charset=utf-8`, 63 lines, 34 links, and every link resolves to a 200 page. It is **not live yet**: production returns 404 until the next deployment.

**Limits:** llms.txt is a voluntary convention. No major search or AI company has committed to using it. It is harmless and cheap to maintain, but don't expect it to change rankings or citations on its own.

## 3. Can AI crawlers read the content?

Tested by fetching all 136 pages with the OAI-SearchBot, PerplexityBot, GPTBot, Bingbot and Googlebot user agents, with no JavaScript executed, the way most AI crawlers fetch:

| Check | Result |
|---|---|
| Access | 200 on all 136 pages for every bot. No bot-specific blocking at the Vercel edge. |
| Same content for every bot | ✅ Identical title, canonical, robots and text for all five, so there's no cloaking. |
| Title and meta description in raw HTML | ✅ 136/136 |
| H1 in raw HTML | ✅ 135/136 (`/thank-you`, which is noindex, has none) |
| Body text in raw HTML | ✅ **Home, About, Contact, Schedule a consultation, Blog, legal pages and the blog post:** text sits inside `<main>` in reading order. ⚠️ **109 program pages, 15 category pages and `/programs`:** the full text *is* in the HTML, but after the footer inside a `hidden` streaming container. JavaScript moves it into `<main>`. Google and Bing render JS, so they're unaffected. A non-JS AI crawler still gets the words, but out of order, which may lower its confidence. The cause and the recommended separate fix are in the main report, Phase 9. |
| Structured data | ✅ Organization (all pages), WebSite, AboutPage, ContactPage, BreadcrumbList, Service (program guidance) and BlogPosting. 0 JSON parse errors. AI systems that read JSON-LD get the same facts as the visible page. |
| Facts consistent across HTML, schema and llms.txt | ✅ Name, URL, email, phone, address and social profiles. ⚠️ Business hours are inconsistent; owner to resolve. |

## 4. Content that AI answers can quote (no artificial content was added)

AI answers tend to cite pages that state clear, specific facts in plain sentences. What already helps:

- Program pages that state eligibility, duration and format.
- The doctorate pages, which explain the process step by step.
- The Terms, which clearly say what CademyX is and isn't.

I **did not** add FAQ blocks, keyword lists, or AI-targeted copy written to game answers. That would conflict with your "no artificial FAQs or keyword stuffing" instruction and with Google's spam policies.

**Improvements that need your knowledge** (see the main report, Phase 8):
1. More guides that answer real questions students ask you, in your own words.
2. Unique, specific descriptions for the templated program pages.
3. Named advisors and their real credentials, and how a consultation works, fees included, if you choose to publish them.
4. Real, consented testimonials to replace the homepage placeholders, or remove the placeholders. AI systems may quote visible testimonials as fact.
5. Correct the program/category mismatches (for example MBBS under Management & Business). AI systems describe the site the way the data presents it.

## 5. Platform-specific checklist (owner)

| Platform | What makes CademyX eligible | Status |
|---|---|---|
| **Google AI Overviews / AI Mode** | Being indexed in Google Search. There is no separate opt-in. | Pending: verify GSC, submit the sitemap, wait for indexing. |
| **Microsoft Copilot / Bing** | Being indexed in Bing. | Pending: add the site to Bing Webmaster Tools (import from GSC), submit the sitemap, run `npm run indexnow` after deploy. |
| **ChatGPT search** | OAI-SearchBot allowed (✅ done). OpenAI also uses Bing results. | Allowed. Inclusion depends on OpenAI's crawling. |
| **Perplexity** | PerplexityBot allowed (✅ done). | Allowed. Inclusion depends on Perplexity. |
| **Claude** | Claude-SearchBot and Claude-User allowed (✅ done). | Allowed. |
| **Brand entity** (all of the above) | The same name, logo, address, phone and website link on the site, Google Business Profile (if applicable), LinkedIn, Facebook, Instagram and X. | Site side is done. Check each external profile links to `https://cademyx.com`. |

**How to see whether it's working, after deployment:**
- **Search Console:** Performance and Pages reports. AI Overviews traffic is counted in Search.
- **Bing Webmaster:** Search Performance and URL Inspection.
- **Referrals:** in your analytics, look for `chatgpt.com`, `perplexity.ai` and `copilot.microsoft.com`.
- **Crawler activity:** server or Vercel logs show user agents such as OAI-SearchBot and PerplexityBot fetching pages.

None of these have been checked in this work, because they need your accounts and time after deployment.
