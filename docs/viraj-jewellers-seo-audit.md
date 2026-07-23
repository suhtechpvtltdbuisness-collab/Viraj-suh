# Viraj Jewellers Complete SEO Audit and Optimization Plan

**Audit date:** 23 July 2026  
**Audit scope:** Repository source, production build output, route inventory, static assets, metadata, schema, internal links, forms, APIs, and declared SEO configuration  
**Declared site:** `https://virajjewellers.com`  
**Live crawl status:** Not completed; DNS for the declared domain did not resolve during the audit. Production HTTP status, index coverage, rankings, GBP visibility, backlinks, Search Console data, Core Web Vitals, and competitor SERPs are therefore unverified.

## 1. Executive summary

The site has a useful local SEO foundation: descriptive service/location slugs, a large set of intent-aligned pages, internal CTAs, FAQ/article/service schema attempts, a sitemap, robots rules, local business data, and a clear cash-for-gold theme.

The highest risks are not keyword gaps. They are identity, deployment, canonical, data integrity, and content-quality issues:

| Priority | Finding | Why it matters |
|---|---|---|
| P0 | Database credential is hard-coded in `lib/mongodb.ts` | Secret compromise and unauthorized access risk; rotate immediately. |
| P0 | `output: "export"` conflicts with database-backed API routes | Static hosting will not serve the lead APIs; conversion journeys can fail in production. |
| P0 | Root `<head>` hard-codes root description/canonical/OG tags while route metadata adds a second set | Generated pages contain duplicate descriptions/canonicals; search engines may select the wrong URL or snippet. |
| P0 | NAP, phone, address, years, ratings, and credentials conflict across source | Local trust, entity understanding, and schema eligibility are damaged. |
| P0 | Referenced public assets do not exist | Broken favicons, manifest, app icons, and social images; poor crawl/share quality. |
| P0 | `npm audit --omit=dev` reports 20 vulnerabilities, including a critical Next.js advisory | Security and maintenance risk. Upgrade and regression-test before release. |
| P1 | Thin service/location pages and placeholder-like content | Low usefulness, cannibalization, weak conversion, and poor local relevance. |
| P1 | Sitemap generator omits `/locations/noida` while committed sitemap includes it | Sitemap drift and inconsistent publishing process. |
| P1 | Googlebot group can override the general `/test/` disallow | The public API-testing surface may be crawlable. |
| P1 | Hreflang points to nonexistent `/hi` and `/mr` routes | Invalid alternates and potential language targeting confusion. |
| P1 | Public `/test` and `/api/reindex` surfaces lack production access control | Operational/security exposure and crawl noise. |
| P1 | Build passes but lint fails with JSX entity errors | Code quality gate is disabled during build and release defects can pass. |
| P2 | No verified GA4/GSC/Clarity/GTM implementation or event wiring | Organic and lead performance cannot be measured reliably. |

**Recommendation:** Fix P0 issues and confirm business identity before scaling content, backlinks, or location pages. Do not publish a larger keyword footprint on top of conflicting facts.

## 2. Evidence and method

### Inspected

- All public route files under `app/**/page.tsx`.
- Shared components under `components/sections` and relevant UI/form usage.
- `app/layout.tsx`, `middleware.ts`, `next.config.js`, `public/robots.txt`, `public/sitemap.xml`, `scripts/generate-sitemap.ts`.
- API routes and MongoDB models.
- Local `npm run build`, `npm run lint`, `npm audit --omit=dev`, and generated `out/` output.
- Static asset inventory and references to public paths.

### Validation results

- `npm ci`: completed; npm reported 20 vulnerabilities in the installed tree.
- `npm run build`: **passes**; Next generated 42 static pages/routes and an `out/` directory.
- `npm run lint`: **fails** on existing `react/no-unescaped-entities` errors, with additional warnings for inline analytics, custom font loading, and hook dependencies.
- `npm start`: **fails by configuration** because Next reports that `next start` does not work with `output: "export"`.
- Static `out/` probing: `/api/gold-check` and `/api/contact` are not present as working API endpoints in the static output; `/api/reindex` is exported as a static JSON response.
- `curl https://virajjewellers.com`: DNS resolution failed in the audit environment, so no production crawl or server-header audit is claimed.

## 3. Business and local SEO assumptions to resolve

The code contains multiple conflicting facts. Until the owner confirms them, mark the affected copy/schema as **unverified**:

| Entity field | Conflicting values in source | Required action |
|---|---|---|
| Phone | `+91-9810100561`; `+91-9876543210` | Pick one primary number and document tracking/secondary numbers. |
| Address | `O-14, Lajpat Nagar-II`; `C-159, Roxy Chowk`; `Shop No. 45, Central Market` | Confirm exact public address and map pin. |
| Email | `cashforgolddelhi@gmail.com`; `support@virajjewellers.com` in metadata | Confirm monitored customer-facing email. |
| Founding year | 1985 and 1995 | Confirm with registration/business history. |
| Rating/reviews | 4.8/247 in global schema; 4.9/427 on comparison page; four named testimonials | Use one review source/count/rating, only if verifiable and permitted. |
| Customer count | 10,000+ and 200+ reviews/other figures | Provide evidence or remove. |
| Credentials | Authorized SBI Approver, licensed money lender, insured storage, GST/government compliance | Provide documentation and legal-approved wording. |
| Hours | Mon–Sat 10:00–19:00, Sunday closed; footer also says emergency 24/7 and service timing 24/7 | Confirm store, phone, and doorstep hours separately. |
| Coverage | Delhi NCR, South Delhi, Noida, Gurgaon, Faridabad, Ghaziabad | Confirm actual service area and any branch locations. |

## 4. Technical SEO audit

### 4.1 Crawlability and indexation

| Check | Status | Evidence / impact | Recommendation |
|---|---|---|---|
| Robots file exists | Pass with issues | `public/robots.txt` allows `/`, disallows `/api/` and `/test/`, and declares sitemap. | Keep a small, explicit rule set; do not rely on robots to protect private APIs. |
| Googlebot-specific rules | Fail | A separate `User-agent: Googlebot` group contains `Allow: /` but omits the general disallows. Google may crawl `/test/` and other paths. | Put disallows in the Googlebot group too, or remove the separate group. Add `noindex`/auth for utility pages. |
| Sitemap exists | Pass with drift | `public/sitemap.xml` has 31 URLs; generator has 30 routes and omits Noida. | Generate from one route registry; validate every URL against published canonical pages. |
| API exclusion | Partial | Robots disallow APIs, but APIs are not a security boundary and static export leaves them inconsistent. | Require auth/rate limits and deploy on a server/API origin. Return `X-Robots-Tag: noindex, nofollow` on utility endpoints where appropriate. |
| Test page exclusion | Fail | `/test` is in the app and not in the sitemap. Robots intent may be overridden for Googlebot; no route-level `noindex` is shown. | Remove from production or protect it; add `noindex` and `X-Robots-Tag: noindex, nofollow`. |
| Utility reindex endpoint | Fail | `/api/reindex` is public and sends requests to search-engine ping endpoints. | Remove it, restrict to authenticated admin use, or replace with Search Console submission workflow. |
| Hreflang | Fail | Root metadata references `/hi` and `/mr`; no routes exist in the repository. | Remove alternates until localized pages are real and reciprocally linked, then generate them per page. |
| Dynamic content | Partial | Live rates are fetched client-side; most blog text is statically rendered. | Make important explanatory content server-rendered; rate freshness may remain client-side with accessible fallback. |
| Pagination | Not applicable currently | Blog has a finite list and no pagination/filter route. | Add pagination only when content volume requires it; use canonical/prev-next strategy appropriate to implementation. |
| Crawl budget | Low current risk | Site is small; no large faceted system exists. | Prioritize canonical/indexation correctness over crawl-budget tuning. |

### 4.2 URL, canonical, redirect, and status handling

| Check | Status | Evidence / impact | Recommendation |
|---|---|---|---|
| URL slugs | Mostly good | Service/location/blog slugs are descriptive and lowercase except `/News`. | Rename to `/news`; 301 redirect `/News` if it has been published. |
| Canonical uniqueness | Critical fail | Root layout hard-codes `https://virajjewellers.com`; route metadata also emits route-specific canonicals. Local generated HTML contains two canonical links on pages such as `/about`, one root and one page URL. | Remove manual canonical tags from `<head>` and use Next metadata `alternates.canonical` once per route. |
| Description uniqueness | Critical fail | Root `<head>` contains a fixed description in addition to route metadata; generated pages have two descriptions. | Remove hard-coded manual description and generate only route metadata. |
| OG/Twitter uniqueness | Fail | Manual root OG/Twitter tags are repeated with metadata; route pages inherit homepage URL/title/image. | Define page-level `openGraph`/`twitter` metadata from route data or use one safe default only when no page override exists. |
| Trailing slash policy | Unknown | Source mixes canonical root with and without slash; no explicit redirect policy. | Choose slash/no-slash, configure hosting redirect, and use the same format everywhere. |
| Host policy | Unknown | Source uses `virajjewellers.com`; News canonical uses `www.virajjeweller.com` (different spelling and host). | Confirm domain; redirect all variants to one HTTPS origin. |
| Redirects | Missing/unknown | No redirect configuration is present in `next.config.js`; live server was unavailable. | Add explicit old/alternate URL redirects and test status codes. |
| 404 | Partial | Next generated a 404 page, but the shared root canonical/description metadata is inherited. No custom `not-found.tsx` exists. | Add useful custom 404 with navigation/search/contact CTA and correct noindex/canonical behavior. |
| Static export | Critical fail for forms | `output: "export"` creates static files, while server APIs depend on MongoDB. `next start` refuses to run. | Select server runtime or external API architecture before launch. |
| Duplicate output formats | Risk | `out/` contains `.html` and `.txt` representations for several routes; hosting behavior is unknown. | Validate deployed URL normalization and ensure one content URL is indexable. |

