# Viraj Jewellers Website Product Requirements Document

**Document status:** Discovery baseline and implementation PRD  
**Prepared:** 23 July 2026  
**Repository:** `Viraj-suh`  
**Declared production origin in source:** `https://virajjewellers.com`  
**Scope:** Public website, lead-generation journeys, valuation tools, content, local SEO surfaces, and supporting APIs

## 1. Document purpose and confidence

This PRD documents the website that exists in the supplied repository. It is an evidence-based baseline for product, UX, engineering, content, and SEO work. It is not a confirmation that every business claim in the code is true.

The following are verified from source or a local production build:

- The application uses Next.js 13 App Router, React, TypeScript, Tailwind CSS, Radix/shadcn-style UI components, and Mongoose/MongoDB dependencies.
- There are public service, location, blog, FAQ, contact, testimonial, news, gold-rate, and API-testing routes.
- The homepage contains interactive gold checking, selling, loan-calculation, doorstep-service, contact, and live-rate experiences.
- A production build succeeds after dependency installation; lint fails on existing JSX entity errors; `next start` is incompatible with the configured static export.
- The live domain was not externally verifiable during this audit because DNS resolution for `virajjewellers.com` failed. Production HTTP status, Core Web Vitals, Google Business Profile data, traffic, rankings, and conversion data remain unknown.

Business facts requiring confirmation are explicitly marked **Owner input required**. The product must not publish them as factual until confirmed.

## 2. Executive summary

Viraj Jewellers is implemented as a local precious-metal buying and valuation website focused primarily on cash for gold in Lajpat Nagar and South Delhi. The experience combines:

1. A highly interactive homepage with live market-rate display, trust signals, direct calls to action, calculators, forms, service cards, testimonials, map, and footer contact details.
2. SEO landing pages for cash for gold, gold buying, silver, diamonds, old-gold exchange, pledged gold, and Delhi/NCR locations.
3. Educational blog routes aimed at gold-selling and local-intent searches.
4. Server-side API routes intended to save customer inquiries, gold checks, gold-sale requests, loan calculations, and doorstep-service requests to MongoDB.

The product opportunity is to turn the current collection of pages and widgets into one coherent local-lead funnel:

`Local search or referral → trustworthy service/location page → transparent evaluation explanation → quote/call/visit CTA → consented lead capture → staff follow-up → verified outcome/review`

The most important product decisions are:

- Establish one canonical, verified business identity: legal name, address, phone, email, hours, operating areas, credentials, and review sources.
- Choose one deployment model: server-capable Next.js for the database APIs, or a genuinely static frontend backed by a separately hosted secure API.
- Make the homepage and landing pages share the same navigation, contact data, CTA language, and proof points.
- Replace unsupported or conflicting claims with verifiable evidence.
- Make metadata, structured data, sitemap, and page content page-specific and technically consistent.
- Treat personal data, government-ID information, financial calculations, and lead forms as a security and compliance product surface.

## 3. Product goals and non-goals

### 3.1 Goals

The following goals are derived from the implemented experience and should be confirmed by the owner:

| Goal | Product outcome | Suggested success measure |
|---|---|---|
| Generate qualified local leads | A user can call, request a quote, book a doorstep visit, or submit a relevant inquiry | Qualified lead rate, phone clicks, form completion rate, booked visits |
| Build trust before contact | Users can understand testing, pricing, payment, KYC, privacy, and business identity | CTA conversion by landing page, assisted conversion rate, trust-content engagement |
| Support informed selling | Users can estimate value, understand purity/weight, and compare the process | Calculator starts/completions, guide engagement, assisted contact rate |
| Capture operationally useful data | Staff receive validated, attributable inquiries with consent and service context | API success rate, lead response time, duplicate/error rate |
| Win local organic demand | Each important service and location has unique, useful, crawlable content | Indexed pages, non-brand impressions, local calls, organic qualified leads |
| Maintain a credible brand | Published claims and review/schema data match evidence | NAP consistency, claim audit pass rate, review provenance |

### 3.2 Non-goals for this release

