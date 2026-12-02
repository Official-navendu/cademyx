# CademyX — Website-Wide SEO Audit & Implementation Report

**Site:** https://cademyx.com · **Audit date:** 2 December 2026 · **Stack:** Next.js 16.4.6 (App Router, Cache Components, Partial Prefetching, Turbopack)

**Method.** Every route was found from the file-system routes, `generateStaticParams`, the generated sitemap and the internal links on each crawled page. The production build (`next build` + `next start`) was then crawled with a Googlebot user agent. All values in this report come from the **rendered HTML after the fixes**, not from the source code. The baseline crawl ran before any change, so the before/after figures below are measured, not estimated.

The full page-wise data (23+ columns, one row for every URL, with exact H2/H3 lists) is in **[`seo-page-report.csv`](seo-page-report.csv)**.

---

## A. Executive Summary

| Metric | Before | After |
|---|---|---|
| Routes discovered (crawlable HTML pages) | 136 | 136 |
| Public pages | 136 | 136 |
| Indexable pages (all in sitemap) | 134 | 134 |
| Non-indexable pages (`noindex`) | 2 (`/thank-you`, `/cookie-preferences`) | 2 |
| Pages with missing title | 0 | 0 |
| Indexable pages with title outside 30–60 chars | 11 | **0** (range 40–60) |
| Duplicate titles / duplicate descriptions | 0 / 0 | 0 / 0 |
| Pages with missing meta description | 0 | 0 |
| Descriptions cut off mid-sentence ("…") | 122 | **0** (range 123–160 on indexable pages) |
| Pages with missing canonical | 0 | 0 |
| Pages with missing OG / Twitter metadata | 0 | 0 |
| Pages missing an H1 in server HTML | 1 (`/thank-you`, noindex, client-rendered) | 1 (unchanged, noindex) |
| Pages with multiple H1 | 0 | 0 |
| Images missing `alt` (796 `<img>` across 136 pages) | 0 | 0 |
| Broken internal links | 0 | 0 |
| Orphan pages (sitemap URL with no inbound link) | 0 | 0 |
| Unknown slugs returning soft-404 (HTTP 200) | 3 route families | **0** (real HTTP 404) |
| Program pages declaring CademyX as the degree *provider* in schema | 109 | **0** |
| Program pages with `og:type=article` (wrong type) | 109 | 0 |
| Static pages whose main content was streamed after the footer | 9 | **0** |
| Sitemap | 200, valid XML, 134 URLs | 200, valid XML, 134 URLs |
| robots.txt | 200, valid | 200, valid |
| Lighthouse SEO (5 key pages, mobile) | — | **100 / 100 on all 5** |

**Critical issues found and fixed**

1. **Soft-404s.** `/programs/<anything>`, `/blog/<anything>` and `/program-categories/<anything>` returned **HTTP 200** with `noindex`. This happens because, with Cache Components, the page shell is sent before `notFound()` runs. Fixed with `src/proxy.ts`, which checks the slug before rendering and returns a real **404**.
2. **Inaccurate structured data.** All 109 program pages emitted `EducationalOccupationalProgram` with **CademyX as the provider**. That conflicts with the site's own Terms ("CademyX does not itself operate as a university, degree-awarding institution…"). It also had an invalid `timeToComplete` ("3 Years" is not ISO-8601). This was replaced with a `Service` ("BBA Admission Guidance", provided by CademyX) plus `BreadcrumbList`.
3. **Page content streamed after the footer.** A root `loading.tsx` wrapped every page in a Suspense boundary. Because of that, each static page's real content (H1 and everything else) was sent in a hidden `<div hidden id="S:0">` placed after the footer, and only moved into place by inline JavaScript. Removing it puts content inline in source order on all static pages (`/`, `/about`, `/contact`, `/blog`, legal pages, and so on).
4. **122 meta descriptions were cut off mid-sentence** (auto-truncated with "…"). They were replaced with complete, page-specific descriptions.
5. **11 titles were too short or too long** (for example "LLM (Law) | CademyX" at 19 chars, or "B.P.Ed. (subject to eligibility) (Computer Science & IT) | CademyX" at 66). These are now intent-led and 40–60 chars.

**Pending issues (need owner action):** see section D. The most important are the **www.cademyx.com TLS certificate error**, the **Search Console verification code**, the **program → category mismatches in the data**, and **testimonials that need verification**.

---

## Files changed

| File | Change |
|---|---|
| `src/lib/metadata.ts` | Added `getSiteUrl`, `absoluteUrl`, `firstThatFits`, `composeDescription`, `getProgramSeo`, `getCategorySeo`. `og:locale` → `en_IN`. Real OG default dimensions (1672×941). `article:published_time` support. Removed per-page `icons` (they are now inherited from the layout). |
| `src/lib/schema.ts` | `buildOrganizationJsonLd` (moved out of the layout; `Organization`, not `EducationalOrganization`, with the unverified `legalName: "CademyX."` removed), `buildProgramServiceJsonLd`, `jsonLdString` (escapes `<`), `WebSite.inLanguage`. Removed `buildFaqJsonLd`. |
| `src/proxy.ts` (new) | Returns HTTP 404 for unknown program, blog and category slugs. |
| `src/app/loading.tsx` (deleted) | Removed so static page content renders inline (see the trade-off in C.7). |
| `src/app/layout.tsx` | Uses the shared Organization schema, `lang="en-IN"`, correct OG image dimensions. |
| `src/app/programs/[slug]/page.tsx` | New title and description formula. Service + BreadcrumbList schema that mirrors the visible breadcrumb. `og:type=website`. |
| `src/app/program-categories/[categorySlug]/page.tsx` | New title, description and keywords. |
| `src/app/blog/[slug]/page.tsx`, `src/data/blog.ts`, `src/types/blog.ts` | Optional `seoTitle`, `seoDescription` and `keywords` per post. `article:published_time`. Author URL in BlogPosting. |
| `src/app/schedule-a-consultation/page.tsx` | FAQPage JSON-LD removed (see C.4). |
| `src/app/privacy-policy`, `terms-and-conditions`, `cookie-policy` | Longer, descriptive titles. Decorative 20%-opacity background image set to `alt=""`. Cookie policy keywords added. |
| `src/app/blog/page.tsx` | "1 Publication Available" now computed from the data. |
| `src/app/page.tsx` | Keyword order (primary is `academic guidance`). |
| All pages with JSON-LD | `JSON.stringify` → `jsonLdString` (prevents `</script>` injection from content). |

No visual design, layout, colour, copy of legal pages, PDF-sourced program content, forms, Resend, Calendly or navigation was changed.

---

## B. Page-Wise SEO Report

### B.1 Compact table — every URL

Columns that are identical on every page are omitted here and listed once:
- **Canonical** = the page URL itself.
- **OG title / description** = SEO title / description.
- **Twitter** = `summary_large_image` with title, description, image and image:alt.
- **Image alt** = complete on every page.
- **Organization** JSON-LD is on every page.

Full values for every column are in the CSV.