### 4.3 Metadata and head audit

The root metadata in `app/layout.tsx` is over-specified and duplicated. It includes a title, description, keywords, OG/Twitter, canonical, alternates, manual `<meta>` tags, manual OG/Twitter tags, JSON-LD, font hints, preload hints, and fixed business content. The output shows that route-level metadata does not cleanly replace all manual tags.

Required head policy:

1. Put `metadataBase` in the root layout.
2. Keep only safe global defaults in the root metadata object.
3. Put route-specific title, description, canonical, robots, OG, Twitter, and schema in route metadata/data.
4. Remove manual duplicate `<meta name="description">`, `<link rel="canonical">`, fixed OG/Twitter tags, the keywords tags, and invalid alternates.
5. Use one social image that exists in `public/` or a verified absolute CDN URL.

### 4.4 Structured-data audit

#### Current implementation

- Global `Organization`, `LocalBusiness`, `OfferCatalog`, `WebSite`, `BreadcrumbList`, and `FAQPage` graph in `app/layout.tsx`.
- Global `Service` and standalone `AggregateRating` scripts in `app/layout.tsx`.
- Page-level FAQ, HowTo, Article, Product-like rate data, and LocalBusiness/review data on selected routes.

#### Problems

- Global homepage breadcrumb and FAQ data are emitted on every route, where they do not describe the page.
- LocalBusiness phone/address/hours/ratings conflict with visible content and other pages.
- A standalone `AggregateRating` is not a safe substitute for a valid reviewed entity and must represent visible, verifiable reviews.
- `Product`/`Offer` markup on a live-rate page may be semantically wrong for a buyer service unless it represents an actual offer with terms, availability, price, currency, and a valid product/service model.
- Review/FAQ/HowTo eligibility depends on visible content and search-engine policy; schema cannot manufacture rich results.
- The global schema includes sameAs URLs that may be placeholders or unverified.

#### Recommended schema ownership

| Schema | Where | Condition |
|---|---|---|
| `Organization` | Root/homepage | One verified organization identity. |
| `LocalBusiness` | Contact and real location page | Exact visible NAP, hours, geo, URL, and verified branch. |
| `WebSite` | Homepage/root | Site identity; add `SearchAction` only if `/search?q=` is implemented. |
| `BreadcrumbList` | Breadcrumb-bearing inner pages | Breadcrumbs must be visible and match canonical URL. |
| `Service` | Service pages | Describe an actual service, provider, area, and visible scope. |
| `FAQPage` | FAQ/service page | Questions and answers visible on that page; keep concise and factual. |
| `Article` | Complete blog/news articles | Add author, publisher, dates, image, main entity, and visible article content. |
| `HowTo` | Step-by-step article | Steps, tools/materials, time/cost where applicable, and visible content must match. |
| `Review`/`AggregateRating` | Testimonials/local page | Only with consented, attributable, visible reviews and a verifiable rating source. |
| `ContactPage` | Contact route | Contact page identity and verified contact details. |
| `CollectionPage`/`ItemList` | Blog/service/location hub | List actual linked pages. |
| `Product` | Only for a real product | Do not use as a generic rich-result tactic for a buying service. |

## 5. On-page SEO audit and page-level plan

Titles and descriptions below are **drafts**. Confirm business facts and keyword demand before publishing. Character counts should be checked after final copy; no search-volume or difficulty data was available in the repository.