- Online purchase, checkout, payments, inventory, or delivery of jewellery.
- A public customer account or authenticated dashboard; the README describes a dashboard, but no dashboard route exists in the supplied app.
- A loan origination product or lending decision engine. The current calculator must be framed as an estimate unless legal/product owners confirm otherwise.
- Automated market-price guarantees. Rates, deductions, purity, payment limits, and eligibility require a documented business policy and timestamped source.
- Publishing new location pages solely to capture keywords without a real service presence or materially useful local information.

## 4. Stakeholders and required owner input

### 4.1 Stakeholders

- Business owner / authorised approver: business identity, services, rates, legal claims, operating policy.
- Store operations: hours, appointment handling, KYC, payment methods, service coverage, lead response SLA.
- Marketing/SEO: search priorities, GBP, reviews, content, citations, competitors.
- Engineering: deployment, API, database, validation, privacy, observability, release process.
- Design/content: brand system, photography, proof assets, conversion copy, accessibility.

### 4.2 Questions that must be answered before production SEO or conversion copy is final

1. What is the verified canonical domain: `virajjewellers.com`, `www.virajjewellers.com`, or another domain? Is the live site currently deployed?
2. What is the exact legal business name and entity type? Is “Viraj Jewellers Private Limited” accurate?
3. Which address is correct: O-14, C-159, Shop No. 45, or another location? Provide the exact storefront address and map/GBP URL.
4. Which phone number is primary? The code contains `+91-9810100561` and `+91-9876543210`.
5. What are the official email, store hours, holiday hours, payment methods, and doorstep-service coverage?
6. Is the business a buyer, a lender, an SBI approver, or all of these? Provide licenses, certificates, and permitted wording.
7. Which founding year is correct? Source content says both 1985 and 1995.
8. Are the ratings, review counts, customer counts, “highest rates,” “5–10% above market,” “15-minute processing,” and “10,000+ customers” claims supported by current, reviewable evidence?
9. Is Noida a real service area or branch? If it is not a staffed operating area, the Noida page should not be positioned as a local landing page.
10. Which languages are required? `/hi` and `/mr` are referenced as alternates but no corresponding routes exist.
11. Which forms are true leads versus calculators? What consent, retention, deletion, and customer-contact policies apply to phone, email, address, and ID data?
12. Where will the app run? Static hosting, Vercel server runtime, or another server? Where will the API and database run?
13. Which analytics properties are owned and approved: GA4, Google Ads, Search Console, Tag Manager, Clarity, GBP?
14. Which competitors should be compared, and which Delhi/NCR areas are strategically important?

## 5. Target audience and personas

These are working personas inferred from the implemented journeys. They are hypotheses until validated with customer interviews, call logs, analytics, or CRM data.

| Persona | Need and context | Primary jobs | Friction to remove | Primary CTA |
|---|---|---|---|---|
| Urgent seller | Needs cash quickly and may be on mobile | Know likely value, confirm legitimacy, get paid or speak to a person | Unclear deductions, inconsistent phone/address, long forms | Call / request evaluation |
| Comparison shopper | Is researching several buyers in Delhi | Compare testing, rates, documents, payment, reviews, location | Unsupported “best/highest” claims and thin service pages | Visit service page, call, get quote |
| Local walk-in | Lives or works near Lajpat Nagar/South Delhi | Find the store and hours, understand what to bring | Conflicting NAP and map information | Directions / visit store |
| Doorstep customer | Prefers privacy or cannot travel | Book a safe home evaluation | No service boundaries, response SLA, safety details | Schedule doorstep service |
| Silver/diamond seller | Has a non-gold item and needs specialist evaluation | Understand what is accepted and how it is valued | Very thin service content and no evidence of expertise | Call specialist service |
| Gold-loan customer | Has pledged gold and wants to understand options | Calculate/understand settlement and release process | Financial/legal risk and unclear distinction between buying and lending | Talk to an expert |

## 6. User journeys and user stories

### 6.1 Core journeys

**A. Local cash-for-gold journey**

`Search/referral → /services/cash-for-gold or /locations/lajpat-nagar → testing/process/proof → call, contact, or visit CTA → staff response → in-store evaluation → documented payout`