| # | URL | Status | Index | SEO Title (len) | Meta Description (len) | Primary Keyword | H1 | Schema | OG Image | SEO Status |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | / | 200 | Index | CademyX — Academic Guidance & Program Advisory (46) | Discover the right academic programs, evaluate university pathways, and move forward with confidence through CademyX personalized educational guidance. (151) | academic guidance | Shape Your Academic Future With Clarity and Confidence. | Organization, WebSite | /assets/og.png | Pass |
| 2 | /programs | 200 | Index | Academic Programs & Professional Pathways \| CademyX (51) | Explore CademyX’s academic portfolio across 15 subject disciplines, 3 doctorate pathways, and 4 technical certifications with personalized advisory guidance. (157) | CademyX programs | Academic Programs & Professional Pathways | Organization, BreadcrumbList | /assets/images/hero/programs-hero.jpg | Pass |
| 3 | /about | 200 | Index | About CademyX — Academic Mission & Advisory Values (50) | Learn about CademyX’s educational philosophy, commitment to scholarly integrity, and personalized academic advisory methodology for students and professionals. (159) | about CademyX | Empowering Candidates to Make Informed Educational Decisions | Organization, BreadcrumbList | /assets/images/hero/about-hero.jpg | Pass |
| 4 | /contact | 200 | Index | Contact CademyX — Academic Advisory & Support (45) | Connect with CademyX educational mentors. Schedule a diagnostic consultation to discuss university admissions, research tracks, or academic planning. (149) | contact CademyX | Speak with an Academic Advisor Regarding Your Educational Pathway | Organization, BreadcrumbList | /assets/images/hero/contact-hero.jpg | Pass |
| 5 | /schedule-a-consultation | 200 | Index | Schedule a 1-on-1 Academic Consultation \| CademyX (49) | Book a 1-on-1 academic consultation with CademyX advisors via Calendly for degree selection, profile evaluation, and structured admission planning. (147) | schedule academic consultation | Schedule Your Dedicated 1-on-1 Academic Consultation | Organization, BreadcrumbList | /assets/images/hero/consultation-hero.jpg | Pass |
| 6 | /blog | 200 | Index | Academic Insights & Guidance Journal \| CademyX (46) | Explore authoritative editorial perspectives on higher education trajectories, degree selection criteria, and strategic academic milestones. (140) | CademyX blog | Scholarly Analysis, Educational Trends, and Academic Guidance | Organization, BreadcrumbList | /assets/images/hero/blog-hero.jpg | Pass |
| 7 | /privacy-policy | 200 | Index | Privacy Policy — How CademyX Protects Your Data (47) | Read the CademyX Privacy Policy explaining how we collect, use, store, and protect your personal information under applicable Indian data protection laws. (154) | CademyX privacy policy | Privacy Policy | Organization | /assets/og.png | Pass |
| 8 | /terms-and-conditions | 200 | Index | Terms & Conditions for CademyX Academic Guidance Services (57) | Read the CademyX Terms & Conditions governing website access, academic guidance services, payments, refunds, institutional independence, and user duties. (153) | CademyX terms and conditions | Terms & Conditions | Organization | /assets/og.png | Pass |
| 9 | /cookie-policy | 200 | Index | Cookie Policy — How CademyX Uses Cookies & Your Choices (55) | Learn how CademyX uses essential and optional cookies, inspect our complete cookie inventory table, and manage your cookie consent preferences. (143) | CademyX cookie policy | Cookie Policy | Organization | /assets/og.png | Pass |
| 10 | /program-categories/management-business | 200 | Index | Management & Business Degree Programs \| CademyX (47) | Explore Management & Business programs with CademyX, covering executive leadership, corporate strategy, agile governance, and global enterprise operations. (155) | Management & Business programs | Management & Business | Organization, BreadcrumbList | /assets/images/programs/program-mba.jpg | Pass |
| 11 | /program-categories/computer-science-it | 200 | Index | Computer Science & IT Degree Programs \| CademyX (47) | Explore Computer Science & IT programs with CademyX, covering software engineering, distributed computing, database systems, and enterprise cloud architecture. (159) | Computer Science & IT programs | Computer Science & IT | Organization, BreadcrumbList | /assets/images/programs/program-m-sc-computer-science.jpg | Pass |
| 12 | /program-categories/artificial-intelligence | 200 | Index | Artificial Intelligence Degree Programs \| CademyX (49) | Artificial Intelligence programs with CademyX: machine learning algorithms, deep neural networks, computer vision, and generative foundation models. (148) | Artificial Intelligence programs | Artificial Intelligence | Organization, BreadcrumbList | /assets/images/programs/program-m-sc-ai.jpg | Pass |
| 13 | /program-categories/data-science-analytics | 200 | Index | Data Science & Analytics Degree Programs \| CademyX (50) | Data Science & Analytics programs with CademyX: statistical inference, big data architectures, predictive algorithms, and quantitative visualization. (149) | Data Science & Analytics programs | Data Science & Analytics | Organization, BreadcrumbList | /assets/images/programs/program-m-sc-data-science.jpg | Pass |
| 14 | /program-categories/commerce-finance | 200 | Index | Commerce & Finance Programs & Admission Guidance \| CademyX (58) | Explore Commerce & Finance programs with CademyX, covering financial engineering, forensic accounting, capital markets, and corporate valuation. (144) | Commerce & Finance programs | Commerce & Finance | Organization, BreadcrumbList | /assets/images/programs/program-m-sc-finance.jpg | Pass |
| 15 | /program-categories/business-analytics | 200 | Index | Business Analytics Programs & Admission Guidance \| CademyX (58) | Explore Business Analytics programs with CademyX, covering commercial metrics, descriptive & predictive analytics, executive dashboards, and decision science. (158) | Business Analytics programs | Business Analytics | Organization, BreadcrumbList | /assets/images/programs/program-business-analytics.jpg | Pass |
| 16 | /program-categories/economics | 200 | Index | Economics Degree Programs & Admission Guidance \| CademyX (56) | Explore Economics programs with CademyX, covering econometrics, public policy, microeconomic theory, and macroeconomic monetary systems. Get admission guidance. (160) | Economics programs | Economics | Organization, BreadcrumbList | /assets/images/programs/program-ma-economics.jpg | Pass |
| 17 | /program-categories/psychology | 200 | Index | Psychology Degree Programs & Admission Guidance \| CademyX (57) | Explore Psychology programs with CademyX, covering cognitive psychology, clinical counseling, psychometrics, and organizational behavior. (137) | Psychology programs | Psychology | Organization, BreadcrumbList | /assets/images/programs/program-ma-psychology.jpg | Pass |
| 18 | /program-categories/digital-marketing | 200 | Index | Digital Marketing Programs & Admission Guidance \| CademyX (57) | Explore Digital Marketing programs with CademyX, covering performance advertising, marketing attribution, conversion rate optimization, and brand equity. (153) | Digital Marketing programs | Digital Marketing | Organization, BreadcrumbList | /assets/images/programs/program-digital-marketing.jpg | Pass |
| 19 | /program-categories/cybersecurity | 200 | Index | Cybersecurity Degree Programs & Admission Guidance \| CademyX (60) | Explore Cybersecurity programs with CademyX, covering network defense, threat intelligence, security architecture, and incident response. (137) | Cybersecurity programs | Cybersecurity | Organization, BreadcrumbList | /assets/images/hero/programs/master-cyber-security.jpg | Pass |
| 20 | /program-categories/engineering-technology | 200 | Index | Engineering & Technology Degree Programs \| CademyX (50) | Engineering & Technology programs with CademyX: hardware-software co-design, advanced algorithms, telecommunications, and industrial automation. (144) | Engineering & Technology programs | Engineering & Technology | Organization, BreadcrumbList | /assets/images/programs/program-m-tech.jpg | Pass |
| 21 | /program-categories/law | 200 | Index | Law Degree Programs & Admission Guidance \| CademyX (50) | Explore Law programs with CademyX, covering corporate law, constitutional jurisprudence, intellectual property, and international arbitration. (142) | Law programs | Law | Organization, BreadcrumbList | /assets/images/programs/program-llm.jpg | Pass |
| 22 | /program-categories/media-communication | 200 | Index | Media & Communication Degree Programs \| CademyX (47) | Media & Communication programs with CademyX: broadcast journalism, investigative reporting, digital media production, and corporate communication. (146) | Media & Communication programs | Media & Communication | Organization, BreadcrumbList | /assets/images/programs/program-ma-journalism.jpg | Pass |
| 23 | /program-categories/design-creative-technology | 200 | Index | Design & Creative Technology Degree Programs \| CademyX (54) | Explore Design & Creative Technology programs with CademyX, covering user experience design, industrial product design, visual branding, and interactive media. (159) | Design & Creative Technology programs | Design & Creative Technology | Organization, BreadcrumbList | /assets/images/programs/program-masters-in-design.jpg | Pass |
| 24 | /program-categories/hospitality-tourism | 200 | Index | Hospitality & Tourism Degree Programs \| CademyX (47) | Hospitality & Tourism programs with CademyX: hotel administration, international travel management, event planning, and luxury resort operations. (145) | Hospitality & Tourism programs | Hospitality & Tourism | Organization, BreadcrumbList | /assets/images/programs/program-masters-in-hotel-management.jpg | Pass |
| 25 | /programs/bba | 200 | Index | BBA Admission Guidance & Eligibility \| CademyX (46) | Bachelor of Business Administration building fundamental corporate leadership. Get BBA eligibility, university selection and admission guidance from CademyX. (157) | BBA | BBA | Organization, Service, BreadcrumbList | /assets/images/hero/programs/mba-ai-automation.jpg | Pass |
| 26 | /programs/bms | 200 | Index | BMS Admission Guidance & Eligibility \| CademyX (46) | Bachelor of Management Studies with emphasis on analytical organizational decision-making. Get BMS eligibility and admission guidance from CademyX. (147) | BMS | BMS | Organization, Service, BreadcrumbList | /assets/images/hero/programs/mba-ai-automation.jpg | Pass |
| 27 | /programs/bbm | 200 | Index | BBM Admission Guidance & Eligibility \| CademyX (46) | Bachelor of Business Management covering operations, human resources, and marketing. Get BBM eligibility and admission guidance from CademyX. (141) | BBM | BBM | Organization, Service, BreadcrumbList | /assets/images/hero/programs/mba-ai-automation.jpg | Pass |
| 28 | /programs/integrated-bba-mba | 200 | Index | Integrated BBA + MBA Admission Guidance \| CademyX (49) | Comprehensive 5-year dual-degree pathway seamlessly bridging undergrad and executive management. Get Integrated BBA + MBA admission guidance from CademyX. (154) | Integrated BBA + MBA | Integrated BBA + MBA | Organization, Service, BreadcrumbList | /assets/images/hero/programs/mba-ai-automation.jpg | Pass |
| 29 | /programs/b-com | 200 | Index | B.Com Admission Guidance & Eligibility \| CademyX (48) | Bachelor of Commerce providing fundamental financial accounting and mercantile law knowledge. Get B.Com eligibility and admission guidance from CademyX. (152) | B.Com | B.Com | Organization, Service, BreadcrumbList | /assets/images/programs/global-admissions-mastery.png | Warning: OG image 800x600 (<1200px wide) |
| 30 | /programs/b-com-hons | 200 | Index | B.Com (Hons.) Admission Guidance & Eligibility \| CademyX (56) | Honours-level commerce degree with intensive training in auditing, corporate finance, and taxation. Get B.Com (Hons.) admission guidance from CademyX. (150) | B.Com (Hons.) | B.Com (Hons.) | Organization, Service, BreadcrumbList | /assets/images/programs/global-admissions-mastery.png | Warning: OG image 800x600 (<1200px wide) |
| 31 | /programs/b-com-accounting-finance | 200 | Index | B.Com Accounting & Finance Admission Guidance \| CademyX (55) | Specialized commerce curriculum centered on forensic accounting, cost auditing, and corporate finance. Admission guidance by CademyX. (133) | B.Com Accounting & Finance | B.Com Accounting & Finance | Organization, Service, BreadcrumbList | /assets/images/programs/global-admissions-mastery.png | Warning: OG image 800x600 (<1200px wide) |
| 32 | /programs/b-com-banking-insurance | 200 | Index | B.Com Banking & Insurance Admission Guidance \| CademyX (54) | Targeted undergraduate track for retail banking, credit underwriting, and actuarial insurance. Get B.Com Banking & Insurance admission guidance from CademyX. (157) | B.Com Banking & Insurance | B.Com Banking & Insurance | Organization, Service, BreadcrumbList | /assets/images/programs/global-admissions-mastery.png | Warning: OG image 800x600 (<1200px wide) |
| 33 | /programs/bca | 200 | Index | BCA Admission Guidance & Eligibility \| CademyX (46) | Bachelor of Computer Applications focusing on software programming, web stacks, and databases. Get BCA eligibility and admission guidance from CademyX. (151) | BCA | BCA | Organization, Service, BreadcrumbList | /assets/images/hero/programs/cloud-computing-devops.webp | Warning: OG image 800x520 (<1200px wide) |
| 34 | /programs/b-sc-computer-science | 200 | Index | B.Sc. Computer Science Admission Guidance \| CademyX (51) | Foundations of computing theory, data structures, algorithms, and systems architecture. Get B.Sc. Computer Science admission guidance from CademyX. (147) | B.Sc. Computer Science | B.Sc. Computer Science | Organization, Service, BreadcrumbList | /assets/images/hero/programs/cloud-computing-devops.webp | Warning: OG image 800x520 (<1200px wide) |
| 35 | /programs/b-sc-it | 200 | Index | B.Sc. IT Admission Guidance & Eligibility \| CademyX (51) | Information technology systems, cloud networks, database administration, and security. Get B.Sc. IT eligibility and admission guidance from CademyX. (148) | B.Sc. IT | B.Sc. IT | Organization, Service, BreadcrumbList | /assets/images/hero/programs/cloud-computing-devops.webp | Warning: OG image 800x520 (<1200px wide) |
| 36 | /programs/b-sc-data-science | 200 | Index | B.Sc. Data Science Admission Guidance \| CademyX (47) | Undergraduate data science covering Python, predictive statistics, and machine learning pipelines. Get B.Sc. Data Science admission guidance from CademyX. (154) | B.Sc. Data Science | B.Sc. Data Science | Organization, Service, BreadcrumbList | /assets/images/hero/programs/cloud-computing-devops.webp | Warning: OG image 800x520 (<1200px wide) |
| 37 | /programs/b-sc-ai-ml | 200 | Index | B.Sc. AI & ML Admission Guidance & Eligibility \| CademyX (56) | Specialized artificial intelligence track covering neural nets, computer vision, and cognitive computing. Get B.Sc. AI & ML admission guidance from CademyX. (156) | B.Sc. AI & ML | B.Sc. AI & ML | Organization, Service, BreadcrumbList | /assets/images/hero/programs/cloud-computing-devops.webp | Warning: OG image 800x520 (<1200px wide) |
| 38 | /programs/b-tech | 200 | Index | B.Tech Admission Guidance & Eligibility \| CademyX (49) | Bachelor of Technology offering world-class engineering fundamentals and laboratory design. Get B.Tech eligibility and admission guidance from CademyX. (151) | B.Tech | B.Tech | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 39 | /programs/be | 200 | Index | BE Admission Guidance & Eligibility \| CademyX (45) | Bachelor of Engineering focusing on core scientific principles, thermodynamics, and circuit design. Get BE eligibility and admission guidance from CademyX. (155) | BE | BE | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 40 | /programs/b-tech-cse | 200 | Index | B.Tech CSE Admission Guidance & Eligibility \| CademyX (53) | B.Tech in Computer Science & Engineering covering full stack software, operating systems, and clouds. Get B.Tech CSE admission guidance from CademyX. (149) | B.Tech CSE | B.Tech CSE | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 41 | /programs/b-tech-ai-ml | 200 | Index | B.Tech AI & ML Admission Guidance & Eligibility \| CademyX (57) | Four-year engineering degree engineered for applied machine intelligence, deep learning, and robotics. Get B.Tech AI & ML admission guidance from CademyX. (154) | B.Tech AI & ML | B.Tech AI & ML | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 42 | /programs/b-tech-data-science | 200 | Index | B.Tech Data Science Admission Guidance \| CademyX (48) | Big data engineering, distributed computing architectures, and quantitative algorithms. Get B.Tech Data Science eligibility and admission guidance from CademyX. (160) | B.Tech Data Science | B.Tech Data Science | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 43 | /programs/b-sc-mathematics | 200 | Index | B.Sc. Mathematics Admission Guidance & Eligibility \| CademyX (60) | Pure mathematics, calculus, linear algebra, discrete math, and probability models. Get B.Sc. Mathematics eligibility and admission guidance from CademyX. (153) | B.Sc. Mathematics | B.Sc. Mathematics | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 44 | /programs/b-sc-physics | 200 | Index | B.Sc. Physics Admission Guidance & Eligibility \| CademyX (56) | Classical mechanics, quantum basics, electromagnetism, and optics laboratory experiments. Get B.Sc. Physics eligibility and admission guidance from CademyX. (156) | B.Sc. Physics | B.Sc. Physics | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 45 | /programs/b-sc-chemistry | 200 | Index | B.Sc. Chemistry Admission Guidance & Eligibility \| CademyX (58) | Organic synthesis, inorganic compounds, physical chemistry, and qualitative laboratory testing. Get B.Sc. Chemistry admission guidance from CademyX. (148) | B.Sc. Chemistry | B.Sc. Chemistry | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 46 | /programs/b-sc-biotechnology | 200 | Index | B.Sc. Biotechnology Admission Guidance \| CademyX (48) | Cell biology, microbiology, genetics, and biotechnology laboratory practices. Get B.Sc. Biotechnology eligibility and admission guidance from CademyX. (150) | B.Sc. Biotechnology | B.Sc. Biotechnology | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 47 | /programs/b-sc-microbiology | 200 | Index | B.Sc. Microbiology Admission Guidance \| CademyX (47) | Bacteriology, virology, immunology, and clinical microbiology diagnostics. Get B.Sc. Microbiology eligibility and admission guidance from CademyX. (146) | B.Sc. Microbiology | B.Sc. Microbiology | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 48 | /programs/ba | 200 | Index | BA Admission Guidance & Eligibility \| CademyX (45) | Bachelor of Arts offering broad interdisciplinary foundations across liberal arts and social sciences. Get BA eligibility and admission guidance from CademyX. (158) | BA | BA | Organization, Service, BreadcrumbList | /assets/images/programs/leadership-humanities-colloquium.png | Warning: OG image 800x600 (<1200px wide) |
| 49 | /programs/ba-english | 200 | Index | BA English Admission Guidance & Eligibility \| CademyX (53) | English literature, critical writing, rhetoric, and cultural textual analysis. Get BA English eligibility and admission guidance from CademyX. (142) | BA English | BA English | Organization, Service, BreadcrumbList | /assets/images/programs/leadership-humanities-colloquium.png | Warning: OG image 800x600 (<1200px wide) |
| 50 | /programs/ba-psychology | 200 | Index | BA Psychology Admission Guidance & Eligibility \| CademyX (56) | Human cognition, developmental psychology, social behavior, and introductory counseling. Get BA Psychology eligibility and admission guidance from CademyX. (155) | BA Psychology | BA Psychology | Organization, Service, BreadcrumbList | /assets/images/programs/leadership-humanities-colloquium.png | Warning: OG image 800x600 (<1200px wide) |
| 51 | /programs/ba-economics | 200 | Index | BA Economics Admission Guidance & Eligibility \| CademyX (55) | Micro and macro economics, quantitative methods, banking, and public finance. Get BA Economics eligibility and admission guidance from CademyX. (143) | BA Economics | BA Economics | Organization, Service, BreadcrumbList | /assets/images/programs/leadership-humanities-colloquium.png | Warning: OG image 800x600 (<1200px wide) |
| 52 | /programs/ba-political-science | 200 | Index | BA Political Science Admission Guidance \| CademyX (49) | Political theory, constitutional frameworks, international relations, and public governance. Get BA Political Science admission guidance from CademyX. (150) | BA Political Science | BA Political Science | Organization, Service, BreadcrumbList | /assets/images/programs/leadership-humanities-colloquium.png | Warning: OG image 800x600 (<1200px wide) |
| 53 | /programs/ba-sociology | 200 | Index | BA Sociology Admission Guidance & Eligibility \| CademyX (55) | Social institutions, cultural anthropology, stratification, and social research methods. Get BA Sociology eligibility and admission guidance from CademyX. (154) | BA Sociology | BA Sociology | Organization, Service, BreadcrumbList | /assets/images/programs/leadership-humanities-colloquium.png | Warning: OG image 800x600 (<1200px wide) |
| 54 | /programs/mbbs | 200 | Index | MBBS Admission Guidance & Eligibility \| CademyX (47) | Bachelor of Medicine and Bachelor of Surgery providing comprehensive medical training and clinical rotations. Get MBBS admission guidance from CademyX. (151) | MBBS | MBBS | Organization, Service, BreadcrumbList | /assets/images/hero/about-hero.jpg | Pass |
| 55 | /programs/bds | 200 | Index | BDS Admission Guidance & Eligibility \| CademyX (46) | Bachelor of Dental Surgery preparing students for dental clinical practice and oral surgery. Get BDS eligibility and admission guidance from CademyX. (149) | BDS | BDS | Organization, Service, BreadcrumbList | /assets/images/hero/about-hero.jpg | Pass |
| 56 | /programs/b-sc-nursing | 200 | Index | B.Sc. Nursing Admission Guidance & Eligibility \| CademyX (56) | Professional clinical nursing, patient care management, pharmacology, and hospital protocols. Get B.Sc. Nursing eligibility and admission guidance from CademyX. (160) | B.Sc. Nursing | B.Sc. Nursing | Organization, Service, BreadcrumbList | /assets/images/hero/about-hero.jpg | Pass |
| 57 | /programs/b-pharm | 200 | Index | B.Pharm Admission Guidance & Eligibility \| CademyX (50) | Bachelor of Pharmacy covering pharmaceutical chemistry, medicinal pharmacology, and drug formulation. Get B.Pharm admission guidance from CademyX. (146) | B.Pharm | B.Pharm | Organization, Service, BreadcrumbList | /assets/images/hero/about-hero.jpg | Pass |
| 58 | /programs/bpt | 200 | Index | BPT Admission Guidance & Eligibility \| CademyX (46) | Bachelor of Physiotherapy covering rehabilitation, kinesiology, and musculoskeletal therapy. Get BPT eligibility and admission guidance from CademyX. (149) | BPT | BPT | Organization, Service, BreadcrumbList | /assets/images/hero/about-hero.jpg | Pass |
| 59 | /programs/bmlt | 200 | Index | BMLT Admission Guidance & Eligibility \| CademyX (47) | Bachelor in Medical Laboratory Technology for diagnostic pathology, hematology, and biochemistry. Get BMLT eligibility and admission guidance from CademyX. (155) | BMLT | BMLT | Organization, Service, BreadcrumbList | /assets/images/hero/about-hero.jpg | Pass |
| 60 | /programs/bachelor-of-optometry | 200 | Index | Bachelor of Optometry Admission Guidance \| CademyX (50) | Ophthalmic optics, vision therapy, ocular diagnostics, and refractive correction. Get Bachelor of Optometry eligibility and admission guidance from CademyX. (156) | Bachelor of Optometry | Bachelor of Optometry | Organization, Service, BreadcrumbList | /assets/images/hero/about-hero.jpg | Pass |
| 61 | /programs/ba-llb | 200 | Index | BA LLB Admission Guidance & Eligibility \| CademyX (49) | Integrated 5-year undergraduate law degree blending humanities, sociology, and criminal/civil jurisprudence. Get BA LLB admission guidance from CademyX. (152) | BA LLB | BA LLB | Organization, Service, BreadcrumbList | /assets/images/programs/higher-education-advisory.png | Warning: OG image 800x600 (<1200px wide) |
| 62 | /programs/bba-llb | 200 | Index | BBA LLB Admission Guidance & Eligibility \| CademyX (50) | Integrated law curriculum combining corporate management, finance, and enterprise legal frameworks. Get BBA LLB eligibility and admission guidance from CademyX. (160) | BBA LLB | BBA LLB | Organization, Service, BreadcrumbList | /assets/images/programs/higher-education-advisory.png | Warning: OG image 800x600 (<1200px wide) |
| 63 | /programs/b-com-llb | 200 | Index | B.Com LLB Admission Guidance & Eligibility \| CademyX (52) | Integrated law degree emphasizing corporate taxation, mercantile law, auditing, and financial litigation. Get B.Com LLB admission guidance from CademyX. (152) | B.Com LLB | B.Com LLB | Organization, Service, BreadcrumbList | /assets/images/programs/higher-education-advisory.png | Warning: OG image 800x600 (<1200px wide) |
| 64 | /programs/integrated-law-programs | 200 | Index | 5-Year Integrated Law Programs Admission Guidance \| CademyX (59) | Holistic bar council-approved 5-year integrated law curriculum with moot court and judicial internship. Admission guidance by CademyX. (134) | 5-Year Integrated Law Programs | 5-Year Integrated Law Programs | Organization, Service, BreadcrumbList | /assets/images/programs/higher-education-advisory.png | Warning: OG image 800x600 (<1200px wide) |
| 65 | /programs/b-el-ed | 200 | Index | B.El.Ed. Admission Guidance & Eligibility \| CademyX (51) | Bachelor of Elementary Education preparing educators for foundational primary and elementary schooling. Get B.El.Ed. admission guidance from CademyX. (149) | B.El.Ed. | B.El.Ed. | Organization, Service, BreadcrumbList | /assets/images/programs/academic-honors-accelerator.png | Warning: OG image 800x600 (<1200px wide) |
| 66 | /programs/d-el-ed | 200 | Index | D.El.Ed. Admission Guidance & Eligibility \| CademyX (51) | Diploma in Elementary Education focusing on classroom psychology, pedagogical teaching, and child development. Get D.El.Ed. admission guidance from CademyX. (156) | D.El.Ed. | D.El.Ed. | Organization, Service, BreadcrumbList | /assets/images/programs/academic-honors-accelerator.png | Warning: OG image 800x600 (<1200px wide) |
| 67 | /programs/b-ed | 200 | Index | B.Ed. Admission Guidance & Eligibility \| CademyX (48) | Bachelor of Education preparing graduate candidates for professional secondary and senior secondary teaching. Get B.Ed. admission guidance from CademyX. (152) | B.Ed. (where eligible under applicable rules) | B.Ed. (where eligible under applicable rules) | Organization, Service, BreadcrumbList | /assets/images/programs/academic-honors-accelerator.png | Warning: OG image 800x600 (<1200px wide) |
| 68 | /programs/bjmc | 200 | Index | BJMC Admission Guidance & Eligibility \| CademyX (47) | Bachelor of Journalism and Mass Communication covering reporting, print media, television, and radio. Get BJMC eligibility and admission guidance from CademyX. (159) | BJMC | BJMC | Organization, Service, BreadcrumbList | /assets/images/programs/academic-honors-accelerator.png | Warning: OG image 800x600 (<1200px wide) |
| 69 | /programs/ba-journalism-mass-communication | 200 | Index | BA Journalism & Mass Communication \| CademyX (44) | Comprehensive degree covering news reporting, digital public relations, advertising, and film studies. Admission guidance by CademyX. (133) | BA Journalism & Mass Communication | BA Journalism & Mass Communication | Organization, Service, BreadcrumbList | /assets/images/programs/academic-honors-accelerator.png | Warning: OG image 800x600 (<1200px wide) |
| 70 | /programs/b-des | 200 | Index | B.Des Admission Guidance & Eligibility \| CademyX (48) | Bachelor of Design covering industrial product design, visual branding, and interactive experience design. Get B.Des admission guidance from CademyX. (149) | B.Des | B.Des | Organization, Service, BreadcrumbList | /assets/images/programs/academic-honors-accelerator.png | Warning: OG image 800x600 (<1200px wide) |
| 71 | /programs/bfa | 200 | Index | BFA Admission Guidance & Eligibility \| CademyX (46) | Bachelor of Fine Arts specializing in painting, sculpture, visual arts, and digital illustration. Get BFA eligibility and admission guidance from CademyX. (154) | BFA | BFA | Organization, Service, BreadcrumbList | /assets/images/programs/academic-honors-accelerator.png | Warning: OG image 800x600 (<1200px wide) |
| 72 | /programs/b-sc-animation | 200 | Index | B.Sc. Animation Admission Guidance & Eligibility \| CademyX (58) | 3D animation, VFX visual effects, CGI compositing, and video game character modeling. Get B.Sc. Animation eligibility and admission guidance from CademyX. (154) | B.Sc. Animation | B.Sc. Animation | Organization, Service, BreadcrumbList | /assets/images/programs/academic-honors-accelerator.png | Warning: OG image 800x600 (<1200px wide) |
| 73 | /programs/bhm | 200 | Index | BHM Admission Guidance & Eligibility \| CademyX (46) | Bachelor of Hotel Management covering front office operations, culinary arts, and housekeeping. Get BHM eligibility and admission guidance from CademyX. (152) | BHM | BHM | Organization, Service, BreadcrumbList | /assets/images/programs/global-admissions-mastery.png | Warning: OG image 800x600 (<1200px wide) |
| 74 | /programs/b-sc-hospitality-hotel-administration | 200 | Index | B.Sc. Hospitality & Hotel Administration \| CademyX (50) | Rigorous hotel administration covering revenue management, hospitality law, and resort operations. Admission guidance by CademyX. (129) | B.Sc. Hospitality & Hotel Administration | B.Sc. Hospitality & Hotel Administration | Organization, Service, BreadcrumbList | /assets/images/programs/global-admissions-mastery.png | Warning: OG image 800x600 (<1200px wide); description <130 chars (source copy is short) |
| 75 | /programs/bachelor-of-tourism-management | 200 | Index | Bachelor of Tourism Management Admission Guidance \| CademyX (59) | Global travel marketing, ticketing systems, tour logistics, and destination heritage development. Admission guidance by CademyX. (128) | Bachelor of Tourism Management | Bachelor of Tourism Management | Organization, Service, BreadcrumbList | /assets/images/programs/global-admissions-mastery.png | Warning: OG image 800x600 (<1200px wide); description <130 chars (source copy is short) |
| 76 | /programs/b-arch | 200 | Index | B.Arch Admission Guidance & Eligibility \| CademyX (49) | Council of Architecture approved 5-year degree covering architectural drafting, urban design, and structures. Get B.Arch admission guidance from CademyX. (153) | B.Arch | B.Arch | Organization, Service, BreadcrumbList | /assets/images/hero/programs-hero.jpg | Pass |
| 77 | /programs/b-plan | 200 | Index | B.Plan Admission Guidance & Eligibility \| CademyX (49) | Bachelor of Planning focusing on urban infrastructure, smart city planning, and environmental design. Get B.Plan admission guidance from CademyX. (145) | B.Plan | B.Plan | Organization, Service, BreadcrumbList | /assets/images/hero/programs-hero.jpg | Pass |
| 78 | /programs/bachelor-of-interior-design | 200 | Index | Bachelor of Interior Design Admission Guidance \| CademyX (56) | Interior architectural space planning, furniture design, lighting ergonomics, and 3D CAD visualization. Admission guidance by CademyX. (134) | Bachelor of Interior Design | Bachelor of Interior Design | Organization, Service, BreadcrumbList | /assets/images/hero/programs-hero.jpg | Pass |
| 79 | /programs/b-sc-agriculture | 200 | Index | B.Sc. Agriculture Admission Guidance & Eligibility \| CademyX (60) | Agronomy, soil science, agricultural entomology, plant pathology, and precision farming techniques. Get B.Sc. Agriculture admission guidance from CademyX. (154) | B.Sc. Agriculture | B.Sc. Agriculture | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 80 | /programs/b-sc-horticulture | 200 | Index | B.Sc. Horticulture Admission Guidance \| CademyX (47) | Cultivation of medicinal plants, floriculture, pomology, post-harvest technology, and greenhouse design. Get B.Sc. Horticulture admission guidance from CademyX. (160) | B.Sc. Horticulture | B.Sc. Horticulture | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 81 | /programs/b-sc-forestry | 200 | Index | B.Sc. Forestry Admission Guidance & Eligibility \| CademyX (57) | Forest ecology, silviculture, wildlife conservation, wood science, and environmental management. Get B.Sc. Forestry admission guidance from CademyX. (148) | B.Sc. Forestry | B.Sc. Forestry | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 82 | /programs/b-f-sc-fisheries-science | 200 | Index | B.F.Sc. Fisheries Science Admission Guidance \| CademyX (54) | Aquaculture engineering, fish pathology, marine biology, and aquatic resource conservation. Get B.F.Sc. Fisheries Science admission guidance from CademyX. (154) | B.F.Sc. Fisheries Science | B.F.Sc. Fisheries Science | Organization, Service, BreadcrumbList | /assets/images/programs/stem-research-fellowship.png | Warning: OG image 800x600 (<1200px wide) |
| 83 | /programs/bba-aviation-management | 200 | Index | BBA Aviation Management Admission Guidance \| CademyX (52) | Airport ground handling, airline logistics, passenger traffic management, and civil aviation law. Get BBA Aviation Management admission guidance from CademyX. (158) | BBA Aviation Management | BBA Aviation Management | Organization, Service, BreadcrumbList | /assets/images/programs/global-admissions-mastery.png | Warning: OG image 800x600 (<1200px wide) |
| 84 | /programs/b-sc-aviation | 200 | Index | B.Sc. Aviation Admission Guidance & Eligibility \| CademyX (57) | Aviation aerodynamics, air navigation, meteorological analysis, and aircraft systems technology. Get B.Sc. Aviation admission guidance from CademyX. (148) | B.Sc. Aviation | B.Sc. Aviation | Organization, Service, BreadcrumbList | /assets/images/programs/global-admissions-mastery.png | Warning: OG image 800x600 (<1200px wide) |
| 85 | /programs/commercial-pilot-training-programs | 200 | Index | Commercial Pilot Training programs \| CademyX (44) | DGCA-aligned commercial flight training, instrument rating, multi-engine certification, and simulator hours. Admission guidance by CademyX. (139) | Commercial Pilot Training programs | Commercial Pilot Training programs | Organization, Service, BreadcrumbList | /assets/images/programs/global-admissions-mastery.png | Warning: OG image 800x600 (<1200px wide) |
| 86 | /programs/bachelor-of-physical-education | 200 | Index | Bachelor of Physical Education Admission Guidance \| CademyX (59) | Exercise physiology, sports coaching, athletic training, and physical fitness pedagogy. Get Bachelor of Physical Education admission guidance from CademyX. (155) | Bachelor of Physical Education | Bachelor of Physical Education | Organization, Service, BreadcrumbList | /assets/images/hero/about-hero.jpg | Pass |
| 87 | /programs/b-sc-sports-science | 200 | Index | B.Sc. Sports Science Admission Guidance \| CademyX (49) | Biomechanics, sports nutrition, performance analytics, athletic rehabilitation, and sports psychology. Get B.Sc. Sports Science admission guidance from CademyX. (160) | B.Sc. Sports Science | B.Sc. Sports Science | Organization, Service, BreadcrumbList | /assets/images/hero/about-hero.jpg | Pass |
| 88 | /programs/b-p-ed | 200 | Index | B.P.Ed. Admission Guidance & Eligibility \| CademyX (50) | Professional physical education teacher training covering curriculum delivery, officiating, and sports administration. Admission guidance by CademyX. (149) | B.P.Ed. (subject to eligibility) | B.P.Ed. (subject to eligibility) | Organization, Service, BreadcrumbList | /assets/images/hero/about-hero.jpg | Pass |
| 89 | /programs/mba | 200 | Index | MBA Admission Guidance & Eligibility \| CademyX (46) | Master of Business Administration with global management specialization. Get MBA eligibility, university selection and admission guidance from CademyX. (151) | MBA | MBA | Organization, Service, BreadcrumbList | /assets/images/programs/program-mba.jpg | Pass |
| 90 | /programs/pgdm | 200 | Index | PGDM Admission Guidance & Eligibility \| CademyX (47) | Post Graduate Diploma in Management with industry-focused curriculum. Get PGDM eligibility, university selection and admission guidance from CademyX. (149) | PGDM | PGDM | Organization, Service, BreadcrumbList | /assets/images/programs/program-pgdm.jpg | Pass |
| 91 | /programs/executive-mba | 200 | Index | Executive MBA Admission Guidance & Eligibility \| CademyX (56) | Accelerated master’s program for mid-career and senior executive leaders. Get Executive MBA eligibility and admission guidance from CademyX. (140) | Executive MBA | Executive MBA | Organization, Service, BreadcrumbList | /assets/images/programs/program-executive-mba.jpg | Pass |
| 92 | /programs/m-com | 200 | Index | M.Com Admission Guidance & Eligibility \| CademyX (48) | Master of Commerce emphasizing advanced financial management and taxation. Get M.Com eligibility, university selection and admission guidance from CademyX. (155) | M.Com | M.Com | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-com.jpg | Pass |
| 93 | /programs/m-sc-finance | 200 | Index | M.Sc. Finance Admission Guidance & Eligibility \| CademyX (56) | Quantitative financial modeling, risk analysis, and capital market analytics. Get M.Sc. Finance eligibility and admission guidance from CademyX. (144) | M.Sc. Finance | M.Sc. Finance | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-sc-finance.jpg | Pass |
| 94 | /programs/masters-in-economics | 200 | Index | Master's in Economics Admission Guidance \| CademyX (50) | Advanced microeconomics, macroeconomic theory, and empirical econometrics. Get Master's in Economics eligibility and admission guidance from CademyX. (149) | Master's in Economics | Master's in Economics | Organization, Service, BreadcrumbList | /assets/images/programs/program-masters-in-economics.jpg | Pass |
| 95 | /programs/mca | 200 | Index | MCA Admission Guidance & Eligibility \| CademyX (46) | Master of Computer Applications with comprehensive enterprise software engineering. Get MCA eligibility and admission guidance from CademyX. (140) | MCA | MCA | Organization, Service, BreadcrumbList | /assets/images/programs/program-mca.jpg | Pass |
| 96 | /programs/m-sc-computer-science | 200 | Index | M.Sc. Computer Science Admission Guidance \| CademyX (51) | Theoretical computing, distributed systems, and algorithm complexity. Get M.Sc. Computer Science eligibility and admission guidance from CademyX. (145) | M.Sc. Computer Science | M.Sc. Computer Science | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-sc-computer-science.jpg | Pass |
| 97 | /programs/m-sc-data-science | 200 | Index | M.Sc. Data Science Admission Guidance \| CademyX (47) | Big data pipelines, statistical learning, and predictive machine intelligence. Get M.Sc. Data Science eligibility and admission guidance from CademyX. (150) | M.Sc. Data Science | M.Sc. Data Science | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-sc-data-science.jpg | Pass |
| 98 | /programs/m-sc-ai | 200 | Index | M.Sc. AI Admission Guidance & Eligibility \| CademyX (51) | Artificial intelligence, deep learning architectures, and neural computation. Get M.Sc. AI eligibility and admission guidance from CademyX. (139) | M.Sc. AI | M.Sc. AI | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-sc-ai.jpg | Pass |
| 99 | /programs/m-tech | 200 | Index | M.Tech Admission Guidance & Eligibility \| CademyX (49) | Master of Technology offering deep specialization and technological research. Get M.Tech eligibility, university selection and admission guidance from CademyX. (159) | M.Tech | M.Tech | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-tech.jpg | Pass |
| 100 | /programs/me | 200 | Index | ME Admission Guidance & Eligibility \| CademyX (45) | Master of Engineering emphasizing core engineering mechanics and applied systems. Get ME eligibility, university selection and admission guidance from CademyX. (159) | ME | ME | Organization, Service, BreadcrumbList | /assets/images/programs/program-me.jpg | Pass |
| 101 | /programs/m-sc-mathematics | 200 | Index | M.Sc. Mathematics Admission Guidance & Eligibility \| CademyX (60) | Pure and applied mathematics, topology, differential geometry, and numerical methods. Get M.Sc. Mathematics eligibility and admission guidance from CademyX. (156) | M.Sc. Mathematics | M.Sc. Mathematics | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-sc-mathematics.jpg | Pass |
| 102 | /programs/m-sc-physics | 200 | Index | M.Sc. Physics Admission Guidance & Eligibility \| CademyX (56) | Quantum mechanics, condensed matter physics, thermodynamics, and electrodynamics. Get M.Sc. Physics eligibility and admission guidance from CademyX. (148) | M.Sc. Physics | M.Sc. Physics | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-sc-physics.jpg | Pass |
| 103 | /programs/m-sc-chemistry | 200 | Index | M.Sc. Chemistry Admission Guidance & Eligibility \| CademyX (58) | Organic synthesis, physical chemistry kinetics, and analytical spectroscopic methods. Get M.Sc. Chemistry eligibility and admission guidance from CademyX. (154) | M.Sc. Chemistry | M.Sc. Chemistry | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-sc-chemistry.jpg | Pass |
| 104 | /programs/m-sc-biotechnology | 200 | Index | M.Sc. Biotechnology Admission Guidance \| CademyX (48) | Recombinant DNA technology, bioprocess engineering, genomics, and bioinformatics. Get M.Sc. Biotechnology eligibility and admission guidance from CademyX. (154) | M.Sc. Biotechnology | M.Sc. Biotechnology | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-sc-biotechnology.jpg | Pass |
| 105 | /programs/ma-english | 200 | Index | MA English Admission Guidance & Eligibility \| CademyX (53) | Literary criticism, world literatures, cultural studies, and advanced textual theory. Get MA English eligibility and admission guidance from CademyX. (149) | MA English | MA English | Organization, Service, BreadcrumbList | /assets/images/programs/program-ma-english.jpg | Pass |
| 106 | /programs/ma-psychology | 200 | Index | MA Psychology Admission Guidance & Eligibility \| CademyX (56) | Cognitive psychology, clinical psychopathology, counseling, and empirical research. Get MA Psychology eligibility and admission guidance from CademyX. (150) | MA Psychology | MA Psychology | Organization, Service, BreadcrumbList | /assets/images/programs/program-ma-psychology.jpg | Pass |
| 107 | /programs/ma-economics | 200 | Index | MA Economics Admission Guidance & Eligibility \| CademyX (55) | Applied development economics, international trade, public policy, and finance. Get MA Economics eligibility and admission guidance from CademyX. (145) | MA Economics | MA Economics | Organization, Service, BreadcrumbList | /assets/images/programs/program-ma-economics.jpg | Pass |
| 108 | /programs/ma-political-science | 200 | Index | MA Political Science Admission Guidance \| CademyX (49) | Comparative politics, political philosophy, international relations, and governance. Get MA Political Science eligibility and admission guidance from CademyX. (158) | MA Political Science | MA Political Science | Organization, Service, BreadcrumbList | /assets/images/programs/program-ma-political-science.jpg | Pass |
| 109 | /programs/llm | 200 | Index | LLM Admission Guidance & Eligibility \| CademyX (46) | Master of Laws specializing in corporate jurisprudence, constitutional law, and IPR. Get LLM eligibility and admission guidance from CademyX. (141) | LLM | LLM | Organization, Service, BreadcrumbList | /assets/images/programs/program-llm.jpg | Pass |
| 110 | /programs/m-ed | 200 | Index | M.Ed. Admission Guidance & Eligibility \| CademyX (48) | Master of Education for pedagogical leadership, curriculum design, and policy. Get M.Ed. eligibility, university selection and admission guidance from CademyX. (159) | M.Ed. | M.Ed. | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-ed.jpg | Pass |
| 111 | /programs/ma-education | 200 | Index | MA Education Admission Guidance & Eligibility \| CademyX (55) | Educational theory, policy analysis, child development, and institutional guidance. Get MA Education eligibility and admission guidance from CademyX. (149) | MA Education | MA Education | Organization, Service, BreadcrumbList | /assets/images/programs/program-ma-education.jpg | Pass |
| 112 | /programs/ma-journalism | 200 | Index | MA Journalism Admission Guidance & Eligibility \| CademyX (56) | Investigative reporting, digital multimedia storytelling, broadcasting, and ethics. Get MA Journalism eligibility and admission guidance from CademyX. (150) | MA Journalism | MA Journalism | Organization, Service, BreadcrumbList | /assets/images/programs/program-ma-journalism.jpg | Pass |
| 113 | /programs/masters-in-design | 200 | Index | Master's in Design Admission Guidance \| CademyX (47) | Human-centered design, UI/UX systems, industrial design, and creative direction. Get Master's in Design eligibility and admission guidance from CademyX. (152) | Master's in Design | Master's in Design | Organization, Service, BreadcrumbList | /assets/images/programs/program-masters-in-design.jpg | Pass |
| 114 | /programs/masters-in-hotel-management | 200 | Index | Master's in Hotel Management Admission Guidance \| CademyX (57) | Luxury hotel operations, revenue management, global food & beverage strategy. Get Master's in Hotel Management eligibility and admission guidance from CademyX. (159) | Master's in Hotel Management | Master's in Hotel Management | Organization, Service, BreadcrumbList | /assets/images/programs/program-masters-in-hotel-management.jpg | Pass |
| 115 | /programs/masters-in-tourism-management | 200 | Index | Tourism Management Admission Guidance \| CademyX (47) | Sustainable tourism planning, destination marketing, and international travel logistics. Get Tourism Management eligibility and admission guidance from CademyX. (160) | Tourism Management | Tourism Management | Organization, Service, BreadcrumbList | /assets/images/programs/program-masters-in-tourism-management.jpg | Pass |
| 116 | /programs/honorary-doctorate | 200 | Index | Honorary Doctorate Recognition \| CademyX (40) | A distinguished recognition of achievement, leadership and lasting impact. CademyX provides profile assessment, documentation and coordination support. (151) | Honorary Doctorate | Honorary Doctorate Recognition | Organization, Service, BreadcrumbList | /assets/images/programs/honorary-doctorate-hero.jpg | Warning: OG image 1024x576 (<1200px wide) |
| 117 | /programs/phd-admission-program | 200 | Index | PhD Admission & Research Advisory \| CademyX (43) | Explore doctoral opportunities aligned with your research interests. CademyX provides university selection, proposal preparation and admission support. (151) | PhD admission program | PhD Admission & Research Advisory | Organization, Service, BreadcrumbList | /assets/images/hero/programs/phd-admission.jpg | Pass |
| 118 | /programs/dba-program | 200 | Index | Doctor of Business Administration (DBA) \| CademyX (49) | A doctoral pathway for experienced professionals seeking to advance expertise through strategic leadership, applied research and business decisions. (148) | DBA program | Doctor of Business Administration | Organization, Service, BreadcrumbList | /assets/images/hero/programs/dba-program.jpg | Pass |
| 119 | /programs/full-stack-development | 200 | Index | Full Stack Development Certification Guidance \| CademyX (55) | Modern web architectures. Explore the Full Stack Development curriculum, format and eligibility with guidance from CademyX. (123) | Full Stack Development | Full Stack Development | Organization, Service, BreadcrumbList | /assets/images/hero/programs/full-stack-development.jpg | Warning: description <130 chars (source copy is short) |
| 120 | /programs/cloud-computing-devops | 200 | Index | Cloud Computing & DevOps Certification Guidance \| CademyX (57) | Enterprise cloud infrastructure. Explore the Cloud Computing & DevOps curriculum, format and eligibility with guidance from CademyX. (132) | Cloud Computing & DevOps | Cloud Computing & DevOps | Organization, Service, BreadcrumbList | /assets/images/hero/programs/cloud-computing-devops.webp | Warning: OG image 800x520 (<1200px wide) |
| 121 | /programs/cyber-security-certification | 200 | Index | Cyber Security Certification Guidance \| CademyX (47) | Defense & penetration testing. Explore the Cyber Security Certification curriculum, format and eligibility with guidance from CademyX. (134) | Cyber Security Certification | Cyber Security Certification | Organization, Service, BreadcrumbList | /assets/images/hero/programs/cyber-security-certification.webp | Warning: OG image 800x520 (<1200px wide) |
| 122 | /programs/data-science-certification | 200 | Index | Data Science Certification Certification Guidance \| CademyX (59) | Applied analytics & ML. Explore the Data Science Certification curriculum, format and eligibility with guidance from CademyX. (125) | Data Science Certification | Data Science Certification | Organization, Service, BreadcrumbList | /assets/images/hero/programs/data-science-certification.webp | Warning: OG image 800x520 (<1200px wide); description <130 chars (source copy is short) |
| 123 | /programs/m-sc-ai-ml | 200 | Index | M.Sc. AI & ML Admission Guidance & Eligibility \| CademyX (56) | Master of Science in Artificial Intelligence & Machine Learning. Get M.Sc. AI & ML eligibility, university selection and admission guidance from CademyX. (153) | M.Sc. AI & ML | M.Sc. AI & ML | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-sc-ai.jpg | Pass |
| 124 | /programs/bba-business-analytics | 200 | Index | BBA Business Analytics Admission Guidance \| CademyX (51) | Undergraduate business administration track specialized in quantitative analytics and data-driven management. Admission guidance by CademyX. (140) | BBA Business Analytics | BBA Business Analytics | Organization, Service, BreadcrumbList | /assets/images/hero/programs/executive-mba-business-analytics-genai.jpg | Pass |
| 125 | /programs/mba-business-analytics | 200 | Index | MBA Business Analytics Admission Guidance \| CademyX (51) | Advanced MBA specializing in predictive commercial modeling, AI integration, and enterprise decision science. Admission guidance by CademyX. (140) | MBA Business Analytics | MBA Business Analytics | Organization, Service, BreadcrumbList | /assets/images/hero/programs/executive-mba-business-analytics-genai.jpg | Pass |
| 126 | /programs/bba-digital-marketing | 200 | Index | BBA Digital Marketing Admission Guidance \| CademyX (50) | Undergraduate business degree covering omnichannel performance media, brand strategy, and growth marketing. Admission guidance by CademyX. (138) | BBA Digital Marketing | BBA Digital Marketing | Organization, Service, BreadcrumbList | /assets/images/hero/programs/mba-ai-automation.jpg | Pass |
| 127 | /programs/mba-digital-marketing | 200 | Index | MBA Digital Marketing Admission Guidance \| CademyX (50) | Executive-tier MBA track for digital marketing leaders, growth directors, and omnichannel brand strategists. Admission guidance by CademyX. (139) | MBA Digital Marketing | MBA Digital Marketing | Organization, Service, BreadcrumbList | /assets/images/hero/programs/mba-ai-automation.jpg | Pass |
| 128 | /programs/b-sc-cybersecurity | 200 | Index | B.Sc. Cybersecurity Admission Guidance \| CademyX (48) | Bachelor of Science in Cybersecurity focusing on network packet analysis, defensive hardening, and incident triage. Admission guidance by CademyX. (146) | B.Sc. Cybersecurity | B.Sc. Cybersecurity | Organization, Service, BreadcrumbList | /assets/images/hero/programs/master-cyber-security.jpg | Pass |
| 129 | /programs/m-sc-cybersecurity | 200 | Index | M.Sc. Cybersecurity Admission Guidance \| CademyX (48) | Master of Science in Cybersecurity specializing in cryptographic protocols, cloud security, and enterprise cyber resilience. Admission guidance by CademyX. (155) | M.Sc. Cybersecurity | M.Sc. Cybersecurity | Organization, Service, BreadcrumbList | /assets/images/hero/programs/master-cyber-security.jpg | Pass |
| 130 | /programs/m-tech-cse | 200 | Index | M.Tech CSE Admission Guidance & Eligibility \| CademyX (53) | Master of Technology in Computer Science & Engineering focusing on high-performance computing and advanced algorithms. Admission guidance by CademyX. (149) | M.Tech CSE | M.Tech CSE | Organization, Service, BreadcrumbList | /assets/images/programs/program-m-tech.jpg | Pass |
| 131 | /programs/m-des | 200 | Index | M.Des Admission Guidance & Eligibility \| CademyX (48) | Master of Design specializing in advanced interaction architecture, service design, and design systems. Get M.Des admission guidance from CademyX. (146) | M.Des | M.Des | Organization, Service, BreadcrumbList | /assets/images/programs/program-masters-in-design.jpg | Pass |
| 132 | /programs/master-of-tourism-management | 200 | Index | Master of Tourism Management Admission Guidance \| CademyX (57) | Postgraduate degree in global tourism economics, destination branding, and luxury hospitality operations. Admission guidance by CademyX. (136) | Master of Tourism Management | Master of Tourism Management | Organization, Service, BreadcrumbList | /assets/images/programs/program-masters-in-tourism-management.jpg | Pass |
| 133 | /programs/ba-journalism | 200 | Index | BA Journalism Admission Guidance & Eligibility \| CademyX (56) | Bachelor of Arts in Journalism covering news gathering, digital broadcasting, and investigative reporting. Get BA Journalism admission guidance from CademyX. (157) | BA Journalism | BA Journalism | Organization, Service, BreadcrumbList | /assets/images/programs/program-ma-journalism.jpg | Pass |
| 134 | /blog/navigating-academic-pathways | 200 | Index | How to Choose the Right Degree: Academic Pathways \| CademyX (59) | Learn how to choose the right degree by weighing curriculum depth, faculty fit and multi-year milestones, not short-term trends. A practical guide by CademyX. (158) | how to choose the right degree | Navigating Academic Pathways: How to Choose the Right Degree for Long-Term Intellectual and Career Growth | Organization, BlogPosting, BreadcrumbList | /assets/images/blog/academic-pathways-guide.webp | Pass |
| 135 | /thank-you | 200 | Noindex | Thank You for Your Enquiry \| CademyX (36) | Your information has been submitted successfully. Thank you for contacting CademyX. (83) |  | (client-rendered) | Organization | /assets/og.png | Pass (noindex utility) |
| 136 | /cookie-preferences | 200 | Noindex | Cookie Preferences \| CademyX (28) | Manage and customize your cookie consent preferences on CademyX. Control strictly necessary, functional, analytics, and marketing cookies at any time. (150) |  | Cookie Preferences | Organization | /assets/og.png | Pass (noindex utility) |
**Title / description formulas used for dynamic pages** (in `src/lib/metadata.ts`). Each picks the longest variant that fits the length limit:

- Program: `{Program} Admission Guidance & Eligibility | CademyX` → `{Program} Admission Guidance | CademyX` → `{Program} | CademyX`. Certifications use `… Certification Guidance | CademyX`. Qualifiers like "(subject to eligibility)" are dropped from the title only.
- Program description: the program's own `shortDescription` + "Get {Program} eligibility, university selection and admission guidance from CademyX." (shorter variants are used when needed to stay ≤160).
- Category: `{Discipline} Degree Programs & Admission Guidance | CademyX` (with shorter fallbacks) + "Explore {Discipline} programs with CademyX, covering {discipline focus}…".
- Doctorate pages (Honorary Doctorate, PhD, DBA) and all static pages use hand-written metadata.

### B.2 Detailed blocks — static, category, doctorate and blog pages

The 106 standard program pages share one template and appear in full in the CSV.

#### Home — `https://cademyx.com`

- **Title (46):** CademyX — Academic Guidance & Program Advisory
- **Description (151):** Discover the right academic programs, evaluate university pathways, and move forward with confidence through CademyX personalized educational guidance.
- **Keywords:** primary `academic guidance`; secondary CademyX | educational advisory | university admissions support | PhD admission guidance | DBA program advisory
- **Canonical:** https://cademyx.com
- **H1:** Shape Your Academic Future With Clarity and Confidence.
- **H2:** Find Your Ideal Program | Browse Guidance by Academic Category | Featured Academic Programs | Helping Candidates Make Informed Academic Decisions With Clarity | Academic Guidance & Mentorship Services | Why Candidates Choose CademyX for Academic Guidance | Four Stages of Your Academic Guidance Journey | Reflections on the CademyX Experience | Questions About Our Academic Guidance
- **H3:** Personalised Guidance | Clear Information | Informed Choices | Application Support | Management & Business | Computer Science & IT | Artificial Intelligence | Data Science & Analytics | Doctorate & Research | Professional Certifications | Honorary Doctorate | PhD Admission Program | DBA Program | Looking for a tailored curriculum or specific specialization? | Objective, Student-First Guidance | Broad Academic Disciplines | Clear Application Milestones | Academic Profile Evaluation | Degree & Program Comparison | Application & Documentation Support | Doctoral & Advanced Research Advisory | Begin with an Objective Diagnostic Review | Personalized Direction | Initial Consultation | Explore Program Options | Understand Requirements | Submit With Confidence | Elena R. | Marcus K. | David & Sarah T. | What distinguishes CademyX from traditional tutoring services? | How do I know which CademyX program is appropriate for my academic goals? | What is the format of the 1-on-1 mentorship and advisory sessions? | When should a student or candidate begin academic guidance with CademyX? | Do you guarantee admission to specific universities? | How do I know if a programme is recognized? | Can working professionals enroll in Doctorate or Executive Masters tracks? | What documentation or academic background is required to apply? | How does CademyX assist with research proposals and publication methodology? | How can I schedule an introductory diagnostic consultation with an advisor?
- **OG:** website · https://cademyx.com/assets/og.png (1672x941) · alt "CademyX — Academic Guidance & Advisory Platform"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (13 imgs) · **Schema:** Organization, WebSite · **Links:** 71 links / 32 unique; inbound from 136 pages
- **Status:** Pass