| URL | Draft title | Draft meta description | H1 | H2/H3 and content requirements | Target intent / priority / schema |
|---|---|---|---|---|---|
| `/` | Cash for Gold in Lajpat Nagar, Delhi \| Viraj Jewellers | Sell gold in Lajpat Nagar with transparent purity testing, live-rate estimates, and a clear same-day evaluation process. Call or visit Viraj Jewellers. | Cash for Gold in Lajpat Nagar, Delhi | What happens when you sell; How purity and weight affect value; Documents and payment; Why choose us; FAQ; Visit us | Commercial local / P0 / Organization, WebSite, LocalBusiness only after verification, Service, FAQ if visible. |
| `/about` | About Viraj Jewellers \| Gold Buyer in Lajpat Nagar | Learn about Viraj Jewellers, the evaluation process, team, credentials, and customer-first approach in Lajpat Nagar. | About Viraj Jewellers | Our history; Testing and documentation; Team/credentials; Trust and privacy; Visit | Brand/local trust / P1 / Organization/AboutPage. |
| `/contact` | Contact Viraj Jewellers \| Cash for Gold in Lajpat Nagar | Find the verified Viraj Jewellers address, phone, hours, directions, and evaluation contact for Lajpat Nagar. | Contact Viraj Jewellers | Address and hours; Call or directions; What to bring; Contact form/privacy | Navigational/local / P0 / ContactPage, LocalBusiness. |
| `/faq` | Cash for Gold FAQ \| Lajpat Nagar Delhi | Answers about selling gold, purity testing, documents, payment timing, accepted items, and visiting Viraj Jewellers in Lajpat Nagar. | Cash for Gold FAQs | Selling process; Purity and valuation; Documents; Payment; Safety/privacy | Informational-commercial / P1 / FAQPage. |
| `/testimonials` | Customer Reviews \| Viraj Jewellers Lajpat Nagar | Read verified customer experiences about the evaluation process, payment, and service at Viraj Jewellers. | Customer Reviews of Viraj Jewellers | Review source and dates; What customers mention; Contact | Trust / P1 / Review only if verifiable; otherwise no rating schema. |
| `/news` | Gold Market and Business Updates \| Viraj Jewellers | Read current gold-market, service, and store updates from Viraj Jewellers in Lajpat Nagar. | Viraj Jewellers News and Updates | Market updates; Service updates; Announcements; archive/date filters | Informational/brand / P2 / CollectionPage, Article on each true item. |
| `/blog` | Gold-Selling Guides for Delhi \| Viraj Jewellers Blog | Practical guides to gold rates, purity, documents, buyers, silver, diamonds, and selling gold in Delhi. | Gold-Selling Guides for Delhi | Selling guides; Rates and purity; Services; Latest articles | Informational/commercial / P1 / CollectionPage/ItemList. |
| `/gold-rates-today` | Gold Rate Today in Delhi \| 24K and 22K per Gram | Check the latest displayed 24K and 22K gold rates per gram, source timestamp, calculation assumptions, and evaluation disclaimer. | Gold Rate Today in Delhi | 24K/22K rates; How rates are sourced; Purity table; Estimate disclaimer; FAQ | Informational/commercial / P1 / WebPage; Product/Offer only if valid. |
| `/best-gold-buyer-lajpat-nagar` | How to Choose a Gold Buyer in Lajpat Nagar | Compare the factors that matter when choosing a gold buyer: testing, rate explanation, documents, payment, reviews, and location. | How to Choose a Gold Buyer in Lajpat Nagar | Evaluation checklist; Price transparency; Documents; Questions to ask; FAQs | Commercial comparison / P1 / Service, FAQ; review only with evidence. |
| `/locations/lajpat-nagar` | Cash for Gold in Lajpat Nagar, Delhi \| Visit Viraj Jewellers | Visit the verified Lajpat Nagar location for gold evaluation. See areas served, hours, directions, testing, and contact details. | Cash for Gold in Lajpat Nagar, Delhi | Store details; Areas served; How to reach us; Evaluation process; FAQ | Local commercial / P0 / LocalBusiness, PostalAddress, GeoCoordinates, Breadcrumb. |
| `/locations/south-delhi` | Gold Buyer Serving South Delhi \| Lajpat Nagar | See how Viraj Jewellers serves South Delhi, including the verified store location, service boundaries, and appointment options. | Gold Buyer Serving South Delhi | Areas served; Store vs doorstep coverage; Process; Contact | Service area / P1 only if materially unique / Service, LocalBusiness. |
| `/locations/noida` | Gold, Silver and Diamond Buyers in Noida \| Viraj Jewellers | Confirmed Noida service information for gold, silver, and diamond evaluation, including coverage, appointment process, and payment. | Gold, Silver and Diamond Buyers in Noida | Noida coverage; Services; Testing; Documents/payment; Contact | Local commercial / P1 only if true / LocalBusiness only for a real branch; Service otherwise. |
| `/services/cash-for-gold` | Cash for Gold in Lajpat Nagar, Delhi \| Transparent Evaluation | Learn how gold is tested, valued, documented, and paid for at Viraj Jewellers in Lajpat Nagar. | Cash for Gold in Lajpat Nagar, Delhi | Process; What we buy; How value is calculated; Documents; Payment; FAQ | Transactional local / P0 / Service, FAQ, Breadcrumb. |
| `/services/sell-gold-lajpat-nagar` | Sell Gold in Lajpat Nagar \| Process and Evaluation | Sell old or unwanted gold in Lajpat Nagar with a clear purity-testing, weighing, quote, and payment process. | Sell Gold in Lajpat Nagar | Accepted items; Step-by-step process; Documents; Deductions; Contact | Transactional local / P1; consolidate if duplicate / Service, Breadcrumb. |
| `/services/gold-buyer-delhi` | Gold Buyer in Delhi \| Testing, Price and Payment | Understand the gold-buying process across the verified Delhi service area, including testing, documents, pricing, and payment. | Gold Buyer in Delhi | Areas served; Testing; Price factors; Documents; Payment; FAQ | Broad local commercial / P1 / Service, Breadcrumb, FAQ. |
| `/services/instant-cash-silver` | Sell Silver in Delhi \| Silver Evaluation and Payment | Learn how silver items are assessed, weighed, valued, and paid for in Delhi. | Sell Silver in Delhi | Items accepted; Purity/testing; Rate and deductions; Documents/payment | Silver commercial / P1 / Service, Breadcrumb. |
| `/services/diamond-buyers` | Diamond Buyers in Delhi \| Valuation and Selling Process | Understand diamond valuation, certification, the 4Cs, documents, and secure payment before requesting an evaluation in Delhi. | Diamond Buyers in Delhi | 4Cs; Certifications; Valuation process; Documents; Security; FAQ | Specialist commercial / P1 / Service, Breadcrumb, FAQ. |
| `/services/old-gold-exchange` | Old Gold Exchange in Delhi \| Evaluation and Upgrade | Learn how an old-gold exchange is calculated, what affects value, and how to request a transparent quote. | Old Gold Exchange in Delhi | Exchange vs sell; Value calculation; Charges/taxes; Eligible items; Process | Transactional / P1 / Service, Breadcrumb, FAQ. |
| `/services/release-pledged-gold` | Release Pledged Gold in Delhi \| Settlement Guidance | Get general guidance on settling a gold loan and releasing pledged gold, with clear limits and expert-contact options. | Release Pledged Gold in Delhi | How settlement works; Documents; Lender coordination; Risks; Contact | Financial/high-stakes / P0 legal review / Service, FAQ; no misleading approval schema. |
| `/blog/[slug]` | Use the article’s unique title plus \| Viraj Jewellers | Use a unique, factual summary of the article and its update date; remove generic suffixes when they reduce clarity. | Article-specific H1 | Introduction; real headings; steps/checklist; source notes; related services; author/update | Informational-commercial / P1 / Article, Breadcrumb, HowTo/FAQ only when appropriate. |
| `/blog/cash-for-gold-lajpat-nagar-delhi-guide` | Cash for Gold in Lajpat Nagar: Complete Guide | A current guide to rates, purity, documents, evaluation, payment, and choosing a gold buyer in Lajpat Nagar. | Cash for Gold in Lajpat Nagar: Complete Guide | Rate/purity; Steps; documents; comparison; FAQ; sources | Local guide / P1 / Article, FAQ if visible, Breadcrumb. |
| `/blog/how-to-sell-gold-in-lajpat-nagar-howto` | How to Sell Gold in Lajpat Nagar: Step-by-Step | Follow a clear checklist for documents, testing, quote review, and payment when selling gold in Lajpat Nagar. | How to Sell Gold in Lajpat Nagar: Step-by-Step | Before visit; Testing; Quote; Payment; after-sale records | How-to local / P1 / Article, HowTo, Breadcrumb. |