**B. Self-service valuation journey**

`Homepage → Gold Check → enter contact and gold data → POST /api/gold-check → display result → staff follow-up or visit CTA`

**C. Online sell request journey**

`Homepage → Sell Gold → enter customer, item, price, and ID data → POST /api/gold-sell → confirmation → staff follow-up`

**D. Doorstep journey**

`Homepage → Door-Step Service → enter contact, service, address, date/time, notes → POST /api/doorstep-service → appointment confirmation → staff confirmation within stated SLA`

**E. Educational journey**

`Organic article → relevant service/location page → rate/process explanation → contact/call CTA`

### 6.2 User stories

- As a local seller, I want to see the exact address, hours, phone, testing method, and payment options so that I can decide whether to visit.
- As a first-time seller, I want to know what documents and items to bring so that my visit is not delayed.
- As a mobile user, I want a prominent tap-to-call and a short quote path so that I do not have to complete a long form under time pressure.
- As a user with damaged or old gold, I want to know whether the item is accepted and how purity/weight affect value.
- As a doorstep customer, I want to understand coverage, safety, identity verification, fees, and appointment confirmation before sharing my address.
- As a content reader, I want neutral, practical guidance and a clear next step without being forced into unsupported claims.
- As an operator, I want every lead to include source, service type, consent, timestamp, and valid contact fields.
- As a site owner, I want only verified business facts to appear in schema, metadata, and local pages.
- As an SEO manager, I want one canonical URL per page with unique metadata and a sitemap generated from the actual route inventory.
- As an engineer, I want API secrets outside source control and server-side validation/rate limiting before handling PII.

## 7. Functional requirements

Priority definitions: **P0** = release blocker or trust/security issue; **P1** = important for launch quality; **P2** = growth or optimization.

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| FR-01 | P0 | Canonical business profile | One approved name, address, phone, email, hours, service area, founding year, and credential set is used across footer, pages, schema, metadata, and GBP. |
| FR-02 | P0 | Deployment/API alignment | Either remove `output: "export"` and deploy a server-capable Next.js app, or move APIs to a secure external backend and configure the frontend to use it. Form submission works in the deployed environment. |
| FR-03 | P0 | Secure configuration | Database credentials are environment variables, rotated, absent from git history, and restricted by least privilege. No ID number or other sensitive PII is logged or returned unnecessarily. |
| FR-04 | P0 | Form validation | All APIs validate types, ranges, lengths, allowed values, phone/email format, and request size with a shared schema. Invalid values cannot produce `NaN`, negative weights, impossible purity, or unsafe database writes. |
| FR-05 | P0 | Consent and privacy | Every PII form states purpose, retention/contact expectations, consent, and links to real Privacy/Terms pages. An operator can honor correction/deletion requests. |
| FR-06 | P1 | Global site navigation | Shared header/footer on all public pages; navigation uses crawlable links to routes and in-page anchors only where the target exists. Mobile menu exposes `aria-expanded`, `aria-controls`, and an accessible name. |
| FR-07 | P1 | Cash-for-gold service | Page explains accepted items, testing, valuation variables, documents, payout methods, fees/deductions, safety, hours, location, FAQs, and a clear phone/quote CTA. Claims are evidence-backed. |
| FR-08 | P1 | Location pages | Each real location has unique local proof, directions, service area, hours, store identity, map, and conversion CTA. No doorway pages. |
| FR-09 | P1 | Gold check | Calculator displays rate source, timestamp, assumptions, purity/weight units, estimated versus final value, privacy notice, and failure state. It must not imply a binding quote. |
| FR-10 | P1 | Sell-gold lead flow | Form minimizes required fields, explains why identity data is requested, validates input client/server side, confirms submission, and provides a staff-response SLA. |
| FR-11 | P1 | Doorstep booking | Form validates date/time and coverage, explains safety and confirmation process, prevents past dates, and sends a trackable booking event. |
| FR-12 | P1 | Contact | Contact page includes verified NAP, tap-to-call, email, directions, hours, accessible map, and optionally a short inquiry form. |
| FR-13 | P1 | Content system | Blog index links only to real, complete articles. Articles have author/date/update/source information, headings, internal links, and factual review. |
| FR-14 | P1 | SEO metadata | Each indexable route has one title, description, canonical, robots policy, OG/Twitter data, and applicable JSON-LD generated from route data. |
| FR-15 | P1 | Sitemap | Sitemap is generated from the actual published route registry, excludes utility/private pages, uses one URL format, and is validated in CI. |
| FR-16 | P1 | Error and status handling | Custom not-found, error, form failure, API timeout, live-price failure, and no-results states are useful, accessible, and do not expose stack traces or internal values. |
| FR-17 | P2 | CRM attribution | Store UTM/referrer/landing page/CTA/source and associate them with the lead without storing unnecessary personal data. |
| FR-18 | P2 | Content discovery | Add service hubs, related-article blocks, breadcrumb navigation, and contextual internal links based on the approved information architecture. |
| FR-19 | P2 | Review workflow | Publish only consented, attributable reviews with a repeatable request, moderation, response, and removal process. |