#### Programs Catalogue — `https://cademyx.com/programs`

- **Title (51):** Academic Programs & Professional Pathways | CademyX
- **Description (157):** Explore CademyX’s academic portfolio across 15 subject disciplines, 3 doctorate pathways, and 4 technical certifications with personalized advisory guidance.
- **Keywords:** primary `CademyX programs`; secondary academic disciplines | doctorate pathways | professional certifications | degree guidance
- **Canonical:** https://cademyx.com/programs
- **H1:** Academic Programs & Professional Pathways
- **H2:** Subject-Based Programme Categories | Doctorate & Terminal Research Programs | Professional Technical Certifications
- **H3:** Management & Business | Computer Science & IT | Artificial Intelligence | Data Science & Analytics | Commerce & Finance | Business Analytics | Economics | Psychology | Digital Marketing | Cybersecurity | Engineering & Technology | Law | Media & Communication | Design & Creative Technology | Hospitality & Tourism | Honorary Doctorate | PhD Admission Program | DBA Program | Full Stack Development | Cloud Computing & DevOps | Cyber Security Certification | Data Science Certification | Unsure Which Discipline Aligns with Your Career?
- **OG:** website · https://cademyx.com/assets/images/hero/programs-hero.jpg (1376x768) · alt "CademyX Contemporary Academic Library and University Program Discovery"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (24 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 61 links / 32 unique; inbound from 136 pages
- **Status:** Pass