### Image SEO plan

Current source uses some descriptive alt text, but the homepage also loads remote Pexels images and social image references that are not present locally. Implement:

- Store approved brand/store/testimonial/process images in `public/images` or a controlled image CDN.
- Use descriptive filenames: `viraj-jewellers-lajpat-nagar-store.webp`, `gold-purity-xrf-testing.webp`, `cash-for-gold-process.webp`.
- Write alt text for informational images; use empty alt for decoration; never stuff location keywords.
- Add width/height or aspect-ratio reservation for all images and map placeholders.
- Convert large JPEGs to WebP/AVIF where supported; keep a useful fallback.
- Do not use stock or remote images as proof of the business.
- Create a social preview image at 1200×630 and reference an asset that actually exists.
- Add an image sitemap only when there is a meaningful, crawlable image set; do not use it to compensate for missing page content.

## 6. Internal linking strategy

### Proposed pillar/silo model

```text
Pillar: Cash for Gold in Delhi
├── Cash for Gold in Lajpat Nagar
├── Sell Gold in Lajpat Nagar
├── Gold Buyer in Delhi
├── Gold Rates Today
├── Best Gold Buyer: evaluation checklist
└── Guides: best price, documents, purity, mistakes

Pillar: Other Precious-Metal Services
├── Sell Silver in Delhi
├── Diamond Buyers in Delhi
├── Old Gold Exchange
└── Release Pledged Gold

Pillar: Local Coverage
├── Lajpat Nagar location
├── South Delhi service area
└── Noida only if verified
```