## 8. Non-functional requirements

### Performance

- LCP target: ≤2.5 seconds at the 75th percentile on mobile; verify with real CrUX/RUM and controlled Lighthouse runs.
- INP target: ≤200 milliseconds at the 75th percentile; avoid mounting every calculator and form in the initial viewport unless needed.
- CLS target: ≤0.1; reserve image, map, form, and rate-card dimensions.
- Avoid preloading images that are not the first visual asset. Use one optimized, local hero image or a controlled image CDN.
- Use responsive image sizes, modern formats, compression, and lazy loading for below-the-fold assets.
- Keep the route-specific first-load JS budget below an agreed threshold; the current build reports 79.6 kB shared JS and 124 kB first load for `/` before runtime external assets.

### Accessibility

- WCAG 2.2 AA target for public journeys.
- Keyboard-complete header, menu, forms, dialogs, buttons, and focus order.
- One meaningful page H1; headings reflect hierarchy.
- Every form control has a programmatic label, error association, input purpose, and helpful status announcement.
- Interactive elements must be buttons or links, not click-only generic containers.
- Maps and decorative icons have appropriate accessible names/roles; iframes use `title`.
- Respect `prefers-reduced-motion`; preserve contrast and visible focus.

### Security, privacy, and reliability

- No hard-coded secrets; rotate any credential exposed in source history.
- Server-side validation, body-size limits, rate limiting, abuse monitoring, and safe error responses on all lead APIs.
- Do not expose full database documents to the browser; return only the fields required by the UI.
- Encrypt data in transit and at rest; document retention and deletion.
- Use dependency updates and a vulnerability triage process. Current `npm audit --omit=dev` reports 20 vulnerabilities, including a critical Next.js advisory in the installed dependency tree; upgrade testing is required before release.
- Add uptime checks, API error monitoring, structured logs without PII, and a tested backup/restore process.

### SEO and publishing

- One indexable URL per canonical document.
- No indexation of API, test, draft, or private surfaces.
- Every published factual claim has an owner and review date.
- Do not use ratings/reviews/FAQ markup that is not visible and supported.

## 9. Current information architecture and recommended structure

### 9.1 Current route groups

```text
/
├── /about
├── /contact
├── /faq
├── /testimonials
├── /News
├── /blog
│   ├── /blog/[slug]                 (10 generated posts)
│   ├── /blog/cash-for-gold-lajpat-nagar-delhi-guide
│   └── /blog/how-to-sell-gold-in-lajpat-nagar-howto
├── /gold-rates-today
├── /best-gold-buyer-lajpat-nagar
├── /services/*                      (7 service routes)
└── /locations/*                     (Lajpat Nagar, South Delhi, Noida)
```

The homepage has additional in-page sections: `gold-check`, `doorstep-service`, `loan-calculator`, `sell-gold`, `services`, `about`, `testimonials`, and `contact`.

### 9.2 Recommended navigation