#### About — `https://cademyx.com/about`

- **Title (50):** About CademyX — Academic Mission & Advisory Values
- **Description (159):** Learn about CademyX’s educational philosophy, commitment to scholarly integrity, and personalized academic advisory methodology for students and professionals.
- **Keywords:** primary `about CademyX`; secondary academic advisory mission | scholarly integrity | educational mentorship
- **Canonical:** https://cademyx.com/about
- **H1:** Empowering Candidates to Make Informed Educational Decisions
- **H2:** Transforming Academic Ambition Into Purposeful Direction | Core Values That Shape Our Guidance | The CademyX Educational Approach | Who We Guide
- **H3:** Our Mission | Our Vision | Clear Information | Ethical Integrity | Informed Choices | Personalized Focus | Initial Consultation | Explore Relevant Options | Review Requirements & Eligibility | Plan Your Application | Undergraduate Candidates | Postgraduate Aspirants | Doctoral Candidates & Scholars | Professional Upskillers
- **OG:** website · https://cademyx.com/assets/images/hero/about-hero.jpg (1376x768) · alt "CademyX Academic Steering Group and University Seminar Mentorship"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (3 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 40 links / 32 unique; inbound from 136 pages
- **Status:** Pass

#### Contact — `https://cademyx.com/contact`

- **Title (45):** Contact CademyX — Academic Advisory & Support
- **Description (149):** Connect with CademyX educational mentors. Schedule a diagnostic consultation to discuss university admissions, research tracks, or academic planning.
- **Keywords:** primary `contact CademyX`; secondary academic advisory support | admissions consultation | Noida education advisory
- **Canonical:** https://cademyx.com/contact
- **H1:** Speak with an Academic Advisor Regarding Your Educational Pathway
- **H2:** Advisory Communication Channels | What to Expect Next
- **H3:** Email Advisory | Telephone Advisory | Advisory Office | Our Inquiry Standard | How quickly will an advisor respond to my contact inquiry? | Is the initial consultation complimentary? | Does CademyX accept international inquiries and students?
- **OG:** website · https://cademyx.com/assets/images/hero/contact-hero.jpg (1376x768) · alt "CademyX Modern Academic Consultation Lounge"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (3 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 39 links / 32 unique; inbound from 136 pages
- **Status:** Pass

#### Schedule a Consultation — `https://cademyx.com/schedule-a-consultation`

- **Title (49):** Schedule a 1-on-1 Academic Consultation | CademyX
- **Description (147):** Book a 1-on-1 academic consultation with CademyX advisors via Calendly for degree selection, profile evaluation, and structured admission planning.
- **Keywords:** primary `schedule academic consultation`; secondary 1-on-1 educational mentoring | Calendly academic advisory | admission roadmapping
- **Canonical:** https://cademyx.com/schedule-a-consultation
- **H1:** Schedule Your Dedicated 1-on-1 Academic Consultation
- **H2:** Comprehensive Clarity for Every Stage of Your Education | Preparing for Your Consultation
- **H3:** Academic Profile Evaluation | Degree & Program Selection | Research & Admissions Roadmapping | Step-by-Step Milestone Planning | How long is the consultation session? | What materials should I prepare in advance? | Are consultation sessions virtual or in-person? | Is there any commitment required after the session?
- **OG:** website · https://cademyx.com/assets/images/hero/consultation-hero.jpg (1376x768) · alt "CademyX 1-on-1 Academic Consultation Session"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (3 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 40 links / 32 unique; inbound from 136 pages
- **Status:** Pass

#### Blog Listing — `https://cademyx.com/blog`

- **Title (46):** Academic Insights & Guidance Journal | CademyX
- **Description (140):** Explore authoritative editorial perspectives on higher education trajectories, degree selection criteria, and strategic academic milestones.
- **Keywords:** primary `CademyX blog`; secondary academic guidance journal | higher education trends | degree selection insights
- **Canonical:** https://cademyx.com/blog
- **H1:** Scholarly Analysis, Educational Trends, and Academic Guidance
- **H2:** Latest Editorial Publication
- **H3:** Navigating Academic Pathways: How to Choose the Right Degree for Long-Term Intellectual and Career Growth
- **OG:** website · https://cademyx.com/assets/images/hero/blog-hero.jpg (1376x768) · alt "CademyX Academic Insights and Editorial Journal"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (4 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 41 links / 33 unique; inbound from 136 pages
- **Status:** Pass

#### Privacy Policy — `https://cademyx.com/privacy-policy`

- **Title (47):** Privacy Policy — How CademyX Protects Your Data
- **Description (154):** Read the CademyX Privacy Policy explaining how we collect, use, store, and protect your personal information under applicable Indian data protection laws.
- **Keywords:** primary `CademyX privacy policy`; secondary data protection | personal information | academic privacy
- **Canonical:** https://cademyx.com/privacy-policy
- **H1:** Privacy Policy
- **H2:** 1. About CademyX | 2. Information We Collect | 3. How We Use Your Information | 4. Legal Basis and Consent | 5. Sharing and Disclosure of Information | 6. Cookies and Tracking Technologies | 7. Data Security | 8. Data Retention | 9. Your Privacy Rights and Choices | 10. Third-Party Websites and Services | 11. Communication and Marketing Preferences | 12. Children's Privacy | 13. International Data Transfers | 14. Changes to This Privacy Policy | 15. Grievance Redressal and Contact Information
- **H3:** A. Personal and Contact Information | B. Academic and Professional Information | C. Enquiry and Communication Information | D. Technical and Website Usage Information | E. Payment and Transaction Information | 1. Academic Guidance and Counselling | 2. Enquiry Management | 3. Admission and Application Assistance | 4. Customer Support | 5. Programme Updates and Communication | 6. Marketing and Promotional Communication | 7. Website Improvement and Analytics | 8. Security and Legal Compliance | A. Educational Institutions and Academic Partners | B. Service Providers | C. Legal and Regulatory Authorities | D. Business Transfers
- **OG:** website · https://cademyx.com/assets/og.png (1672x941) · alt "CademyX — Academic Guidance & Advisory Platform"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (3 imgs) · **Schema:** Organization · **Links:** 41 links / 32 unique; inbound from 136 pages
- **Status:** Pass