### Linking rules

- Homepage: link once to each priority service/location and to the rate page; avoid repeated exact-match anchors.
- Service pages: link to the relevant location, contact, FAQ, rate page, one helpful article, and adjacent service only when useful.
- Location pages: link to services actually available there, directions/contact, and one local guide.
- Blog posts: link contextually to one commercial service, one location, one related article, and contact; use natural anchor text.
- Blog index: every listed article must resolve to a complete article and show date/category.
- Use route links (`/services/...`) for page navigation and `#section` only for real homepage anchors.
- Remove or replace `#` placeholder policy/social links and empty `href` values.

## 7. Keyword research and content opportunity model

No current keyword tool data, Search Console export, or live SERP was supplied. The table below is an intent map, not a claimed volume/difficulty report. Validate volume, difficulty, SERP format, and local pack presence with Search Console, Keyword Planner, Google Trends, and a current rank-tracking source before assigning numeric forecasts.

| Cluster | Example primary terms | Secondary/semantic terms | Intent | Qualitative priority | Monthly opportunity / difficulty |
|---|---|---|---|---|---|
| Lajpat commercial | cash for gold Lajpat Nagar; sell gold Lajpat Nagar; gold buyer Lajpat Nagar | old gold, instant cash, purity testing, same-day payment, Central Market | Transactional/local | High | Volume and difficulty unverified; likely high-value local terms. |
| Delhi commercial | gold buyer in Delhi; sell old gold Delhi; cash for gold Delhi | gold valuation, best price, gold selling process, KYC | Transactional/local | High | Unverified; broad terms likely more competitive. |
| Near-me | cash for gold near me; gold buyers near me | open now, directions, trusted, phone number | Transactional/local | High | Unverified; dependent on GBP/local pack. |
| Rates | gold rate today Delhi; 22K gold rate per gram; 24K gold price per gram | live rate, purity, rate calculator, today | Informational/commercial | High | Unverified; freshness and source quality are essential. |
| Process | how to sell gold; documents to sell gold; how gold purity is tested | XRF, weight, deductions, payment, receipt | Informational | Medium-high | Unverified; strong supporting content opportunity. |
| Silver | sell silver Delhi; silver buyer near me | coins, utensils, 925, purity testing | Transactional | Medium | Unverified; build only with real service capability. |
| Diamond | diamond buyers Delhi; sell diamond jewelry Delhi | 4Cs, GIA/IGI, valuation, certificate | Transactional/informational | Medium | Unverified; high trust and expertise requirements. |
| Exchange | old gold exchange Delhi | upgrade jewelry, exchange value, making charges | Transactional | Medium | Unverified; explain policy clearly. |
| Pledged gold | release pledged gold Delhi; clear gold loan | lender settlement, NOC, pledge receipt | Informational/high-stakes | Medium | Unverified; legal/financial review required. |
| Local questions | where to sell gold in Lajpat Nagar; gold buyer hours | directions, metro, documents, payment method | Local informational | High | Unverified; answer from real operations. |

### Keyword governance

- Assign one primary query intent to one canonical page.
- Do not create a page for every neighborhood unless there is unique local value and actual service availability.
- Use GSC query data after 28–90 days to revise titles and content; do not use keyword density as a KPI.
- Avoid repeated claims such as “best,” “highest,” “trusted,” and location phrases in every heading.

## 8. Content SEO plan

### Pillar pages

1. **Cash for Gold in Delhi:** neutral process, purity/weight, price calculation, documents, payment, safety, local coverage.
2. **Gold Rates and Valuation:** rate source, 24K/22K/18K differences, timestamp, estimate formula, deductions, disclaimer.
3. **How to Sell Gold Safely:** buyer checklist, testing, written quote, KYC, payment, receipts, red flags.
4. **Precious-Metal Services:** distinct silver, diamond, exchange, pledged-gold pages, each with real scope.

### Supporting content

- What documents are needed to sell gold in Delhi?
- How XRF gold testing works and what it can/cannot tell you.
- Gold purity marks: 24K, 22K, 18K, 14K and common hallmarks.
- How jewellery weight, stones, making charges, and deductions affect a quote.
- Cash, UPI, and bank-transfer payment: process and documentation.
- How to compare written quotes from gold buyers.
- Selling old, broken, or damaged gold: what changes and what does not.
- Silver purity and the difference between sterling and non-silver “German silver.”
- Diamond certification and the 4Cs before selling.
- How to contact a lender about pledged gold; clearly distinguish general information from financial advice.

### Editorial requirements