```text
Home
├── Sell Gold
│   ├── Cash for Gold
│   ├── Sell Gold in Lajpat Nagar
│   ├── Gold Buyer in Delhi
│   └── Gold Rates Today
├── Other Services
│   ├── Cash for Silver
│   ├── Diamond Buyers
│   ├── Old Gold Exchange
│   ├── Release Pledged Gold
│   └── Doorstep Service
├── Locations
│   ├── Lajpat Nagar
│   ├── South Delhi (service area, only if supported)
│   └── Noida (only if supported)
├── Guides
│   ├── Blog
│   ├── FAQ
│   ├── Gold Rates Today
│   └── Testimonials (only with verified reviews)
└── Contact / Visit Store
```

Create a `/services` hub and a `/locations` hub if there are enough real pages to justify them. Use crawlable `<a>`/`Link` elements for route navigation. Reserve scroll buttons for homepage anchors.

## 10. Page-by-page requirements

The SEO recommendations are expanded in the companion audit. This section describes the product role, current implementation, journey, components, and required outcome for each route.

| Page | Purpose | Current features | User flow | Required components and SEO opportunity |
|---|---|---|---|---|
| `/` | Primary acquisition and conversion page | Header, live price card, hero, banner, gold check, doorstep, loan, sell-gold, services, about, testimonials, contact, map, footer, floating actions | Arrive → understand trust/value → choose check, sell, book, call, or visit | Keep one clear H1 and primary CTA; add verified NAP, process, proof, FAQ, routes to every core service; reduce competing CTAs and client JS. |
| `/about` | Establish identity and trust | Short history, testing/payment/KYC claims, contact CTA | Researcher → proof → visit/contact | Add verified ownership, timeline, team, credentials, reviewable evidence, images, organization/about schema. |
| `/contact` | Convert high-intent visitors and provide directions | NAP card, phone CTA, Google map iframe | Intent → call/directions | Add verified email, hours, accessible map title, parking/transit, form if needed, ContactPage/LocalBusiness schema. |
| `/faq` | Resolve objections and support long-tail demand | Three questions and FAQ JSON-LD | Question → answer → contact | Expand only from real support questions; use `<details>`/accordion, visible answers, update date, FAQ schema only where eligible. |
| `/testimonials` | Social proof | Four named text testimonials and contact CTA | Trust check → contact | Obtain consent/source/date; add review snippets only if valid; avoid aggregate rating duplication or invented reviews. |
| `/News` | Time-sensitive announcements | Three static news cards, stale 2025 dates | Update → contact | Rename to `/news`, use real article archive or remove/noindex; add dates, author, Article schema and meaningful content. |
| `/blog` | Content hub | List of 10 generated slugs | Read → related service | Link to complete articles, add categories/intent, author, update dates, search/filter only if needed; add CollectionPage/ItemList. |
| `/blog/[slug]` | Scalable educational article route | 10 generated posts rendered as one plain paragraph plus CTA and Article JSON-LD | Search → guidance → service/contact | Render true headings, lists, tables, sources, author/date/update, related links, unique images, Article schema. Avoid repetitive promotional blocks. |
| `/blog/cash-for-gold-lajpat-nagar-delhi-guide` | Detailed local guide | One image, one lead paragraph, placeholder comment, CTAs, Article JSON-LD | Guide → service/contact | Replace placeholder content with useful complete guide, facts/sources, TOC, internal links, `dateModified`, image assets, author. |
| `/blog/how-to-sell-gold-in-lajpat-nagar-howto` | Step-by-step guide | Five-step list and HowTo JSON-LD | Steps → CTA | Add visible time/cost/tools/requirements only when true; clarify business-specific vs general advice; connect to contact/service/location. |
| `/gold-rates-today` | Capture rate-intent traffic and educate | Client-side live price fetch, rate cards, Product-like JSON-LD | Rate lookup → quote/contact | Show source, timestamp, timezone, unit, purity, disclaimer, stale/error state; use Dataset/Offer/Product schema only if semantically valid; avoid false price guarantees. |
| `/best-gold-buyer-lajpat-nagar` | Commercial comparison/decision page | Benefits, CTAs, FAQ JSON-LD, LocalBusiness/review JSON-LD | Compare → call/visit | Add objective comparison criteria and evidence; resolve rating conflicts; do not claim “best” without substantiation. |
| `/locations/lajpat-nagar` | Primary local landing page | Area list, highlights, NAP, hours, map, CTAs | Local search → directions/contact | Use verified address/phone/hours; add unique local access details, service links, LocalBusiness/PostalAddress/GeoCoordinates/Breadcrumb. |
| `/locations/south-delhi` | Service-area landing page | Very thin area list and two CTAs | Area search → service/contact | Add genuinely South Delhi-specific coverage/process/content or consolidate into Lajpat page; no doorway copy. |
| `/locations/noida` | Location/service-area page | Large service-area page, map, FAQs, service links | Noida search → service/contact | Confirm actual Noida presence and NAP before indexing; use separate branch schema only if a real location exists. |
| `/services/cash-for-gold` | Core commercial service page | Benefits, process, FAQs, NAP, map, CTAs | Service search → trust/process → contact | Make claims evidence-backed; add accepted items, deductions, documents, privacy/safety, rate methodology, Service/LocalBusiness/Breadcrumb/FAQ. |
| `/services/sell-gold-lajpat-nagar` | Local transactional service | Thin copy and two CTAs | Sell intent → service/contact | Expand with unique process and local proof or consolidate with core cash page to avoid cannibalization. |
| `/services/gold-buyer-delhi` | Broad service landing page | Very thin South Delhi paragraph and links | Delhi search → core service/guide | Add useful coverage, accepted items, testing, payment, documents, FAQ, local proof; avoid broad unsupported claims. |
| `/services/instant-cash-silver` | Silver-selling service | Thin copy and CTAs | Silver intent → contact | Add accepted silver items, purity, testing, rates, documents, payment, service boundaries, and Silver service schema if warranted. |
| `/services/diamond-buyers` | Specialist diamond service | Detailed sections, 4Cs, process, map, CTAs | Diamond intent → expertise/contact | Verify gemologist/certificate claims; add citations, valuation scope, certification limitations, image alt text, Service/Breadcrumb. |
| `/services/old-gold-exchange` | Exchange/upgrade service | Thin copy and CTAs | Exchange intent → contact | Explain exchange calculation, making charges/GST treatment, eligible items, comparison to selling; use Service schema. |
| `/services/release-pledged-gold` | Pledged-gold guidance/service | Thin copy and CTAs | Loan/pledge intent → expert contact | Add legal/financial disclaimers, lender coordination limits, settlement example reviewed by counsel, privacy/security, no “approval” implication. |
| `/test` | Internal API test utility | Public forms for five APIs and status cards | Tester → API | Remove from production or require auth/IP allowlist; `noindex`; never expose in sitemap. |