#### Terms & Conditions — `https://cademyx.com/terms-and-conditions`

- **Title (57):** Terms & Conditions for CademyX Academic Guidance Services
- **Description (153):** Read the CademyX Terms & Conditions governing website access, academic guidance services, payments, refunds, institutional independence, and user duties.
- **Keywords:** primary `CademyX terms and conditions`; secondary academic guidance terms | refund policy | service terms
- **Canonical:** https://cademyx.com/terms-and-conditions
- **H1:** Terms & Conditions
- **H2:** 1. Definitions | 2. About CademyX and Our Services | 3. Nature of Our Services and Institutional Independence | 4. Eligibility to Use Our Services | 5. Programme Information and Availability | 6. Enquiry, Registration and Application Process | 7. Fees, Payments and Enrollment | 8. Cancellation, Refund and Withdrawal Policy | 9. User Responsibilities | 10. Academic Integrity and Prohibited Activities | 11. Honorary Doctorate – Important Clarification | 12. No Guarantee of Admission or Career Outcomes | 13. Third-Party Institutions, Websites and Services | 14. Intellectual Property Rights | 15. Website Usage and Prohibited Conduct | 16. Website Availability and Accuracy | 17. Limitation of Liability | 18. Indemnification | 19. Privacy and Data Protection | 20. Suspension and Termination of Services | 21. Force Majeure | 22. Governing Law and Jurisdiction | 23. Changes to These Terms & Conditions | 24. Severability | 25. Entire Agreement | 26. Contact Information
- **H3:** A. Cancellation Before Service Commencement | B. Cancellation After Service Commencement | C. Third-Party and Institutional Fees | D. Rejection or Non-Selection | E. Duplicate or Incorrect Payments | F. Refund Requests
- **OG:** website · https://cademyx.com/assets/og.png (1672x941) · alt "CademyX — Academic Guidance & Advisory Platform"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (3 imgs) · **Schema:** Organization · **Links:** 41 links / 32 unique; inbound from 136 pages
- **Status:** Pass

#### Cookie Policy — `https://cademyx.com/cookie-policy`

- **Title (55):** Cookie Policy — How CademyX Uses Cookies & Your Choices
- **Description (143):** Learn how CademyX uses essential and optional cookies, inspect our complete cookie inventory table, and manage your cookie consent preferences.
- **Keywords:** primary `CademyX cookie policy`; secondary cookie consent | cookie preferences | website cookies
- **Canonical:** https://cademyx.com/cookie-policy
- **H1:** Cookie Policy
- **H2:** Looking to adjust your cookie preferences? | 1. What Are Cookies? | 2. How CademyX Uses Cookies | 3. Types of Cookies We Use | 4. Detailed Cookie Inventory Table | 5. Third-Party Cookies | 6. How to Control Cookies via Browser Settings | 7. Consent Management | 8. “Do Not Track” (DNT) Signals | 9. Impact of Disabling Cookies | 10. Updates to This Cookie Policy | 11. Contact Information for Cookie Queries
- **H3:** A. Strictly Necessary Cookies (Always Active) | B. Performance & Analytics Cookies (Optional) | C. Functional Cookies (Optional) | D. Marketing & Outreach Cookies (Optional)
- **OG:** website · https://cademyx.com/assets/og.png (1672x941) · alt "CademyX — Academic Guidance & Advisory Platform"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (3 imgs) · **Schema:** Organization · **Links:** 44 links / 32 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Management & Business — `https://cademyx.com/program-categories/management-business`

- **Title (47):** Management & Business Degree Programs | CademyX
- **Description (155):** Explore Management & Business programs with CademyX, covering executive leadership, corporate strategy, agile governance, and global enterprise operations.
- **Keywords:** primary `Management & Business programs`; secondary Management & Business courses | Management & Business admission guidance | BBA | MBA | Executive MBA | CademyX
- **Canonical:** https://cademyx.com/program-categories/management-business
- **H1:** Management & Business
- **H2:** Popular Courses in Management & Business | All Management & Business Degree Programs (25) | Questions Regarding Management & Business
- **H3:** BBA | MBA | Executive MBA | PGDM | BMS | What is the distinction between MBA and Executive MBA tracks? | How can I verify whether a Management degree is recognized internationally? | Ready to Apply in Management & Business?
- **OG:** website · https://cademyx.com/assets/images/programs/program-mba.jpg (1376x768) · alt "Management & Business programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (8 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 72 links / 57 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Computer Science & IT — `https://cademyx.com/program-categories/computer-science-it`

- **Title (47):** Computer Science & IT Degree Programs | CademyX
- **Description (159):** Explore Computer Science & IT programs with CademyX, covering software engineering, distributed computing, database systems, and enterprise cloud architecture.
- **Keywords:** primary `Computer Science & IT programs`; secondary Computer Science & IT courses | Computer Science & IT admission guidance | BCA | MCA | B.Sc. Computer Science | CademyX
- **Canonical:** https://cademyx.com/program-categories/computer-science-it
- **H1:** Computer Science & IT
- **H2:** Popular Courses in Computer Science & IT | All Computer Science & IT Degree Programs (21) | Questions Regarding Computer Science & IT
- **H3:** BCA | MCA | B.Sc. Computer Science | M.Sc. Computer Science | Is an MCA equivalent to a B.Tech in Computer Science for corporate hiring? | Can non-CS students enroll in Master’s computing programs? | Ready to Apply in Computer Science & IT?
- **OG:** website · https://cademyx.com/assets/images/programs/program-m-sc-computer-science.jpg (1376x768) · alt "Computer Science & IT programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (7 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 67 links / 55 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Artificial Intelligence — `https://cademyx.com/program-categories/artificial-intelligence`

- **Title (49):** Artificial Intelligence Degree Programs | CademyX
- **Description (148):** Artificial Intelligence programs with CademyX: machine learning algorithms, deep neural networks, computer vision, and generative foundation models.
- **Keywords:** primary `Artificial Intelligence programs`; secondary Artificial Intelligence courses | Artificial Intelligence admission guidance | B.Tech AI & ML | M.Sc. AI & ML | CademyX
- **Canonical:** https://cademyx.com/program-categories/artificial-intelligence
- **H1:** Artificial Intelligence
- **H2:** Popular Courses in Artificial Intelligence | All Artificial Intelligence Degree Programs (5) | Questions Regarding Artificial Intelligence
- **H3:** B.Tech AI & ML | M.Sc. AI & ML | What background is needed to succeed in AI & ML degrees? | Are AI degrees recognized for international doctoral and research fellowships? | Ready to Apply in Artificial Intelligence?
- **OG:** website · https://cademyx.com/assets/images/programs/program-m-sc-ai.jpg (1200x896) · alt "Artificial Intelligence programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (5 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 49 links / 37 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Data Science & Analytics — `https://cademyx.com/program-categories/data-science-analytics`

- **Title (50):** Data Science & Analytics Degree Programs | CademyX
- **Description (149):** Data Science & Analytics programs with CademyX: statistical inference, big data architectures, predictive algorithms, and quantitative visualization.
- **Keywords:** primary `Data Science & Analytics programs`; secondary Data Science & Analytics courses | Data Science & Analytics admission guidance | B.Sc. Data Science | M.Sc. Data Science | CademyX
- **Canonical:** https://cademyx.com/program-categories/data-science-analytics
- **H1:** Data Science & Analytics
- **H2:** Popular Courses in Data Science & Analytics | All Data Science & Analytics Degree Programs (3) | Questions Regarding Data Science & Analytics
- **H3:** B.Sc. Data Science | M.Sc. Data Science | How does Data Science differ from Business Analytics? | Ready to Apply in Data Science & Analytics?
- **OG:** website · https://cademyx.com/assets/images/programs/program-m-sc-data-science.jpg (1200x896) · alt "Data Science & Analytics programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (5 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 47 links / 35 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Commerce & Finance — `https://cademyx.com/program-categories/commerce-finance`

- **Title (58):** Commerce & Finance Programs & Admission Guidance | CademyX
- **Description (144):** Explore Commerce & Finance programs with CademyX, covering financial engineering, forensic accounting, capital markets, and corporate valuation.
- **Keywords:** primary `Commerce & Finance programs`; secondary Commerce & Finance courses | Commerce & Finance admission guidance | B.Com | M.Com | M.Sc. Finance | CademyX
- **Canonical:** https://cademyx.com/program-categories/commerce-finance
- **H1:** Commerce & Finance
- **H2:** Popular Courses in Commerce & Finance | All Commerce & Finance Degree Programs (8) | Questions Regarding Commerce & Finance
- **H3:** B.Com | M.Com | M.Sc. Finance | Can an M.Sc. Finance graduate pursue doctoral studies in Economics or Finance? | Ready to Apply in Commerce & Finance?
- **OG:** website · https://cademyx.com/assets/images/programs/program-m-sc-finance.jpg (1376x768) · alt "Commerce & Finance programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (6 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 53 links / 40 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Business Analytics — `https://cademyx.com/program-categories/business-analytics`

- **Title (58):** Business Analytics Programs & Admission Guidance | CademyX
- **Description (158):** Explore Business Analytics programs with CademyX, covering commercial metrics, descriptive & predictive analytics, executive dashboards, and decision science.
- **Keywords:** primary `Business Analytics programs`; secondary Business Analytics courses | Business Analytics admission guidance | BBA Business Analytics | MBA Business Analytics | CademyX
- **Canonical:** https://cademyx.com/program-categories/business-analytics
- **H1:** Business Analytics
- **H2:** Popular Courses in Business Analytics | All Business Analytics Degree Programs (2) | Questions Regarding Business Analytics
- **H3:** BBA Business Analytics | MBA Business Analytics | What tools are mastered during Business Analytics degrees? | Ready to Apply in Business Analytics?
- **OG:** website · https://cademyx.com/assets/images/programs/program-business-analytics.jpg (1200x896) · alt "Business Analytics programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (5 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 46 links / 34 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Economics — `https://cademyx.com/program-categories/economics`

- **Title (56):** Economics Degree Programs & Admission Guidance | CademyX
- **Description (160):** Explore Economics programs with CademyX, covering econometrics, public policy, microeconomic theory, and macroeconomic monetary systems. Get admission guidance.
- **Keywords:** primary `Economics programs`; secondary Economics courses | Economics admission guidance | BA Economics | MA Economics | CademyX
- **Canonical:** https://cademyx.com/program-categories/economics
- **H1:** Economics
- **H2:** Popular Courses in Economics | All Economics Degree Programs (3) | Questions Regarding Economics
- **H3:** BA Economics | MA Economics | Is mathematical training necessary for an MA in Economics? | Ready to Apply in Economics?
- **OG:** website · https://cademyx.com/assets/images/programs/program-ma-economics.jpg (1376x768) · alt "Economics programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (5 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 47 links / 35 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Psychology — `https://cademyx.com/program-categories/psychology`

- **Title (57):** Psychology Degree Programs & Admission Guidance | CademyX
- **Description (137):** Explore Psychology programs with CademyX, covering cognitive psychology, clinical counseling, psychometrics, and organizational behavior.
- **Keywords:** primary `Psychology programs`; secondary Psychology courses | Psychology admission guidance | BA Psychology | MA Psychology | CademyX
- **Canonical:** https://cademyx.com/program-categories/psychology
- **H1:** Psychology
- **H2:** Popular Courses in Psychology | All Psychology Degree Programs (2) | Questions Regarding Psychology
- **H3:** BA Psychology | MA Psychology | What career paths open up after an MA in Psychology? | Ready to Apply in Psychology?
- **OG:** website · https://cademyx.com/assets/images/programs/program-ma-psychology.jpg (1200x896) · alt "Psychology programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (5 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 46 links / 34 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Digital Marketing — `https://cademyx.com/program-categories/digital-marketing`

- **Title (57):** Digital Marketing Programs & Admission Guidance | CademyX
- **Description (153):** Explore Digital Marketing programs with CademyX, covering performance advertising, marketing attribution, conversion rate optimization, and brand equity.
- **Keywords:** primary `Digital Marketing programs`; secondary Digital Marketing courses | Digital Marketing admission guidance | BBA Digital Marketing | MBA Digital Marketing | CademyX
- **Canonical:** https://cademyx.com/program-categories/digital-marketing
- **H1:** Digital Marketing
- **H2:** Popular Courses in Digital Marketing | All Digital Marketing Degree Programs (2) | Questions Regarding Digital Marketing
- **H3:** BBA Digital Marketing | MBA Digital Marketing | Is an MBA in Digital Marketing recognized across corporate brands? | Ready to Apply in Digital Marketing?
- **OG:** website · https://cademyx.com/assets/images/programs/program-digital-marketing.jpg (1376x768) · alt "Digital Marketing programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (5 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 46 links / 34 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Cybersecurity — `https://cademyx.com/program-categories/cybersecurity`

- **Title (60):** Cybersecurity Degree Programs & Admission Guidance | CademyX
- **Description (137):** Explore Cybersecurity programs with CademyX, covering network defense, threat intelligence, security architecture, and incident response.
- **Keywords:** primary `Cybersecurity programs`; secondary Cybersecurity courses | Cybersecurity admission guidance | B.Sc. Cybersecurity | M.Sc. Cybersecurity | CademyX
- **Canonical:** https://cademyx.com/program-categories/cybersecurity
- **H1:** Cybersecurity
- **H2:** Popular Courses in Cybersecurity | All Cybersecurity Degree Programs (2) | Questions Regarding Cybersecurity
- **H3:** B.Sc. Cybersecurity | M.Sc. Cybersecurity | What distinguishes an M.Sc. in Cybersecurity from short certifications? | Ready to Apply in Cybersecurity?
- **OG:** website · https://cademyx.com/assets/images/hero/programs/master-cyber-security.jpg (1200x896) · alt "Cybersecurity programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (5 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 46 links / 34 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Engineering & Technology — `https://cademyx.com/program-categories/engineering-technology`

- **Title (50):** Engineering & Technology Degree Programs | CademyX
- **Description (144):** Engineering & Technology programs with CademyX: hardware-software co-design, advanced algorithms, telecommunications, and industrial automation.
- **Keywords:** primary `Engineering & Technology programs`; secondary Engineering & Technology courses | Engineering & Technology admission guidance | B.Tech CSE | M.Tech CSE | CademyX
- **Canonical:** https://cademyx.com/program-categories/engineering-technology
- **H1:** Engineering & Technology
- **H2:** Popular Courses in Engineering & Technology | All Engineering & Technology Degree Programs (8) | Questions Regarding Engineering & Technology
- **H3:** B.Tech CSE | M.Tech CSE | Can working engineers pursue an M.Tech while continuing employment? | Ready to Apply in Engineering & Technology?
- **OG:** website · https://cademyx.com/assets/images/programs/program-m-tech.jpg (1200x896) · alt "Engineering & Technology programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (5 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 52 links / 40 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Law — `https://cademyx.com/program-categories/law`