- Named author or reviewed-by expert for finance/KYC/diamond content.
- Published and updated date that reflects actual edits.
- Source links for market/regulatory claims.
- A short “What this guide covers” summary and table of contents for long articles.
- One next step, not a wall of promotional copy.
- Content pruning and consolidation every six months.

## 9. Local SEO plan

### Google Business Profile

- Verify the business name, primary category, secondary categories, address/service area, phone, hours, holiday hours, website, and appointment URL.
- Use real storefront, team, testing, and process photographs with accurate metadata.
- Add services matching actual operations; avoid keyword-stuffed business names.
- Publish helpful updates with current dates and no unsupported rate guarantees.
- Request honest reviews after completed transactions; never offer incentives that violate platform policy. Respond to all reviews without exposing PII.
- Track GBP calls, directions, website clicks, messages, and booked visits.

### NAP and citation consistency

Publish the exact same approved NAP on the site, GBP, social profiles, local directories, chamber/trade associations, and relevant industry listings. Audit existing citations before building new ones. Remove duplicate/incorrect listings.

### Local landing pages

- Keep Lajpat Nagar as the primary store page if it is the actual location.
- Use South Delhi as a service-area page only when it adds unique coverage and process information.
- Use Noida only if the business has a real, verifiable presence or operational service there; do not imply a branch when there is only remote coverage.
- Add local landmarks, access instructions, service boundaries, hours, map, and proof of local presence.

### Local schema

Use `LocalBusiness` with the approved name, address, telephone, URL, hours, geo, area served, and image. Do not include rating/review/credential properties until verified and visible.

## 10. Backlink and authority plan

Authority work should follow identity cleanup and useful content. Recommended sources:

- Local chamber, market association, and verified trade directories.
- Relevant jewellery, bullion, gemology, and small-business associations.
- Local news/Delhi business publications for transparent consumer-education stories.
- Partnerships with financial-literacy/community organizations where legitimate.
- Expert commentary on gold purity, safe selling, KYC, or market education.
- Digital PR around verified customer education, not fabricated awards or rate claims.
- Consistent social profiles and brand mentions with approved NAP.

Avoid paid link schemes, mass directory submissions, spun guest posts, private blog networks, “guaranteed ranking” packages, review manipulation, and pages built only for anchor text.

Measure referring-domain quality, relevance, local authority, branded searches, assisted conversions, and ranking movement—not raw link count.

## 11. Analytics and SEO reporting

### Current state

- `app/layout.tsx` hard-codes a Google Ads tag ID.
- `lib/analytics.ts` contains GA-style helpers and event functions, but source review did not establish that they are invoked across the forms.
- Search Console verification is optional through environment variables.
- No verified GA4, GTM, Clarity, Search Console, GBP, or CRM integration was supplied.

### Required setup

- Verify the domain property in Google Search Console.
- Submit the corrected sitemap and inspect canonical/index coverage.
- Configure GA4 with consent, cross-domain rules if needed, and no PII.
- Track calls, directions, quote starts/submits, gold-check results, sell requests, doorstep bookings, and article CTAs.
- Create a CRM/lead export with source and response time; keep PII out of analytics.
- Add uptime/API/third-party rate monitoring.

### Monthly dashboard

- Indexed versus submitted URLs; duplicate/canonical exclusions; crawl errors.
- Impressions, clicks, CTR, average position, and queries by service/location/article.
- GBP calls, directions, website actions, messages, and review velocity.
- Organic qualified leads, call-to-visit rate, response time, and completed transactions where legally and operationally available.
- CWV by template/device; API success/failure rate; live-rate freshness.
- New referring domains and brand mentions.

## 12. Schema starter templates

These examples are templates only. Replace placeholders with confirmed values, output them only on relevant pages, and ensure every fact is visible on the page.

### Organization / LocalBusiness

```json
{
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  "@id": "https://example.com/#localbusiness",
  "name": "CONFIRMED BUSINESS NAME",
  "url": "https://example.com/",
  "telephone": "+91-CONFIRMED",
  "image": "https://example.com/images/storefront.webp",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "CONFIRMED ADDRESS",
    "addressLocality": "Lajpat Nagar",
    "addressRegion": "Delhi",
    "postalCode": "110024",
    "addressCountry": "IN"
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    "opens": "10:00",
    "closes": "19:00"
  }]
}
```

### Service

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Cash for Gold in Lajpat Nagar",
  "serviceType": "Gold evaluation and purchase",
  "url": "https://example.com/services/cash-for-gold",
  "provider": { "@id": "https://example.com/#localbusiness" },
  "areaServed": { "@type": "Place", "name": "Lajpat Nagar, Delhi" },
  "description": "CONFIRMED, VISIBLE SERVICE DESCRIPTION"
}
```

### Breadcrumb

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com/" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://example.com/services" },
    { "@type": "ListItem", "position": 3, "name": "Cash for Gold", "item": "https://example.com/services/cash-for-gold" }
  ]
}
```