## 11. Content inventory and requirements

### Current content

- Brand/service claims: “trusted since 1985/1995,” “Authorized SBI Approver,” “highest/best rates,” “15-minute processing,” “10,000+ customers,” ratings/review counts, and licensed/insured wording in multiple components.
- Core local service content: Lajpat Nagar, South Delhi, Noida, cash for gold, gold buyer, silver, diamonds, exchange, pledged gold.
- Blog: 10 generated long-form bodies plus two dedicated articles; quality and completeness vary substantially.
- Trust/conversion: testimonials, map embeds, phone links, live-rate widgets, forms, calculators, process/benefit cards.

### Missing or weak content

- Verified business profile and consistent NAP.
- Clear pricing methodology: rate source, purity, weight, deductions, stones/making charges, and estimate-versus-final quote distinction.
- Required documents and legal/KYC explanation written for customers.
- Privacy, terms, refund/transaction policy, consent, data retention, and complaint/escalation contact.
- Staff/credential evidence, testing-machine proof, storefront photos, author identity, and review provenance.
- Complete service pages for silver, exchange, pledged gold, and broad Delhi intent.
- A real news/content publishing workflow; the current news page contains dated examples rather than a content system.
- Local access details: landmark, metro/parking, service boundaries, appointment process, and branch/coverage distinction.