- **Title (50):** Law Degree Programs & Admission Guidance | CademyX
- **Description (142):** Explore Law programs with CademyX, covering corporate law, constitutional jurisprudence, intellectual property, and international arbitration.
- **Keywords:** primary `Law programs`; secondary Law courses | Law admission guidance | BA LLB | BBA LLB | LLM | CademyX
- **Canonical:** https://cademyx.com/program-categories/law
- **H1:** Law
- **H2:** Popular Courses in Law | All Law Degree Programs (5) | Questions Regarding Law
- **H3:** BA LLB | BBA LLB | LLM | Is an LLM necessary for legal practice? | Ready to Apply in Law?
- **OG:** website · https://cademyx.com/assets/images/programs/program-llm.jpg (1200x896) · alt "Law programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (6 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 50 links / 37 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Media & Communication — `https://cademyx.com/program-categories/media-communication`

- **Title (47):** Media & Communication Degree Programs | CademyX
- **Description (146):** Media & Communication programs with CademyX: broadcast journalism, investigative reporting, digital media production, and corporate communication.
- **Keywords:** primary `Media & Communication programs`; secondary Media & Communication courses | Media & Communication admission guidance | BA Journalism | MA Journalism | CademyX
- **Canonical:** https://cademyx.com/program-categories/media-communication
- **H1:** Media & Communication
- **H2:** Popular Courses in Media & Communication | All Media & Communication Degree Programs (8) | Questions Regarding Media & Communication
- **H3:** BA Journalism | MA Journalism | How do digital media trends influence Journalism curricula? | Ready to Apply in Media & Communication?
- **OG:** website · https://cademyx.com/assets/images/programs/program-ma-journalism.jpg (1200x896) · alt "Media & Communication programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (5 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 52 links / 40 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Design & Creative Technology — `https://cademyx.com/program-categories/design-creative-technology`

- **Title (54):** Design & Creative Technology Degree Programs | CademyX
- **Description (159):** Explore Design & Creative Technology programs with CademyX, covering user experience design, industrial product design, visual branding, and interactive media.
- **Keywords:** primary `Design & Creative Technology programs`; secondary Design & Creative Technology courses | Design & Creative Technology admission guidance | B.Des | M.Des | CademyX
- **Canonical:** https://cademyx.com/program-categories/design-creative-technology
- **H1:** Design & Creative Technology
- **H2:** Popular Courses in Design & Creative Technology | All Design & Creative Technology Degree Programs (2) | Questions Regarding Design & Creative Technology
- **H3:** B.Des | M.Des | What is the role of portfolio evaluation in design admissions? | Ready to Apply in Design & Creative Technology?
- **OG:** website · https://cademyx.com/assets/images/programs/program-masters-in-design.jpg (1200x896) · alt "Design & Creative Technology programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (5 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 46 links / 35 unique; inbound from 136 pages
- **Status:** Pass

#### Category: Hospitality & Tourism — `https://cademyx.com/program-categories/hospitality-tourism`

- **Title (47):** Hospitality & Tourism Degree Programs | CademyX
- **Description (145):** Hospitality & Tourism programs with CademyX: hotel administration, international travel management, event planning, and luxury resort operations.
- **Keywords:** primary `Hospitality & Tourism programs`; secondary Hospitality & Tourism courses | Hospitality & Tourism admission guidance | BHM | Bachelor of Tourism Management | Master of Tourism Management | CademyX
- **Canonical:** https://cademyx.com/program-categories/hospitality-tourism
- **H1:** Hospitality & Tourism
- **H2:** Popular Courses in Hospitality & Tourism | All Hospitality & Tourism Degree Programs (6) | Questions Regarding Hospitality & Tourism
- **H3:** BHM | Bachelor of Tourism Management | Master of Tourism Management | Are hospitality management degrees recognized for overseas careers? | Ready to Apply in Hospitality & Tourism?
- **OG:** website · https://cademyx.com/assets/images/programs/program-masters-in-hotel-management.jpg (1200x896) · alt "Hospitality & Tourism programs — CademyX academic guidance"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (6 imgs) · **Schema:** Organization, BreadcrumbList · **Links:** 51 links / 38 unique; inbound from 136 pages
- **Status:** Pass

#### Program: Honorary Doctorate Recognition — `https://cademyx.com/programs/honorary-doctorate`

- **Title (40):** Honorary Doctorate Recognition | CademyX
- **Description (151):** A distinguished recognition of achievement, leadership and lasting impact. CademyX provides profile assessment, documentation and coordination support.
- **Keywords:** primary `Honorary Doctorate`; secondary Doctoris Honoris Causa | academic recognition | CademyX
- **Canonical:** https://cademyx.com/programs/honorary-doctorate
- **H1:** Honorary Doctorate Recognition
- **H2:** Honorary Doctorate Quick Information | Recognition that reflects a lifetime of contribution | Who should consider this recognition? | The significance of honorary recognition | The journey from achievement to distinction | Recognition, influence and professional legacy | Our transparency standard | Frequently asked questions about Honorary Doctorate | Your achievements deserve a thoughtful recognition journey.
- **H3:** Honorary Doctorate at a glance | Distinguished business leaders | Academicians and scholars | Industry pioneers and innovators | Social contributors and philanthropists | Government and public service leaders | Cultural and creative personalities | Recognition of excellence | Professional legacy | Intellectual contribution | Social impact | Institutional recognition | Professional profile assessment | Achievement portfolio | Institutional eligibility mapping | Formal nomination and review | Recognition and conferment | What is an Honorary Doctorate? | Who is eligible for an Honorary Doctorate in India? | Can I receive an Honorary Doctorate without having a PhD? | Is an Honorary Doctorate equivalent to a PhD? | What is the nomination process? | What documents are required? | How long does the nomination process take? | Does Cademyx directly award an Honorary Doctorate? | Can it be awarded in different disciplines? | Can I use the title "Dr." after receiving one?
- **OG:** website · https://cademyx.com/assets/images/programs/honorary-doctorate-hero.jpg (1024x576) · alt "Honorary Doctorate"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (5 imgs) · **Schema:** Organization, Service, BreadcrumbList · **Links:** 44 links / 32 unique; inbound from 136 pages
- **Status:** Warning: OG image 1024x576 (<1200px wide)

#### Program: PhD Admission & Research Advisory — `https://cademyx.com/programs/phd-admission-program`

- **Title (43):** PhD Admission & Research Advisory | CademyX
- **Description (151):** Explore doctoral opportunities aligned with your research interests. CademyX provides university selection, proposal preparation and admission support.
- **Keywords:** primary `PhD admission program`; secondary PhD research advisory | doctoral guidance | CademyX
- **Canonical:** https://cademyx.com/programs/phd-admission-program
- **H1:** PhD Admission & Research Advisory
- **H2:** PhD Programme Factsheet & Advisory Summary | Advance your academic journey through doctoral research | Who should consider a PhD programme? | Explore doctoral research across diverse domains | Research competencies and academic milestones | Doctoral research framework | Your PhD admission journey | Academic, research and professional opportunities | Your academic journey, supported at every stage | Understanding your PhD journey | Frequently asked questions about PhD admission | Your research ambition deserves a clear direction.
- **H3:** Programme Factsheet | Working professionals and industry experts | Academicians and educators | Aspiring researchers and scholars | Corporate and business leaders | Science and technology professionals | Public policy and social research professionals | Management and business administration | Education and educational studies | Computer science and IT | Engineering and applied sciences | Humanities and social sciences | Economics and commerce | Law and public administration | Media and communication studies | Research problem identification | Literature review and critical analysis | Research methodology and design | Academic writing and scholarly communication | Data analysis and interpretation | Research ethics and academic integrity | Research foundation and topic development | Literature review and conceptual framework | Research execution and academic evaluation | Dissertation development and final evaluation | Academic profile assessment | University and programme identification | Research interest and application preparation | Submission and admission coordination | University evaluation and enrolment | What is a PhD (Doctor of Philosophy)? | What are the eligibility requirements for PhD admission? | Can working professionals pursue a PhD? | How long does it take to complete a PhD? | Can I pursue a PhD in a different discipline from my Master’s degree? | What documents are required for PhD admission? | What is a research proposal, and why is it important? | Does Cademyx award PhD degrees? | Does Cademyx guarantee PhD admission? | Can I pursue a PhD while continuing my job?
- **OG:** website · https://cademyx.com/assets/images/hero/programs/phd-admission.jpg (1376x768) · alt "PhD Admission Program"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (3 imgs) · **Schema:** Organization, Service, BreadcrumbList · **Links:** 44 links / 32 unique; inbound from 136 pages
- **Status:** Pass

#### Program: Doctor of Business Administration — `https://cademyx.com/programs/dba-program`

- **Title (49):** Doctor of Business Administration (DBA) | CademyX
- **Description (148):** A doctoral pathway for experienced professionals seeking to advance expertise through strategic leadership, applied research and business decisions.
- **Keywords:** primary `DBA program`; secondary Doctor of Business Administration | executive doctorate | CademyX
- **Canonical:** https://cademyx.com/programs/dba-program
- **H1:** Doctor of Business Administration
- **H2:** DBA Programme Overview & Advisory Summary | Redefining leadership through applied research | Designed for professionals who think beyond management | Turn professional experience into research-driven expertise | Choose your business research direction | DBA or PhD: which doctoral pathway fits your goals? | A structured journey from business knowledge to doctoral research | What you develop through a DBA | Your academic journey, structured with clarity | Where can a DBA take your professional journey? | Who can apply for a DBA? | An informed decision starts with transparency | Everything you need to know about the DBA | Your experience has a story. Let research give it direction.
- **H3:** DBA Programme Overview | Corporate executives | Entrepreneurs and founders | Management consultants | Academicians and researchers | Industry professionals | Public and institutional leaders | Advanced business knowledge | Strategic leadership | Applied research | Organisational impact | Academic development | Professional advancement | Strategic management | Business analytics | Human resource management | Finance and investment management | Digital transformation | Marketing management | Operations and supply chain | Entrepreneurship and innovation | Advanced business and management | Research methodology | Applied business analysis | Doctoral research development | Dissertation and academic evaluation | Academic profile assessment | University and program mapping | Application and documentation guidance | Admission coordination | Academic journey support | Documents commonly requested | What is a Doctor of Business Administration (DBA)? | What is the difference between a DBA and a PhD? | Who is eligible for a DBA program? | Can working professionals pursue a DBA? | What is the duration of a DBA? | Is the DBA available online? | What specialisations are available in a DBA? | Does a DBA require a dissertation? | Can a DBA support career advancement? | How does Cademyx assist DBA applicants?
- **OG:** website · https://cademyx.com/assets/images/hero/programs/dba-program.jpg (1376x768) · alt "DBA Program"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (3 imgs) · **Schema:** Organization, Service, BreadcrumbList · **Links:** 43 links / 32 unique; inbound from 136 pages
- **Status:** Pass

#### Blog: Navigating Academic Pathways: How to Choose the Right Degree for Long-Term Intellectual and Career Growth — `https://cademyx.com/blog/navigating-academic-pathways`

- **Title (59):** How to Choose the Right Degree: Academic Pathways | CademyX
- **Description (158):** Learn how to choose the right degree by weighing curriculum depth, faculty fit and multi-year milestones, not short-term trends. A practical guide by CademyX.
- **Keywords:** primary `how to choose the right degree`; secondary academic pathways | degree selection | career growth | Academic Guidance | CademyX
- **Canonical:** https://cademyx.com/blog/navigating-academic-pathways
- **H1:** Navigating Academic Pathways: How to Choose the Right Degree for Long-Term Intellectual and Career Growth
- **H2:** 1. The Modern Paradigm Shift in Degree Selection | 2. Foundational Theory vs. Rapid Specialization | 3. Evaluating Institutional Culture and Faculty Alignment | 4. Designing Your Multi-Year Milestone Blueprint | 5. Making Decisions From Clarity, Not Speculation
- **H3:** Looking for Individual Academic Guidance?
- **OG:** article · https://cademyx.com/assets/images/blog/academic-pathways-guide.webp (1376x768) · alt "Navigating Academic Pathways: How to Choose the Right Degree for Long-Term Intellectual and Career Growth"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (3 imgs) · **Schema:** Organization, BlogPosting, BreadcrumbList · **Links:** 44 links / 32 unique; inbound from 1 pages
- **Status:** Pass

#### Thank You (utility) — `https://cademyx.com/thank-you`

- **Title (36):** Thank You for Your Enquiry | CademyX
- **Description (83):** Your information has been submitted successfully. Thank you for contacting CademyX.
- **Keywords:** primary ``; secondary —
- **Canonical:** https://cademyx.com/thank-you
- **H1:** (client-rendered)
- **H2:** —
- **H3:** —
- **OG:** website · https://cademyx.com/assets/og.png (1672x941) · alt "CademyX — Academic Guidance & Advisory Platform"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (2 imgs) · **Schema:** Organization · **Links:** 38 links / 32 unique; inbound from 0 pages
- **Status:** Pass (noindex utility)

#### Cookie Preferences (utility) — `https://cademyx.com/cookie-preferences`

- **Title (28):** Cookie Preferences | CademyX
- **Description (150):** Manage and customize your cookie consent preferences on CademyX. Control strictly necessary, functional, analytics, and marketing cookies at any time.
- **Keywords:** primary ``; secondary —
- **Canonical:** https://cademyx.com/cookie-preferences
- **H1:** Cookie Preferences
- **H2:** Strictly Necessary Cookies | Functional Cookies | Performance & Analytics Cookies | Marketing & Outreach Cookies
- **H3:** —
- **OG:** website · https://cademyx.com/assets/og.png (1672x941) · alt "CademyX — Academic Guidance & Advisory Platform"
- **Twitter:** summary_large_image; title/description/image/image:alt set
- **Images:** Complete (2 imgs) · **Schema:** Organization · **Links:** 42 links / 32 unique; inbound from 136 pages
- **Status:** Pass (noindex utility)

---

## C. Technical SEO Report