### FAQ

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "CONFIRMED VISIBLE QUESTION",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "CONFIRMED VISIBLE ANSWER"
    }
  }]
}
```

### Article

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "ARTICLE TITLE",
  "description": "ARTICLE DESCRIPTION",
  "image": ["https://example.com/images/article.webp"],
  "datePublished": "2026-07-23",
  "dateModified": "2026-07-23",
  "author": { "@type": "Person", "name": "CONFIRMED AUTHOR" },
  "publisher": { "@id": "https://example.com/#organization" },
  "mainEntityOfPage": "https://example.com/blog/slug"
}
```

### ContactPage and SearchAction

Use `ContactPage` on the contact page. Use `SearchAction` only after a real `/search` route exists, accepts the declared parameter, and returns useful results; remove the current global SearchAction until then.

## 13. Prioritized SEO roadmap

### Days 0–30: protect the site and make identity consistent

**High impact / low effort**

- Confirm domain, NAP, phone, email, hours, founding year, service areas, legal entity, credentials, and review source.
- Rotate the exposed MongoDB credential; move secrets to environment variables; inspect git history and database access.
- Decide server runtime versus external API; do not ship a static build that cannot accept leads.
- Remove duplicate manual description, canonical, OG/Twitter, keyword, and invalid hreflang tags.
- Add missing social/favicon/manifest assets or remove their references.
- Correct robots Googlebot grouping; protect/remove `/test` and `/api/reindex`.
- Correct sitemap generator mismatch and remove any URL not intended for indexation.
- Rename `/News` to `/news` with redirect and correct the misspelled canonical domain.

**High impact / high effort**

- Implement secure shared API validation, rate limiting, body limits, safe responses, consent, and PII retention policy.
- Upgrade vulnerable dependencies, starting with Next.js, then run build/lint/security regression tests.

### Days 31–60: improve crawlable content and conversion UX

- Add shared header/footer to public pages and replace scroll-only navigation with route links.
- Establish service/location hubs and consolidate overlapping Lajpat Nagar pages.
- Rewrite thin service/location pages with unique process, proof, FAQs, documents, price logic, and local access information.
- Complete the about/contact/FAQ/testimonial/legal content with verified facts.
- Replace placeholder blog/news content with complete, authored, dated articles and contextual internal links.
- Add page-specific metadata and schema from centralized route data.
- Fix accessibility findings, iframe titles, menu ARIA, visible focus, interactive semantics, and form error associations.

### Days 61–90: measurement and local authority

- Verify GSC, GA4, Ads, GBP, and approved session/UX tooling.
- Implement conversion events without PII and connect lead source to operations/CRM.
- Optimize image delivery, fonts, map loading, live-rate fetching, client hydration, and layout stability.
- Claim/clean citations and build a review-response/request workflow.
- Publish two to four expert-reviewed supporting articles from real customer questions.
- Run a full crawl and structured-data validation on the deployed domain.

### Months 4–6: grow qualified demand

- Use GSC query data to refine titles, content gaps, internal links, and page consolidation.
- Add only verified service-area pages with unique local evidence.
- Build local/industry partnerships and digital PR around consumer education.
- Add rate history or educational data only if source, freshness, and maintenance are reliable.
- Introduce experiment framework for CTA copy, form length, call placement, and proof sections.

### Months 7–12: scale responsibly

- Expand the content cluster into purity, documents, comparison, silver, diamond, and exchange topics based on actual demand.
- Create a controlled author/reviewer workflow for high-stakes financial and valuation content.
- Maintain a six-month content prune and claim/schema audit.
- Review competitor/local-pack changes quarterly; update offerings and content from evidence.
- Use revenue/qualified-lead data to prioritize pages, not traffic alone.

## 14. Final pre-launch gates

- [ ] The live domain resolves and HTTPS, host redirects, canonical format, and status codes are verified.
- [ ] All NAP/claim/rating/credential conflicts are resolved with owner evidence.
- [ ] All forms work on the deployed architecture and do not expose PII or database internals.
- [ ] `/test`, APIs, draft surfaces, and admin utilities are protected or removed.
- [ ] `npm run lint` passes without disabling the build gate.
- [ ] `npm audit` findings are triaged and critical/high issues have an approved mitigation.
- [ ] One title/description/canonical per indexable URL; no duplicate head tags.
- [ ] Sitemap matches published route inventory and all URLs return the intended status.
- [ ] JSON-LD matches visible content and passes validation.
- [ ] GSC, GA4, GBP, and conversion events are verified.
- [ ] Lighthouse/RUM and mobile accessibility baselines are recorded.