### Content rules

- One primary search intent per page; consolidate overlapping Lajpat/cash/sell pages when they cannot be made materially different.
- Write for decisions and questions, not keyword repetition.
- Use current dates only when the content is genuinely updated.
- Cite rate sources and government/legal guidance where relevant.
- Label estimates, examples, and guarantees precisely.
- Require owner/legal review for financial, KYC, loan, cash-limit, licensing, review, and credential claims.

## 12. Technical stack and system architecture

### Verified implementation

| Layer | Current implementation | Product implication |
|---|---|---|
| Frontend | Next.js 13.5.1 App Router, React 18.2, TypeScript | Route metadata and server/client boundaries should be centralized. |
| Styling | Tailwind CSS 3.3, CSS animations, Google fonts | Remove duplicate font loading and define a coherent accessible design system. |
| UI | Radix packages, local UI components, Lucide icons | Good reusable primitives, but audit keyboard/ARIA behavior at usage sites. |
| Forms | React state, native required fields, React Hook Form/Zod dependencies present but not used consistently | Create shared schemas and form primitives. |
| Backend | Next route handlers under `/app/api` | Requires a server-capable deployment; static export cannot provide these endpoints. |
| Persistence | MongoDB/Mongoose models for inquiries, gold checks, sales, loans, doorstep requests | Sensitive data needs secret management, access control, retention, indexes, and audit trail. |
| Market data | Browser fetch to `https://api.gold-api.com/price/XAU/INR`, refreshed every five minutes in multiple components | Centralize data access, source/timestamp/disclaimer, cache, error handling, and rate-limit strategy. |
| Maps | Google Maps embed URLs | Confirm map accuracy, privacy/cookie impact, and iframe accessibility. |
| Analytics | Hard-coded Google Ads tag; `lib/analytics.ts` contains optional gtag helpers | Configure one approved tag architecture and invoke/validate events. |
| Hosting | Not verified; `output: "export"` indicates intended static export | Must be decided with API/database architecture. |
| CDN/cache | Not verified | Define CDN, cache headers, image delivery, and invalidation. |
| Security | `poweredByHeader: false`, robots/API disallow rules, ErrorBoundary; no demonstrated rate limiting/auth | Add application security controls before handling production leads. |

### Third-party inventory and ownership required

- Google Tag Manager/Ads/GA4: property ownership and consent behavior required.
- Gold API: terms, uptime, rate limits, currency/unit semantics, source attribution, and fallback policy required.
- Google Maps: business listing and embed target must be verified.
- Pexels: image licensing and remote delivery must be approved.
- MongoDB: production project, credentials, IP/network restrictions, backups, and data-processing agreement required.

## 13. UX, accessibility, and conversion requirements

### Current strengths

- Clear local-service theme and high-contrast primary CTAs.
- Multiple conversion paths for urgent and research-oriented users.
- Labels exist for many form controls.
- Skip link is present in the root layout.
- `next/image` is used for visible image components.
- Mobile menu and responsive Tailwind layouts are implemented.

### Current risks

- Homepage header/footer are rendered by `/app/page.tsx`, not the root layout; secondary pages do not share the same navigation/footer, creating disconnected journeys.
- Header navigation uses scroll buttons. On secondary routes those target IDs do not exist.
- Source shows duplicate visible output in at least some repeated JSX expressions, including navigation labels and a hero button prop; these require visual QA.
- Many page CTAs are plain anchors without consistent tracking or accessible state.
- Map iframes use `aria-label` but should also have a meaningful `title` and privacy/performance treatment.
- Legal footer links point to `#`, social links include placeholders, and some service links point to homepage anchors rather than route pages.
- Homepage mounts many interactive experiences and repeatedly fetches the same live-rate endpoint.
- Trust claims are visually prominent but not supported by a single evidence system.
- No visible consent, privacy, or data-use messaging appears on the lead forms reviewed.

### Conversion acceptance criteria