### C.1 Sitemap — `https://cademyx.com/sitemap.xml`
- Implemented in `src/app/sitemap.ts` (one implementation; no duplicates). Returns **HTTP 200**, `application/xml`, well-formed `<urlset>`.
- **134 URLs:** 9 static + 15 categories + 109 programs + 1 blog post. Every URL is absolute HTTPS on the apex domain, has no trailing slash, and resolves to 200 with a matching self-canonical.
- Excluded: `/thank-you`, `/cookie-preferences` (both noindex), `/api/*`, the 404 page, and all redirect sources.
- `lastmod` is only set where a real date exists: the legal pages use their "Last Updated" dates, and the blog post uses `publishedAt`. No dates were invented.
- Note: the **live** sitemap currently lists 135 URLs, including `/cookie-preferences` (which is noindex). The corrected sitemap is in the uncommitted work, so this is fixed once deployed.

### C.2 robots.txt — `https://cademyx.com/robots.txt`
```
User-Agent: *
Allow: /
Disallow: /api/

Host: https://cademyx.com
Sitemap: https://cademyx.com/sitemap.xml
```
Valid. CSS, JS (`/_next/`), images and `/assets/` are not blocked. Only the API is disallowed. Utility pages use `noindex`, not robots.txt. `Host` is a Yandex-only directive that Google ignores; it is harmless.

### C.3 Canonical, indexability and redirects (measured on the production build)
| Check | Result |
|---|---|
| Self-referencing canonical on all 134 indexable pages | ✅ |
| `?utm_source=test` → 200, canonical points to the clean URL | ✅ |
| Trailing slash `/about/` → **308** `/about` (single hop) | ✅ |
| Legacy `/programs/law` → 308 `/program-categories/law`; `/program-categories/bachelor-programs` → 308 `/programs` | ✅ (single hop, no chains or loops) |
| `/does-not-exist` → **404** + noindex | ✅ |
| `/programs/x`, `/blog/x`, `/program-categories/x`, `/programs/bba/x` → **404** (were 200 soft-404s) | ✅ fixed |
| Metadata in `<head>` for both Googlebot and normal browsers (server-rendered, not client-only) | ✅ |
| Live `http://cademyx.com` → 308 `https://cademyx.com/` | ✅ |
| Live `https://www.cademyx.com` | ❌ **TLS error `SEC_E_WRONG_PRINCIPAL`**: the certificate does not cover `www` (see D) |

### C.4 Structured data
| Type | Where | Notes |
|---|---|---|
| `Organization` | every page (`@id …/#organization`) | Name, logo, address, phone, email and social profiles exactly as published on the site. No ratings, reviews or accreditations. Changed from `EducationalOrganization` because CademyX is an advisory service, not a school. |
| `WebSite` | `/` | `publisher` → Organization. No SearchAction (the site has no URL-addressable search). |
| `BreadcrumbList` | 130 pages (all except home, legal pages, utility pages) | Mirrors the visible breadcrumb trail. |
| `Service` | 109 program pages | "{Program} Admission Guidance", provider = CademyX. |
| `BlogPosting` | blog article | headline, image, datePublished/dateModified, author, publisher. |
| ~~`FAQPage`~~ | removed from `/schedule-a-consultation` | Since Aug 2023 Google shows FAQ rich results only for authoritative government and health sites, so the markup gave no benefit. The visible FAQ is unchanged. |
| ~~`EducationalOccupationalProgram`~~ | removed from 109 program pages | It named CademyX as the program provider, which is inaccurate, and `timeToComplete` was not ISO-8601. |

All 136 pages' JSON-LD parses as valid JSON, and every URL in it is absolute and canonical. *Recommended:* run 2–3 URLs through Google's Rich Results Test after deploying. That test is external and was not run here.

### C.5 Headings
- Every indexable page has exactly one H1 that describes the page. No duplicate H1s across pages.
- Static pages now go H1 → H2 → H3 in source order.
- On the 127 dynamic or partially prerendered pages (program, category and blog detail, plus the `/programs` catalogue), the page body is still delivered as a streamed Suspense segment after the footer. In raw source order the footer's H3s ("Explore / Programs / Support / Contact") therefore come before the H1. The streamed segment is in the same HTTP response and is moved into place by inline script, so Google (which renders JavaScript) sees the correct order. Fixing this would mean restructuring the routes' Suspense and `params` handling under Cache Components. That was not done, to avoid risk to the build.
- Program-detail FAQ H3s repeat the program title verbatim, e.g. "B.Ed. (where eligible under applicable rules)", in 5 headings. This is a content-template observation only.

### C.6 Images
- 796 `<img>` across 136 pages: **0 missing alt**. All use `next/image` with `sizes`, which serves optimised formats via `/_next/image`. Hero images on `/`, `/about`, `/contact` and program detail pages use `priority` (`fetchpriority="high"`). Legal, blog and consultation heroes load eagerly. Below-the-fold images are `loading="lazy"`. CLS measured as 0 on all audited pages.
- Changed: the three legal-page background images (20% opacity, decorative) now have `alt=""`.
- Alt text on program cards is the program name (e.g. "BBA") next to the same visible title. This is acceptable, not keyword-stuffed.
- **Source files are large:** most hero and program JPGs are 760 KB–1 MB, and `og.png` is **1.5 MB**. `next/image` re-encodes them for page display, but OG/Twitter crawlers download the original. Compressing `og.png` to under 300 KB is recommended; some messengers, such as WhatsApp, skip large previews.
- **51 pages use an OG image narrower than 1200 px** (800×600 or 800×520 program placeholders such as `global-admissions-mastery.png`). These still work for `summary_large_image` (minimum 300×157), but 1200×630 is recommended. These pages are marked *Warning* in the table.

### C.7 Performance & Core Web Vitals — **measured** (Lighthouse 12, mobile emulation, simulated slow-4G, local production build)
| Page | Perf | A11y | Best Pr. | SEO | LCP | CLS | TBT | FCP |
|---|---|---|---|---|---|---|---|---|
| `/` | 80 | 100 | 100 | **100** | 5.4 s | 0 | 40 ms | 1.2 s |
| `/programs/bba` | 81 | 100 | 100 | **100** | 5.2 s | 0 | 50 ms | 1.2 s |
| `/program-categories/law` | 83 | 100 | 100 | **100** | 4.7 s | 0 | 40 ms | 1.2 s |
| `/blog/navigating-academic-pathways` | 84 | 96 | 100 | **100** | 4.6 s | 0 | 30 ms | 1.2 s |
| `/about` | 82 | 100 | 100 | **100** | 4.9 s | 0 | 30 ms | 1.2 s |

- INP needs real-user data and cannot be measured in a lab run. TBT (30–50 ms) is the lab stand-in and is good.
- LCP is the hero image (`fetchpriority="high"` already). Most of the time is download plus render delay of the hero image under throttling. Lighthouse estimates −187 KiB from image delivery, −420 ms from render-blocking CSS, −50 KiB of unused JS and −14 KiB of legacy JS. Real-world LCP on Vercel's CDN will differ; check the field data in Search Console → Core Web Vitals.
- Fonts: `next/font` with `display: swap`, self-hosted. No issue was flagged.
- Blog a11y (96): low-contrast `#6573A8` small text in the share box, and a "Copy" button whose `aria-label` doesn't contain its visible text. These are design-level and were left unchanged.
- **Trade-off of removing `src/app/loading.tsx`:** on client-side navigation, the generic "Loading CademyX academic portal…" spinner no longer flashes. The previous page stays visible until the next one is ready. Partial Prefetching makes static pages near-instant, and the dynamic routes keep their own skeletons. Restore the file if you prefer the spinner; SEO is still fine either way, because Google renders JavaScript.

### C.8 Duplicate content and metadata
No duplicate titles, descriptions or H1s across the 134 indexable pages. Program pages share a template, but each has its own description and eligibility text. Many program descriptions end with the same boilerplate sentence ("CademyX delivers comprehensive undergraduate counseling…"), which reduces how distinct the pages are (see D).

---

## D. Pending Issues — owner action required

| # | Issue | Impact | Action |
|---|---|---|---|
| 1 | **`https://www.cademyx.com` has a TLS certificate error** (cert does not cover `www`). `http://www` redirects to that broken URL. | Visitors and crawlers using `www` hit a browser security error. | In Vercel → Project → Domains, add `www.cademyx.com` set to **redirect (308) to `cademyx.com`**. Vercel will then issue the certificate. |
| 2 | **No Google Search Console verification code.** The code supports `GOOGLE_SITE_VERIFICATION` (rendered as `<meta name="google-site-verification">`), but no value is set. None was invented. | Can't verify via an HTML tag. | Prefer DNS verification of a **Domain property** (below). If you use the meta tag, set `GOOGLE_SITE_VERIFICATION` in Vercel env vars **and redeploy**, because pages are statically built. |
| 3 | **Program → category data mismatches** in `src/data/programs.ts`. Examples: MBBS, BDS, B.Sc. Nursing, B.Pharm, B.Ed., B.Sc. Agriculture and B.Sc. Aviation are under *Management & Business*; BA, BA English, B.Sc. Physics, B.Arch and B.P.Ed. are under *Computer Science & IT*; B.Sc. Computer Science and M.Sc. Computer Science are under *Commerce & Finance*; Commercial Pilot Training is under *Artificial Intelligence*. | Wrong visible breadcrumbs, BreadcrumbList schema and category listings. This hurts relevance signals. | Re-assign these, or add new disciplines (Healthcare, Science, Arts & Humanities, Education, Agriculture, Aviation, Architecture). Not changed, because it is a business decision. |
| 4 | **Home-page testimonials are placeholders.** `src/data/testimonials.ts` labels them "representative developmental samples… should be replaced with official verified student and parent reviews" (`verified: false`). They render on the live homepage ("Elena R.", "Marcus K.", "David & Sarah T."), and one mentions a "STEM Research Fellowship" that is not a listed program. | Presenting sample reviews as real is misleading to users and against Google's review guidelines. | Replace them with genuine, consented reviews, or hide the section. Content was not changed here, and no review/rating schema was added. |
| 5 | **Thin or boilerplate program copy.** All 106 standard program descriptions end with the same sentence. Some short descriptions are very brief (Full Stack Development: "Modern web architectures."). | Lower distinctness. Four descriptions are 123–129 chars. | Write 1–2 unique sentences per program: eligibility, duration and career outcomes, from verified sources. |
| 6 | **Small or placeholder OG images** on 51 program pages (800 px wide), and a 1.5 MB `og.png`. | Weaker social previews. | Supply 1200×630 images per discipline. Compress `og.png`. |
| 7 | **Only one blog article.** | Limited topical authority and few internal links into program pages. | Publish guides that link to the program and category pages. Fill `seoTitle`, `seoDescription` and `keywords` per post (fields now supported). |
| 8 | Dynamic routes stream their body after the footer (C.5). | Minor, non-JS crawlers only. | Optional refactor: await `params` outside `<Suspense>` once compatible with Partial Prefetching. |
| 9 | Legal pages have no on-page breadcrumb (only "Return to Homepage"), so they have no BreadcrumbList. | Minor. | Optional. |
| 10 | **Deploy.** The live site still serves the previous build. | None of these fixes is live yet. | Commit and deploy, then follow section F. |

---

## E. Final Verification (all actually executed on 2 Dec 2026)

| Check | Command / method | Result |
|---|---|---|
| TypeScript | `npx tsc --noEmit` | ✅ exit 0 |
| ESLint | `npx eslint` | ✅ exit 0: 0 errors, 0 warnings (an unused-import warning in `programs/[slug]` was fixed) |
| Production build | `npx next build` | ✅ exit 0, 145 static/PPR pages generated, Proxy compiled |
| Route-level SEO validation | Crawl of all 136 URLs on `next start` with a Googlebot UA | ✅ 134/134 indexable pages: title 40–60, description 123–160, single H1, self-canonical, full OG + Twitter, valid JSON-LD. 0 duplicates. |
| Sitemap validation | Fetched `/sitemap.xml` | ✅ 200, `application/xml`, well-formed, 134 URLs, all return 200 |
| robots.txt validation | Fetched `/robots.txt` | ✅ 200, contents as in C.2 |
| Metadata and canonical in rendered HTML | Checked with both a Googlebot and a browser UA | ✅ in `<head>` for both |
| Internal link check | Every unique internal `href` found on all 136 pages was requested | ✅ 0 broken, 0 redirecting |
| 404 behaviour | 4 unknown-slug probes and 1 global probe | ✅ all HTTP 404 |
| Lighthouse | 5 key pages, mobile | ✅ SEO 100 on all (scores in C.7) |
| Live domain | `curl` against `cademyx.com` | http→https ✅ · `www` TLS ❌ (D.1) |
| Rich Results Test / Search Console | — | ⚠️ **Not run.** These need external Google tools and an authorised account. Nothing has been submitted to Google, and no indexing status is claimed. |

---

## F. Google Search Console — indexing instructions

1. **Add a property.** Go to https://search.google.com/search-console → *Add property* → **Domain** → enter `cademyx.com`. A Domain property covers http/https and www/non-www.
2. **Verify.** Add the TXT record Google shows at your DNS provider (or in Vercel DNS if Vercel hosts the nameservers). Wait for it to propagate, then click *Verify*. *Alternative:* create a URL-prefix property for `https://cademyx.com/` and choose *HTML tag*. Set the content value as `GOOGLE_SITE_VERIFICATION` in Vercel → Settings → Environment Variables (Production), then **redeploy**.
3. **Submit the sitemap.** Go to *Indexing → Sitemaps*, enter `sitemap.xml`, and submit. You should see "Success" with 134 discovered URLs.
4. **Inspect key URLs.** Use *URL Inspection* on `https://cademyx.com/`, `/programs`, `/programs/phd-admission-program`, `/programs/dba-program`, `/programs/honorary-doctorate`, `/program-categories/management-business` and `/blog/navigating-academic-pathways`. Check that *View crawled page* shows the new title and canonical, and that *User-declared canonical = Google-selected canonical*.
5. **Request indexing** for each of those updated pages (there is a daily quota of roughly 10–12). The rest will be found through the sitemap.
6. **Monitor.** Check *Indexing → Pages* weekly for "Soft 404", "Duplicate without user-selected canonical", "Crawled – currently not indexed" and "Page with redirect". Also check *Experience → Core Web Vitals* (field LCP/INP), *Enhancements → Breadcrumbs* for schema errors, and *Links* for internal-link coverage.
7. Optionally, repeat steps 1–3 in **Bing Webmaster Tools** (it can import the Search Console property).