- On mobile, a user can call within one tap from every commercial page.
- On every commercial page, the primary CTA is visible without competing with three or more equal-priority CTAs.
- A user understands the next step, expected time, required documents, and whether the result is an estimate or final offer.
- Form failure explains what to fix and does not erase entered data.
- Successful submission gives a reference, expected response time, and a safe next action.
- Staff can attribute the lead to page, service, campaign, and CTA.

## 14. Competitor positioning framework

Direct competitor names, ranking, backlink authority, and keyword difficulty were not verified because the live domain did not resolve and no SERP/GBP/competitor list was supplied. Do not invent a competitor set. Research these competitor classes first:

1. Lajpat Nagar cash-for-gold shops and jewellers with Google Business Profiles.
2. Delhi/NCR gold-buying chains and established bullion/jewellery businesses.
3. Silver and diamond specialist buyers.
4. Digital gold-loan or gold-buying lead platforms.
5. Editorial sites ranking for rate, purity, documentation, and “near me” queries.

Compare each against:

- Verified NAP, opening hours, service area, map/directions, and review provenance.
- Rate transparency, purity/testing methodology, deductions, payment options, KYC, privacy, and safety.
- Service-page depth, local proof, FAQs, author expertise, freshness, internal links, and content usefulness.
- Mobile CTA quality, load performance, accessibility, and form friction.
- Organic visibility, local-pack presence, referring domains, link quality, citations, and branded search.

The recommended position is **transparent, evidence-backed local gold evaluation with a simple, private, documented next step**. This position is stronger and safer than relying on unverifiable superlatives.

## 15. Analytics and measurement requirements

### Required foundation

- Google Search Console with verified domain property and sitemap submission.
- GA4 with consent-aware configuration.
- Google Ads conversion tracking only after conversion definitions are approved.
- Google Tag Manager if the owner wants governed tag deployment.
- Microsoft Clarity or an equivalent tool only after privacy review and masking of PII fields.
- GBP insights and call/website action tracking.
- Error monitoring for client, API, database, and third-party rate failures.

### Events

| Event | Trigger | Parameters |
|---|---|---|
| `phone_click` | Tap-to-call | page, placement, phone_id |
| `directions_click` | Map/directions CTA | page, location_id |
| `quote_start` | Begin quote/sell flow | service, page |
| `quote_submit` | Valid form submission | service, page, success, error_code |
| `gold_check_complete` | Result returned | gold_type, weight_bucket, result_state |
| `gold_sell_submit` | Sell request accepted | gold_type, page, result_state |
| `doorstep_submit` | Booking accepted | service_type, area_bucket, result_state |
| `loan_calculator_complete` | Estimate returned | tenure, amount_bucket, result_state |
| `rate_view` | Rate card becomes visible | source, timestamp_age, failure_state |
| `content_cta_click` | Article-to-service click | article, target, anchor_text |

Never send names, phone numbers, email addresses, addresses, ID numbers, or free-text messages to analytics.

## 16. Release acceptance checklist

### Product/content

- [ ] Business identity and claims signed off.
- [ ] Each indexable page has a unique purpose, complete content, and owner.
- [ ] All legal/policy pages exist and are linked.
- [ ] Forms state consent and response expectations.
- [ ] Local pages represent real service availability.

### Engineering/security

- [ ] Deployment model supports all APIs or APIs are externalized securely.
- [ ] Secrets removed and rotated.
- [ ] Shared validation, rate limiting, request-size limits, and safe error handling tested.
- [ ] Database backup/restore and retention are documented.
- [ ] API responses do not expose sensitive documents or internal model fields.

### SEO/accessibility/performance

- [ ] One title, description, canonical, robots policy, and correct OG/Twitter data per page.
- [ ] Sitemap and robots pass automated route checks.
- [ ] No broken internal links or missing referenced assets.
- [ ] JSON-LD validates and matches visible content.
- [ ] Keyboard, screen-reader, mobile, reduced-motion, and contrast QA complete.
- [ ] Real-user and lab performance baselines recorded.

### Measurement

- [ ] GSC/GA4/Ads/GBP ownership confirmed.
- [ ] Conversion events tested end-to-end.
- [ ] Lead source and response-time reporting available.

